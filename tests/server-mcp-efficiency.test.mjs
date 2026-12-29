import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function createMockMcpServer() {
  const stats = {
    requests: [],
    inits: 0,
    notifications: 0,
    toolCalls: [],
    activeRequests: 0,
    maxConcurrent: 0,
    nextSessionCounter: 1,
    stories: new Map([
      [
        "ERP-1",
        {
          number: "ERP-1",
          title: "Verify batch release status",
          status: "In Review",
          type: "Story",
          priority: "Medium",
          dueDate: "2026-12-25",
          module: "QC",
          reporter: { id: 3, name: "Viral Parmar" },
          assignee: { id: 4, name: "Dev A" },
          comments: [],
          history: [],
        },
      ],
      [
        "ERP-2",
        {
          number: "ERP-2",
          title: "Check warehouse transfer slip",
          status: "In Progress",
          type: "Story",
          priority: "High",
          dueDate: "2026-12-26",
          module: "Warehouse",
          reporter: { id: 3, name: "Viral Parmar" },
          assignee: { id: 5, name: "Dev B" },
          comments: [],
          history: [],
        },
      ],
    ]),
    // Queue of scripted overrides: (ctx) => { status, headers, delayMs, body } | null
    interceptors: [],
  };

  function resetStats() {
    stats.requests.length = 0;
    stats.inits = 0;
    stats.notifications = 0;
    stats.toolCalls.length = 0;
    stats.activeRequests = 0;
    stats.maxConcurrent = 0;
    stats.interceptors.length = 0;
  }

  const server = http.createServer(async (req, res) => {
    stats.activeRequests += 1;
    if (stats.activeRequests > stats.maxConcurrent) {
      stats.maxConcurrent = stats.activeRequests;
    }

    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks).toString("utf8");
      const payload = raw ? JSON.parse(raw) : {};
      const method = payload.method;
      const toolName = payload.params?.name || null;
      const toolArgs = payload.params?.arguments || null;
      const mcpSid = req.headers["mcp-session-id"] || null;

      stats.requests.push({
        method,
        toolName,
        toolArgs,
        mcpSid,
        auth: req.headers.authorization || "",
        ts: Date.now(),
      });

      for (let i = 0; i < stats.interceptors.length; i++) {
        const fn = stats.interceptors[i];
        const outcome = await fn({ method, toolName, toolArgs, mcpSid, payload });
        if (outcome) {
          if (outcome.once !== false) {
            stats.interceptors.splice(i, 1);
          }
          if (outcome.delayMs) await delay(outcome.delayMs);
          if (outcome.status && outcome.status !== 200) {
            res.writeHead(outcome.status, {
              "Content-Type": "application/json",
              ...(outcome.headers || {}),
            });
            res.end(JSON.stringify(outcome.body || { error: `HTTP ${outcome.status}` }));
            return;
          }
        }
      }

      if (method === "initialize") {
        stats.inits += 1;
        // Slight delay to expose any missing init lock on parallel cold-start calls
        await delay(30);
        const newSid = `mock-mcp-sid-${stats.nextSessionCounter++}`;
        res.writeHead(200, {
          "Content-Type": "application/json",
          "Mcp-Session-Id": newSid,
        });
        res.end(
          JSON.stringify({
            jsonrpc: "2.0",
            id: payload.id,
            result: {
              protocolVersion: "2025-03-26",
              capabilities: {},
              serverInfo: { name: "mock-sprint0-mcp", version: "1.0.0" },
            },
          })
        );
        return;
      }

      if (method === "notifications/initialized") {
        stats.notifications += 1;
        res.writeHead(202, { "Content-Type": "application/json" });
        res.end();
        return;
      }

      if (method === "tools/call") {
        stats.toolCalls.push({
          name: toolName,
          args: toolArgs,
          mcpSid,
          ts: Date.now(),
        });

        let data;
        if (toolName === "whoami") {
          data = { id: 3, name: "Viral Parmar", email: "viral@fiscalox.com" };
        } else if (toolName === "list_projects") {
          data = {
            projects: [
              { id: 10222, key: "ERP", name: "Pharma API ERP" },
              { id: 47, key: "PERP", name: "Pharma ERP" },
            ],
          };
        } else if (toolName === "list_stories") {
          const arr = Array.from(stats.stories.values());
          data = { stories: arr, total: arr.length };
        } else if (toolName === "get_story") {
          const key = toolArgs?.number;
          data = stats.stories.get(key) || {
            number: key,
            title: `Story ${key}`,
            status: "To Do",
            type: "Story",
            priority: "Medium",
            comments: [],
            history: [],
          };
        } else if (toolName === "update_story") {
          const key = toolArgs?.number;
          const existing = stats.stories.get(key) || { number: key, title: key, status: "To Do" };
          const updated = {
            ...existing,
            ...(toolArgs.status !== undefined ? { status: toolArgs.status } : {}),
            ...(toolArgs.priority !== undefined ? { priority: toolArgs.priority } : {}),
            ...(toolArgs.dueDate !== undefined ? { dueDate: toolArgs.dueDate } : {}),
          };
          stats.stories.set(key, updated);
          data = updated;
        } else if (toolName === "add_comment") {
          const key = toolArgs?.number;
          const existing = stats.stories.get(key) || { number: key, comments: [] };
          const nextComments = [
            ...(existing.comments || []),
            { by: "Viral Parmar", at: new Date().toISOString(), text: toolArgs.comment },
          ];
          const updated = { ...existing, comments: nextComments };
          stats.stories.set(key, updated);
          data = { ok: true, number: key, comments: nextComments };
        } else {
          data = { ok: true };
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            jsonrpc: "2.0",
            id: payload.id,
            result: {
              content: [{ type: "text", text: JSON.stringify(data) }],
            },
          })
        );
        return;
      }

      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ jsonrpc: "2.0", id: payload.id ?? null, error: { message: "Unknown method" } }));
    } finally {
      stats.activeRequests -= 1;
    }
  });

  return { server, stats, resetStats };
}

