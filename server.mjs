import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  buildAuthorizationRedirect,
  clearSession,
  completeOAuthCallback,
  getSession,
} from "./lib/sprint0-oauth.mjs";
import { callSprint0Tool, clearMcpSessionCache } from "./lib/mcp-client.mjs";

const PORT = Number(process.env.PORT || 3737);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.resolve(import.meta.dirname, "public");
const COOKIE_NAME = "s0m_sid";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = decodeURIComponent(part.slice(idx + 1).trim());
    out[k] = v;
  }
  return out;
}

function getOrigin(req) {
  const protoHeader = (req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const hostHeader = (req.headers["x-forwarded-host"] || req.headers.host || `localhost:${PORT}`)
    .split(",")[0]
    .trim();
  const proto = protoHeader || (hostHeader.includes("trycloudflare.com") ? "https" : "http");
  return `${proto}://${hostHeader}`;
}

function setSessionCookie(res, sessionId, isHttps) {
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(sessionId)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${60 * 60 * 24 * 30}`,
  ];
  if (isHttps) attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function clearSessionCookie(res, isHttps) {
  const attrs = [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isHttps) attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(JSON.stringify(data));
}

async function readJsonBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 256 * 1024) {
      throw new Error("Request body too large");
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const resolved = path.resolve(PUBLIC_DIR, `.${safePath}`);
  if (resolved !== PUBLIC_DIR && !resolved.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  let filePath = resolved;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // Fallback to SPA shell for unknown non-file routes
    filePath = path.join(PUBLIC_DIR, "index.html");
  }

  const ext = path.extname(filePath);
  const headers = {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  };
  if (ext === ".png" || ext === ".ico" || ext === ".svg") {
    headers["Cache-Control"] = "public, max-age=86400";
  } else {
    headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0";
    headers["Pragma"] = "no-cache";
    headers["Expires"] = "0";
  }
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

function isFreshRequest(url) {
  const val = url.searchParams.get("fresh");
  return val === "1" || val === "true";
}

export function createAppServer({ mcpUrl, dataDir } = {}) {
  if (dataDir) {
    process.env.SPRINT0_DATA_DIR = dataDir;
  }

  const toolOptions = (fresh = false) => {
    const opts = { fresh: Boolean(fresh) };
    if (mcpUrl) opts.mcpUrl = mcpUrl;
    return opts;
  };

  return http.createServer(async (req, res) => {
    let sid = null;
    let isHttps = false;
    try {
      const origin = getOrigin(req);
      isHttps = origin.startsWith("https://");
      const url = new URL(req.url || "/", origin);
      const pathname = url.pathname;
      const cookies = parseCookies(req);
      sid = cookies[COOKIE_NAME] || null;
      const fresh = isFreshRequest(url);

      if (pathname === "/health") {
        return sendJson(res, 200, { ok: true });
      }

      if (pathname === "/auth/login" && req.method === "GET") {
        const authUrl = await buildAuthorizationRedirect(origin);
        res.writeHead(302, { Location: authUrl, "Cache-Control": "no-store" });
        res.end();
        return;
      }

      if (pathname === "/auth/callback" && req.method === "GET") {
        const err = url.searchParams.get("error");
        if (err) {
          const desc = url.searchParams.get("error_description") || err;
          res.writeHead(302, { Location: `/?auth_error=${encodeURIComponent(desc)}` });
          res.end();
          return;
        }
        const code = url.searchParams.get("code");
        const state = url.searchParams.get("state");
        if (!code || !state) {
          res.writeHead(302, { Location: "/?auth_error=Missing+OAuth+code" });
          res.end();
          return;
        }
        const newSid = await completeOAuthCallback({ code, state });
        setSessionCookie(res, newSid, isHttps);
        res.writeHead(302, { Location: "/", "Cache-Control": "no-store" });
        res.end();
        return;
      }

      if (pathname === "/auth/logout" && req.method === "POST") {
        clearSession(sid);
        clearMcpSessionCache(sid);
        clearSessionCookie(res, isHttps);
        return sendJson(res, 200, { ok: true });
      }

      if (pathname === "/api/me" && req.method === "GET") {
        if (!getSession(sid)) {
          return sendJson(res, 200, { authenticated: false });
        }
        try {
          const me = await callSprint0Tool(sid, "whoami", {}, toolOptions(fresh));
          return sendJson(res, 200, { authenticated: true, user: me });
        } catch (e) {
          if (e.status === 401) {
            clearSession(sid);
            clearMcpSessionCache(sid);
            clearSessionCookie(res, isHttps);
            return sendJson(res, 200, { authenticated: false });
          }
          throw e;
        }
      }

      if (pathname === "/api/projects" && req.method === "GET") {
        const data = await callSprint0Tool(sid, "list_projects", {}, toolOptions(fresh));
        return sendJson(res, 200, data);
      }

      if (pathname === "/api/stories" && req.method === "GET") {
        const args = {
          includeDone: url.searchParams.get("includeDone") === "true",
          limit: Math.min(Number(url.searchParams.get("limit") || 50), 200),
        };
        const projectId = url.searchParams.get("projectId");
        if (projectId && projectId !== "all") args.projectId = Number(projectId);
        const status = url.searchParams.get("status");
        if (status && status !== "all") args.status = status;
        const type = url.searchParams.get("type");
        if (type && (type === "Story" || type === "Issue")) args.type = type;
        const assignee = url.searchParams.get("assignee");
        if (assignee) args.assignee = assignee;
        const reporter = url.searchParams.get("reporter");
        if (reporter) args.reporter = reporter;
        const query = url.searchParams.get("query");
        if (query) args.query = query.trim();
        if (url.searchParams.get("overdue") === "true") args.overdue = true;

        const data = await callSprint0Tool(sid, "list_stories", args, toolOptions(fresh));
        return sendJson(res, 200, data);
      }

      if (pathname === "/api/stories" && req.method === "POST") {
        const body = await readJsonBody(req);
        const title = typeof body.title === "string" ? body.title.trim() : "";
        if (!title) {
          return sendJson(res, 400, { error: "Title is required" });
        }
        const createArgs = { title };
        if (body.projectId && body.projectId !== "all") {
          createArgs.projectId = Number(body.projectId);
        }
        if (body.type === "Story" || body.type === "Issue") {
          createArgs.type = body.type;
        }
        if (["High", "Medium", "Low"].includes(body.priority)) {
          createArgs.priority = body.priority;
        }
        if (typeof body.module === "string" && body.module.trim()) {
          createArgs.module = body.module.trim();
        }
        if (typeof body.description === "string" && body.description.trim()) {
          createArgs.description = body.description.trim();
        }
        if (typeof body.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)) {
          createArgs.dueDate = body.dueDate;
        }
        const data = await callSprint0Tool(sid, "create_story", createArgs, toolOptions(false));
        return sendJson(res, 201, data);
      }

      const storyMatch = pathname.match(/^\/api\/stories\/([^/]+)$/);
      if (storyMatch && req.method === "GET") {
        const key = decodeURIComponent(storyMatch[1]);
        const data = await callSprint0Tool(
          sid,
          "get_story",
          { number: key },
          toolOptions(fresh)
        );
        return sendJson(res, 200, data);
      }

      if (storyMatch && req.method === "PATCH") {
        const key = decodeURIComponent(storyMatch[1]);
        const body = await readJsonBody(req);
        const allowedStatus = new Set(["Backlog", "To Do", "In Progress", "In Review", "Done"]);
        const allowedPriority = new Set(["High", "Medium", "Low", ""]);
        const patchArgs = { number: key };
        if (body.status !== undefined) {
          if (!allowedStatus.has(body.status)) {
            return sendJson(res, 400, { error: "Invalid status value" });
          }
          patchArgs.status = body.status;
        }
        if (body.priority !== undefined) {
          if (!allowedPriority.has(body.priority)) {
            return sendJson(res, 400, { error: "Invalid priority value" });
          }
          patchArgs.priority = body.priority;
        }
        if (body.dueDate !== undefined) {
          if (body.dueDate !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)) {
            return sendJson(res, 400, { error: "Invalid dueDate format (YYYY-MM-DD)" });
          }
          patchArgs.dueDate = body.dueDate;
        }
        const data = await callSprint0Tool(sid, "update_story", patchArgs, toolOptions(false));
        return sendJson(res, 200, data);
      }

      const commentMatch = pathname.match(/^\/api\/stories\/([^/]+)\/comments$/);
      if (commentMatch && req.method === "POST") {
        const key = decodeURIComponent(commentMatch[1]);
        const body = await readJsonBody(req);
        const comment = typeof body.comment === "string" ? body.comment.trim() : "";
        if (!comment) {
          return sendJson(res, 400, { error: "Comment cannot be empty" });
        }
        const data = await callSprint0Tool(
          sid,
          "add_comment",
          {
            number: key,
            comment,
          },
          toolOptions(false)
        );
        return sendJson(res, 200, data);
      }

      if (pathname.startsWith("/api/")) {
        return sendJson(res, 404, { error: "Not found" });
      }

      return serveStatic(req, res, pathname);
    } catch (err) {
      const status = err.status || 500;
      if (status === 401 && sid) {
        clearSession(sid);
        clearMcpSessionCache(sid);
        clearSessionCookie(res, isHttps);
      }
      return sendJson(res, status, { error: err.message || "Internal server error" });
    }
  });
}

function isDirectEntrypoint() {
  if (!process.argv[1]) return false;
  try {
    const resolved = fs.realpathSync(process.argv[1]);
    return import.meta.url === pathToFileURL(resolved).href;
  } catch {
    return import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
  }
}

if (isDirectEntrypoint()) {
  const server = createAppServer();
  server.listen(PORT, HOST, () => {
    console.log(`Sprint 0 Mobile PWA running on http://${HOST}:${PORT}`);
  });
}