describe("Server MCP Efficiency, Caching & Safety (R2 / R5)", () => {
  let tmpDataDir;
  let mockMcp;
  let mcpUrl;
  let appServer;
  let baseUrl;
  let sessionCounter = 1;

  function seedSession({ expired = false } = {}) {
    const sid = `test-sid-${sessionCounter++}-${Date.now()}`;
    const storeFile = path.join(tmpDataDir, "store.json");
    const store = fs.existsSync(storeFile)
      ? JSON.parse(fs.readFileSync(storeFile, "utf8"))
      : { clients: {}, sessions: {} };

    store.sessions[sid] = {
      accessToken: `mock-token-${sid}`,
      refreshToken: null,
      expiresAt: expired ? Date.now() - 120_000 : Date.now() + 3_600_000,
      clientId: "mock-client-id",
      updatedAt: Date.now(),
    };
    fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
    return sid;
  }

  async function apiFetch(pathname, { sid, method = "GET", body } = {}) {
    const headers = { "Content-Type": "application/json" };
    if (sid) headers.Cookie = `s0m_sid=${encodeURIComponent(sid)}`;
    const res = await fetch(`${baseUrl}${pathname}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    return { status: res.status, json, headers: res.headers };
  }

  before(async () => {
    tmpDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "s0m-server-test-"));
    mockMcp = createMockMcpServer();
    await new Promise((resolve) => mockMcp.server.listen(0, "127.0.0.1", resolve));
    const mcpAddr = mockMcp.server.address();
    mcpUrl = `http://127.0.0.1:${mcpAddr.port}/mcp`;

    process.env.SPRINT0_DATA_DIR = tmpDataDir;
    process.env.SPRINT0_MCP_URL = mcpUrl;
    process.env.SPRINT0_CACHE_TTL_MS = "15000";
    process.env.SPRINT0_MCP_CONCURRENCY = "2";
    process.env.SPRINT0_MCP_SPACING_MS = "20";

    const { createAppServer } = await import("../server.mjs");
    appServer = createAppServer({ mcpUrl, dataDir: tmpDataDir });
    await new Promise((resolve) => appServer.listen(0, "127.0.0.1", resolve));
    const appAddr = appServer.address();
    baseUrl = `http://127.0.0.1:${appAddr.port}`;
  });

  after(async () => {
    await new Promise((resolve) => appServer?.close(resolve));
    await new Promise((resolve) => mockMcp?.server.close(resolve));
    fs.rmSync(tmpDataDir, { recursive: true, force: true });
  });

  beforeEach(() => {
    mockMcp.resetStats();
  });

  it("coalesces cold-start initialize + notifications/initialized to 1 sequence across parallel boot calls", async () => {
    const sid = seedSession();
    const [meRes, projRes, storiesRes] = await Promise.all([
      apiFetch("/api/me", { sid }),
      apiFetch("/api/projects", { sid }),
      apiFetch("/api/stories?includeDone=true&limit=200", { sid }),
    ]);

    assert.equal(meRes.status, 200);
    assert.equal(meRes.json.authenticated, true);
    assert.equal(projRes.status, 200);
    assert.equal(storiesRes.status, 200);

    assert.equal(mockMcp.stats.inits, 1, "expected exactly 1 initialize call on cold start");
    assert.equal(mockMcp.stats.notifications, 1, "expected exactly 1 notifications/initialized call");
    assert.equal(mockMcp.stats.toolCalls.length, 3);
  });

  it("singleflights concurrent identical reads, serves TTL cache hits, and handles ?fresh=1 cleanly", async () => {
    const sid = seedSession();

    // Concurrent identical list_stories calls -> 1 MCP tools/call
    const [r1, r2, r3] = await Promise.all([
      apiFetch("/api/stories?includeDone=true&limit=200", { sid }),
      apiFetch("/api/stories?includeDone=true&limit=200", { sid }),
      apiFetch("/api/stories?includeDone=true&limit=200", { sid }),
    ]);
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(r3.status, 200);
    assert.equal(
      mockMcp.stats.toolCalls.filter((c) => c.name === "list_stories").length,
      1,
      "concurrent identical list_stories should coalesce to 1 MCP call"
    );

    // Sequential call within TTL -> 0 extra MCP calls
    const rCached = await apiFetch("/api/stories?includeDone=true&limit=200", { sid });
    assert.equal(rCached.status, 200);
    assert.equal(
      mockMcp.stats.toolCalls.filter((c) => c.name === "list_stories").length,
      1,
      "sequential read within TTL should hit cache"
    );

    // Concurrent identical get_story -> 1 MCP call, then sequential within TTL -> 0 extra
    const [g1, g2] = await Promise.all([
      apiFetch("/api/stories/ERP-1", { sid }),
      apiFetch("/api/stories/ERP-1", { sid }),
    ]);
    assert.equal(g1.status, 200);
    assert.equal(g2.status, 200);
    assert.equal(mockMcp.stats.toolCalls.filter((c) => c.name === "get_story").length, 1);

    const gCached = await apiFetch("/api/stories/ERP-1", { sid });
    assert.equal(gCached.status, 200);
    assert.equal(mockMcp.stats.toolCalls.filter((c) => c.name === "get_story").length, 1);

    // ?fresh=1 bypasses cache, coalesces concurrent fresh calls, and NEVER leaks `fresh` into MCP args
    const [f1, f2] = await Promise.all([
      apiFetch("/api/stories?includeDone=true&limit=200&fresh=1", { sid }),
      apiFetch("/api/stories?includeDone=true&limit=200&fresh=1", { sid }),
    ]);
    assert.equal(f1.status, 200);
    assert.equal(f2.status, 200);
    const listCalls = mockMcp.stats.toolCalls.filter((c) => c.name === "list_stories");
    assert.equal(listCalls.length, 2, "concurrent ?fresh=1 calls should bypass cache but coalesce to 1 call");
    assert.equal("fresh" in listCalls[1].args, false, "fresh flag must NOT be forwarded in MCP args");
  });

  it("never serves cached hits to logged-out or expired sessions (401)", async () => {
    const sid = seedSession();

    // Warm caches for this session
    const warm = await apiFetch("/api/stories?includeDone=true&limit=200", { sid });
    assert.equal(warm.status, 200);
    const warmStory = await apiFetch("/api/stories/ERP-1", { sid });
    assert.equal(warmStory.status, 200);

    const callsBeforeLogout = mockMcp.stats.toolCalls.length;

    // Logout purges session + caches
    const logoutRes = await apiFetch("/auth/logout", { sid, method: "POST" });
    assert.equal(logoutRes.status, 200);

    const afterLogoutList = await apiFetch("/api/stories?includeDone=true&limit=200", { sid });
    assert.equal(afterLogoutList.status, 401);

    const afterLogoutDetail = await apiFetch("/api/stories/ERP-1", { sid });
    assert.equal(afterLogoutDetail.status, 401);

    const afterLogoutMe = await apiFetch("/api/me", { sid });
    assert.ok(
      afterLogoutMe.status === 401 || afterLogoutMe.json.authenticated === false,
      "logged-out /api/me must not return authenticated user"
    );

    assert.equal(mockMcp.stats.toolCalls.length, callsBeforeLogout, "logged-out requests must not call MCP");

    // Expired session with no refreshToken returns 401 without calling MCP or hitting cache
    const expiredSid = seedSession({ expired: true });
    const expiredRes = await apiFetch("/api/stories?includeDone=true&limit=200", { sid: expiredSid });
    assert.equal(expiredRes.status, 401);
    assert.equal(mockMcp.stats.toolCalls.length, callsBeforeLogout);
  });

  it("invalidates caches on PATCH/comment and prevents pre-mutation in-flight reads from poisoning cache", async () => {
    const sid = seedSession();

    // Warm list + detail caches
    const list1 = await apiFetch("/api/stories?includeDone=true&limit=200", { sid });
    assert.equal(list1.status, 200);
    const detail1 = await apiFetch("/api/stories/ERP-1", { sid });
    assert.equal(detail1.status, 200);
    assert.equal(detail1.json.status, "In Review");

    // PATCH invalidates list_stories and get_story(ERP-1)
    const patchRes = await apiFetch("/api/stories/ERP-1", {
      sid,
      method: "PATCH",
      body: { status: "In Progress" },
    });
    assert.equal(patchRes.status, 200);

    const detailAfterPatch = await apiFetch("/api/stories/ERP-1", { sid });
    assert.equal(detailAfterPatch.status, 200);
    assert.equal(detailAfterPatch.json.status, "In Progress");
    assert.equal(mockMcp.stats.toolCalls.filter((c) => c.name === "get_story").length, 2);

    // POST comment also invalidates story/list caches
    const commentRes = await apiFetch("/api/stories/ERP-1/comments", {
      sid,
      method: "POST",
      body: { comment: "Verified on mock" },
    });
    assert.equal(commentRes.status, 200);

    const detailAfterComment = await apiFetch("/api/stories/ERP-1", { sid });
    assert.equal(detailAfterComment.status, 200);
    assert.equal(detailAfterComment.json.comments.length, 1);

    // Epoch-safe race: start a slow pre-mutation read, then mutate while it is in-flight
    let releaseSlowRead;
    let intercepted = false;
    const slowReadStarted = new Promise((resolve) => {
      mockMcp.stats.interceptors.push(async ({ toolName }) => {
        if (!intercepted && toolName === "list_stories") {
          intercepted = true;
          resolve();
          await new Promise((r) => {
            releaseSlowRead = r;
          });
          return { once: true };
        }
        return null;
      });
    });

    const slowReadPromise = apiFetch("/api/stories?includeDone=true&limit=200", { sid });
    await slowReadStarted;

    // Perform mutation while slow list_stories is in-flight
    const racePatch = await apiFetch("/api/stories/ERP-1", {
      sid,
      method: "PATCH",
      body: { status: "Done" },
    });
    assert.equal(racePatch.status, 200);

    // Now let the pre-mutation read resolve
    releaseSlowRead();
    const slowReadRes = await slowReadPromise;
    assert.equal(slowReadRes.status, 200);

    // Next read MUST NOT receive the stale pre-mutation slowRead cached entry
    const listCallsBefore = mockMcp.stats.toolCalls.filter((c) => c.name === "list_stories").length;
    const freshAfterRace = await apiFetch("/api/stories?includeDone=true&limit=200", { sid });
    assert.equal(freshAfterRace.status, 200);
    const erp1 = freshAfterRace.json.stories.find((s) => s.number === "ERP-1");
    assert.equal(erp1.status, "Done");
    assert.equal(
      mockMcp.stats.toolCalls.filter((c) => c.name === "list_stories").length,
      listCallsBefore + 1,
      "pre-mutation in-flight read must not populate cache after mutation epoch advances"
    );
  });

  it("bounds MCP concurrency <= 2, retries transient 429/503 on read-only tools, and does NOT retry mutating 503", async () => {
    const sid = seedSession();

    // Warm session init first so we isolate concurrent read scheduling
    await apiFetch("/api/me", { sid });
    mockMcp.resetStats();

    // Add 40ms delay to get_story so 6 distinct parallel reads overlap
    mockMcp.stats.interceptors.push(async ({ toolName }) => {
      if (toolName === "get_story") {
        return { once: false, delayMs: 45 };
      }
      return null;
    });

    const distinctReads = await Promise.all(
      ["ERP-101", "ERP-102", "ERP-103", "ERP-104", "ERP-105", "ERP-106"].map((k) =>
        apiFetch(`/api/stories/${k}`, { sid })
      )
    );
    for (const r of distinctReads) assert.equal(r.status, 200);
    assert.ok(
      mockMcp.stats.maxConcurrent <= 2,
      `expected max MCP concurrency <= 2, got ${mockMcp.stats.maxConcurrent}`
    );

    // Clear persistent interceptor and test 429 + 503 retries on read-only tool
    mockMcp.resetStats();
    mockMcp.stats.interceptors.push(
      async ({ toolName }) =>
        toolName === "get_story"
          ? { once: true, status: 429, headers: { "Retry-After": "0" }, body: { error: "Rate limited" } }
          : null,
      async ({ toolName }) =>
        toolName === "get_story"
          ? { once: true, status: 503, body: { error: "Upstream unavailable" } }
          : null
    );

    const retriedRead = await apiFetch("/api/stories/ERP-201", { sid });
    assert.equal(retriedRead.status, 200);
    assert.equal(
      mockMcp.stats.toolCalls.length,
      1,
      "3rd attempt should succeed after 429 and 503 retries"
    );
    const getStoryReqs = mockMcp.stats.requests.filter((r) => r.toolName === "get_story");
    assert.equal(getStoryReqs.length, 3, "read-only tool should retry 429 and 503 and succeed on 3rd attempt");

    // Mutating tool on 503 MUST NOT blindly retry
    mockMcp.resetStats();
    mockMcp.stats.interceptors.push(async ({ toolName }) =>
      toolName === "update_story"
        ? { once: false, status: 503, body: { error: "Service unavailable" } }
        : null
    );

    const failedPatch = await apiFetch("/api/stories/ERP-1", {
      sid,
      method: "PATCH",
      body: { status: "In Review" },
    });
    assert.ok(failedPatch.status >= 500, `expected 5xx from failed mutation, got ${failedPatch.status}`);
    const updateReqs = mockMcp.stats.requests.filter((r) => r.toolName === "update_story");
    assert.equal(updateReqs.length, 1, "mutating tool update_story must NOT blindly retry on 503");
  });
});
