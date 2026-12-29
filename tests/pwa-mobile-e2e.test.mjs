import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function buildSampleStories() {
  const list = [];
  for (let i = 1; i <= 18; i++) {
    list.push({
      number: `ERP-${i}`,
      title: `Review batch workflow step ${i}`,
      status: "In Review",
      type: "Story",
      priority: i % 3 === 0 ? "High" : i % 2 === 0 ? "Medium" : "Low",
      dueDate: i % 5 === 0 ? "2026-12-10" : "2026-12-28",
      overdue: i % 5 === 0,
      module: i % 2 === 0 ? "QC" : "Warehouse",
      description: `Detailed steps for **ERP-${i}**.`,
      reporter: { id: 3, name: "Viral Parmar" },
      assignee: i % 4 === 0 ? { id: 220, name: "Alex Fox" } : { id: 4, name: "Dev A" },
      ...(i === 4 || i === 12 ? { aiApproval: "waiting" } : i === 8 ? { aiApproval: "approved" } : {}),
      comments: [],
      history: [],
    });
  }
  for (let i = 19; i <= 21; i++) {
    list.push({
      number: `ERP-${i}`,
      title: `Active API sync task ${i}`,
      status: "In Progress",
      type: "Story",
      priority: "Medium",
      dueDate: "2026-12-29",
      overdue: false,
      module: "ERP",
      description: `Active work for ERP-${i}.`,
      reporter: { id: 3, name: "Viral Parmar" },
      assignee: i === 20 ? { id: 220, name: "Alex Fox" } : { id: 3, name: "Viral Parmar" },
      ...(i === 20 ? { aiApproval: "waiting" } : {}),
      comments: [],
      history: [],
    });
  }
  for (let i = 22; i <= 23; i++) {
    list.push({
      number: `ERP-${i}`,
      title: `Issue fix verification ${i}`,
      status: "To Do",
      type: "Issue",
      priority: "High",
      dueDate: "2026-12-30",
      overdue: false,
      module: "Billing",
      description: `Issue details for ERP-${i}.`,
      reporter: { id: 5, name: "QA Lead" },
      assignee: { id: 4, name: "Dev A" },
      comments: [],
      history: [],
    });
  }
  for (let i = 24; i <= 25; i++) {
    list.push({
      number: `ERP-${i}`,
      title: `Completed release check ${i}`,
      status: "Done",
      type: "Story",
      priority: "Low",
      dueDate: "2026-12-15",
      overdue: false,
      module: "QA",
      description: `Done item ERP-${i}.`,
      reporter: { id: 3, name: "Viral Parmar" },
      assignee: { id: 4, name: "Dev A" },
      comments: [],
      history: [],
    });
  }
  list.push(
    {
      number: "ERP-26",
      title: "Team planning review item 26",
      status: "In Review",
      type: "Story",
      priority: "High",
      dueDate: "2026-12-29",
      overdue: false,
      module: "Production",
      description: "Team story reported by Tanvi.",
      reporter: { id: 66, name: "Tanvi Patel" },
      assignee: { id: 220, name: "Alex Fox" },
      aiApproval: "waiting",
      comments: [],
      history: [],
    },
    {
      number: "ERP-27",
      title: "Team dispatch invoice check 27",
      status: "In Review",
      type: "Issue",
      priority: "Medium",
      dueDate: "2026-12-29",
      overdue: false,
      module: "Sales",
      description: "Team issue reported by Tanvi.",
      reporter: { id: 66, name: "Tanvi Patel" },
      assignee: { id: 220, name: "Alex Fox" },
      aiApproval: "approved",
      comments: [],
      history: [],
    }
  );
  return list;
}

function createMockMcpServer() {
  const stories = new Map(buildSampleStories().map((s) => [s.number, s]));
  const toolCalls = [];
  let listStoriesDelayMs = 0;

  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const raw = Buffer.concat(chunks).toString("utf8");
    const payload = raw ? JSON.parse(raw) : {};

    if (payload.method === "initialize") {
      res.writeHead(200, {
        "Content-Type": "application/json",
        "Mcp-Session-Id": "e2e-mcp-sid-1",
      });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: payload.id,
          result: {
            protocolVersion: "2025-03-26",
            capabilities: {},
            serverInfo: { name: "mock-e2e-mcp", version: "1.0.0" },
          },
        })
      );
      return;
    }

    if (payload.method === "notifications/initialized") {
      res.writeHead(202, { "Content-Type": "application/json" });
      res.end();
      return;
    }

    if (payload.method === "tools/call") {
      const name = payload.params?.name;
      const args = payload.params?.arguments || {};
      toolCalls.push({ name, args, ts: Date.now() });

      let data;
      if (name === "whoami") {
        data = { id: 3, name: "Viral Parmar", email: "viral@fiscalox.com" };
      } else if (name === "list_projects") {
        data = {
          projects: [
            { id: 10222, key: "ERP", name: "Pharma API ERP" },
            { id: 47, key: "PERP", name: "Pharma ERP" },
          ],
        };
      } else if (name === "list_stories") {
        if (listStoriesDelayMs > 0) {
          await delay(listStoriesDelayMs);
        }
        let items = Array.from(stories.values());
        if (args.projectId && Number(args.projectId) === 47) items = [];
        if (args.status) items = items.filter((s) => s.status === args.status);
        if (!args.includeDone && args.status !== "Done") items = items.filter((s) => s.status !== "Done");
        if (args.type) items = items.filter((s) => s.type === args.type);
        if (args.overdue) items = items.filter((s) => s.overdue && s.status !== "Done");
        if (args.reporter === "me") items = items.filter((s) => s.reporter?.id === 3);
        if (args.assignee === "me") items = items.filter((s) => s.assignee?.id === 3);
        if (args.query) {
          const q = args.query.toLowerCase();
          items = items.filter(
            (s) =>
              s.number.toLowerCase().includes(q) ||
              s.title.toLowerCase().includes(q) ||
              (s.module || "").toLowerCase().includes(q)
          );
        }
        const total = items.length;
        const lim = Number(args.limit) || 50;
        data = { stories: items.slice(0, lim), total };
      } else if (name === "get_story") {
        data = stories.get(args.number) || { number: args.number, title: args.number, status: "To Do" };
      } else if (name === "update_story") {
        const cur = stories.get(args.number);
        const updated = {
          ...cur,
          ...(args.status !== undefined ? { status: args.status } : {}),
          ...(args.priority !== undefined ? { priority: args.priority } : {}),
          ...(args.dueDate !== undefined ? { dueDate: args.dueDate } : {}),
        };
        stories.set(args.number, updated);
        data = updated;
      } else if (name === "add_comment") {
        const cur = stories.get(args.number);
        const updated = {
          ...cur,
          comments: [...(cur.comments || []), { by: "Viral Parmar", at: new Date().toISOString(), text: args.comment }],
        };
        stories.set(args.number, updated);
        data = { ok: true };
      } else {
        data = { ok: true };
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: payload.id,
          result: { content: [{ type: "text", text: JSON.stringify(data) }] },
        })
      );
      return;
    }

    res.writeHead(400);
    res.end();
  });

  return {
    server,
    toolCalls,
    stories,
    setListStoriesDelay(ms) {
      listStoriesDelayMs = ms;
    },
  };
}

class CdpClient {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();

    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`CDP ${msg.error.message}`));
        else resolve(msg.result);
      } else if (msg.method) {
        const set = this.listeners.get(msg.method);
        if (set) {
          for (const cb of set) cb(msg.params || {});
        }
      }
    });
  }

  on(method, cb) {
    if (!this.listeners.has(method)) this.listeners.set(method, new Set());
    this.listeners.get(method).add(cb);
    return () => this.listeners.get(method)?.delete(cb);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, 15_000);
      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evalJs(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        `Browser JS error: ${res.exceptionDetails.exception?.description || res.exceptionDetails.text}`
      );
    }
    return res.result?.value;
  }

  async waitFor(fnExpr, timeoutMs = 8000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const val = await this.evalJs(`Boolean(${fnExpr})`);
      if (val) return;
      await delay(50);
    }
    throw new Error(`Timed out waiting for: ${fnExpr}`);
  }

  async close() {
    this.ws.close();
  }
}

async function launchHeadlessChrome(userDataDir) {
  const chrome = spawn(
    "/usr/bin/google-chrome",
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] }
  );

  const wsBrowserUrl = await new Promise((resolve, reject) => {
    let stderrBuf = "";
    const timer = setTimeout(() => reject(new Error(`Chrome startup timeout. stderr: ${stderrBuf}`)), 15_000);
    chrome.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString("utf8");
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    chrome.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}): ${stderrBuf}`));
    });
  });

  const cdpUrl = new URL(wsBrowserUrl);
  const targetsRes = await fetch(`http://127.0.0.1:${cdpUrl.port}/json/list`);
  const targets = await targetsRes.json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  assert.ok(pageTarget?.webSocketDebuggerUrl, "Chrome did not expose a page target");

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  return { chrome, cdp: new CdpClient(ws) };
}

describe("PWA Mobile 390x844 E2E (R1 Scroll, R2 Efficiency, R3 Quick Triage & Tokens)", () => {
  let tmpDataDir;
  let tmpChromeDir;
  let mockMcp;
  let appServer;
  let baseUrl;
  let chromeProc;
  let cdp;
  const sid = "e2e-valid-session-id";
  const apiRequests = [];

  before(async () => {
    tmpDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "s0m-e2e-data-"));
    tmpChromeDir = fs.mkdtempSync(path.join(os.tmpdir(), "s0m-e2e-chrome-"));

    fs.writeFileSync(
      path.join(tmpDataDir, "store.json"),
      JSON.stringify(
        {
          clients: {},
          sessions: {
            [sid]: {
              accessToken: "e2e-mock-token",
              refreshToken: null,
              expiresAt: Date.now() + 3_600_000,
              clientId: "mock-client",
              updatedAt: Date.now(),
            },
          },
        },
        null,
        2
      )
    );

    mockMcp = createMockMcpServer();
    await new Promise((resolve) => mockMcp.server.listen(0, "127.0.0.1", resolve));
    const mcpUrl = `http://127.0.0.1:${mockMcp.server.address().port}/mcp`;

    process.env.SPRINT0_DATA_DIR = tmpDataDir;
    process.env.SPRINT0_MCP_URL = mcpUrl;
    process.env.SPRINT0_CACHE_TTL_MS = "20000";
    process.env.SPRINT0_MCP_CONCURRENCY = "2";
    process.env.SPRINT0_MCP_SPACING_MS = "20";

    const { createAppServer } = await import("../server.mjs");
    appServer = createAppServer({ mcpUrl, dataDir: tmpDataDir });
    await new Promise((resolve) => appServer.listen(0, "127.0.0.1", resolve));
    baseUrl = `http://127.0.0.1:${appServer.address().port}`;

    const launched = await launchHeadlessChrome(tmpChromeDir);
    chromeProc = launched.chrome;
    cdp = launched.cdp;

    await cdp.send("Page.enable");
    await cdp.send("Network.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true,
    });
    await cdp.send("Network.setCookie", {
      name: "s0m_sid",
      value: sid,
      url: baseUrl,
      path: "/",
      httpOnly: true,
    });

    cdp.on("Network.requestWillBeSent", (params) => {
      const url = params.request?.url || "";
      if (url.startsWith(`${baseUrl}/api/`)) {
        apiRequests.push({
          method: params.request.method,
          path: url.slice(baseUrl.length),
          ts: Date.now(),
        });
      }
    });
  });

  after(async () => {
    try {
      await cdp?.close();
    } catch {
      // ignore
    }
    if (chromeProc && !chromeProc.killed) {
      chromeProc.kill("SIGKILL");
    }
    await new Promise((resolve) => appServer?.close(resolve));
    await new Promise((resolve) => mockMcp?.server.close(resolve));
    fs.rmSync(tmpDataDir, { recursive: true, force: true });
    fs.rmSync(tmpChromeDir, { recursive: true, force: true });
  });

  it("loads cleanly with zero boot double-fetch and keeps navigation/filter/sort/revisit calls minimal", async () => {
    apiRequests.length = 0;
    mockMcp.toolCalls.length = 0;

    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await cdp.waitFor(
      '!document.getElementById("shell-view").classList.contains("hidden") && document.querySelectorAll("#home-review-list .story-strip").length >= 10'
    );

    const bootStoryCalls = apiRequests.filter((r) => r.path.startsWith("/api/stories"));
    assert.equal(bootStoryCalls.length, 1, `expected 1 /api/stories call on boot (complete snapshot), got ${bootStoryCalls.length}`);

    // Clear counters and verify tab switching, filters, sort, story revisit, and refresh cooldown
    apiRequests.length = 0;
    mockMcp.toolCalls.length = 0;

    // Tab switch: Board -> Stories -> Me -> Focus
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="board"]').click()`);
    await cdp.waitFor('document.querySelectorAll("#board-list .story-strip").length >= 10');

    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="stories"]').click()`);
    await cdp.waitFor('document.querySelectorAll("#stories-list .story-strip").length >= 10');

    // Toggle filter chips & sort on Stories locally without hitting /api/stories
    for (const f of ["In Review", "In Progress", "overdue", "open"]) {
      await cdp.evalJs(`document.querySelector('#filter-chips .f-chip[data-filter="${f}"]').click()`);
      await delay(30);
    }
    for (const sortVal of ["due", "priority", "default"]) {
      await cdp.evalJs(`
        document.getElementById("sort-picker-btn").click();
      `);
      await cdp.waitFor(`!document.getElementById("picker-modal").classList.contains("hidden")`);
      await cdp.evalJs(`document.querySelector('#picker-list .picker-opt[data-val="${sortVal}"]').click()`);
      await delay(30);
    }

    assert.equal(
      apiRequests.filter((r) => r.path.startsWith("/api/stories")).length,
      0,
      "Board/Stories tab switches, filter chips, and sort toggles must use local complete snapshot with 0 /api/stories calls"
    );

    // Rapid tab switches
    await cdp.evalJs(`
      for (const t of ["profile", "home", "board", "stories", "home"]) {
        document.querySelector('.nav-item[data-tab="' + t + '"]').click();
      }
    `);
    await delay(100);
    const rapidSwitchStoryCalls = apiRequests.filter((r) => r.path.startsWith("/api/stories"));
    assert.ok(
      rapidSwitchStoryCalls.length <= 1,
      `rapid tab switches should not burst /api/stories calls, got ${rapidSwitchStoryCalls.length}`
    );

    // Open detail view for ERP-1, close, and revisit within TTL -> 1 detail call total
    apiRequests.length = 0;
    await cdp.evalJs(`document.querySelector('#home-review-list .story-strip[data-key="ERP-1"]').click()`);
    await cdp.waitFor(
      '!document.getElementById("detail-view").classList.contains("hidden") && Boolean(document.querySelector("#detail-content .detail-title"))'
    );
    await cdp.evalJs(`document.getElementById("back-btn").click()`);
    await cdp.waitFor('document.getElementById("detail-view").classList.contains("hidden")');

    await cdp.evalJs(`document.querySelector('#home-review-list .story-strip[data-key="ERP-1"]').click()`);
    await cdp.waitFor('!document.getElementById("detail-view").classList.contains("hidden")');
    await delay(60);
    const detailCalls = apiRequests.filter((r) => r.path.startsWith("/api/stories/ERP-1"));
    assert.equal(detailCalls.length, 1, "revisiting same story within TTL should use client cache (0 extra calls)");
    await cdp.evalJs(`document.getElementById("back-btn").click()`);
    await cdp.waitFor('document.getElementById("detail-view").classList.contains("hidden")');

    // Repeated refresh burst -> cooldown toast ("Already up to date") + 1 forced call
    apiRequests.length = 0;
    await cdp.evalJs(`
      document.getElementById("global-refresh-btn").click();
      document.getElementById("global-refresh-btn").click();
    `);
    await delay(120);
    const burstCalls = apiRequests.filter((r) => r.path.startsWith("/api/stories"));
    assert.equal(burstCalls.length, 1, "rapid refresh bursts must be coalesced / cooled down to 1 call");
    const toastText = await cdp.evalJs(`document.getElementById("toast").textContent`);
    assert.match(toastText, /Already up to date/i);
  });

  it("drives horizontal viewport-edge scroll animation cleanly across Focus, Board, and Stories (R1)", async () => {
    const inspectScrollTab = async (tabName, listSelector) => {
      await cdp.evalJs(`document.querySelector('.nav-item[data-tab="${tabName}"]').click()`);
      await cdp.waitFor(`document.querySelectorAll("${listSelector} .swipe-wrap").length >= 12`);
      await cdp.evalJs(`window.scrollTo(0, 0)`);
      await delay(90);

      // Visible cards inside edges rest at 0px with zero horizontal overflow
      const topMetrics = await cdp.evalJs(`(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const topbar = document.querySelector(".topbar")?.getBoundingClientRect().bottom || 0;
        const boardBar = "${tabName}" === "board"
          ? (document.querySelector("#page-board .glide-tabs-wrap")?.getBoundingClientRect().bottom || 0)
          : 0;
        const topEdge = Math.max(0, topbar, boardBar);
        const navRect = document.getElementById("bottom-nav")?.getBoundingClientRect();
        const bottomEdge = navRect && navRect.height ? Math.min(window.innerHeight, navRect.top + navRect.height * 0.72) : window.innerHeight - 10;
        const wraps = Array.from(document.querySelectorAll("${listSelector} .swipe-wrap")).map((el) => {
          const r = el.getBoundingClientRect();
          const tr = getComputedStyle(el).transform;
          const tx = tr && tr !== "none" ? new DOMMatrixReadOnly(tr).m41 : 0;
          return { top: r.top, bottom: r.bottom, tx };
        });
        const centered = wraps.filter((w) => w.top >= topEdge + 12 && w.bottom <= bottomEdge - 12);
        return {
          overflow,
          centeredCount: centered.length,
          maxCenteredTx: Math.max(0, ...centered.map((c) => Math.abs(c.tx))),
          scrollTarget: wraps[3]?.top ? Math.round(wraps[3].top - topEdge - 24) : 260,
        };
      })()`);

      assert.equal(topMetrics.overflow, false, `${tabName}: zero horizontal overflow at scrollY=0`);
      assert.ok(topMetrics.centeredCount > 0, `${tabName}: expected centered cards at scrollY=0`);
      assert.ok(topMetrics.maxCenteredTx < 0.5, `${tabName}: centered cards must rest at 0px`);

      // Scroll down so a top card crosses topEdge and a bottom card crosses bottomEdge (both strictly right-side +tx)
      const scrollYDown = Math.max(220, topMetrics.scrollTarget);
      await cdp.evalJs(`window.scrollTo(0, ${scrollYDown})`);
      await delay(110);

      const downMetrics = await cdp.evalJs(`(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const topbar = document.querySelector(".topbar")?.getBoundingClientRect().bottom || 0;
        const boardBar = "${tabName}" === "board"
          ? (document.querySelector("#page-board .glide-tabs-wrap")?.getBoundingClientRect().bottom || 0)
          : 0;
        const topEdge = Math.max(0, topbar, boardBar);
        const navRect = document.getElementById("bottom-nav")?.getBoundingClientRect();
        const bottomEdge = navRect && navRect.height ? Math.min(window.innerHeight, navRect.top + navRect.height * 0.72) : window.innerHeight - 10;
        const wraps = Array.from(document.querySelectorAll("${listSelector} .swipe-wrap")).map((el) => {
          const r = el.getBoundingClientRect();
          const tr = getComputedStyle(el).transform;
          const tx = tr && tr !== "none" ? new DOMMatrixReadOnly(tr).m41 : 0;
          return { top: r.top, bottom: r.bottom, tx };
        });
        const topCrossing = wraps.filter((w) => w.top < topEdge - 6 && w.bottom > topEdge + 8);
        const bottomCrossing = wraps.filter((w) => w.top < bottomEdge - 8 && w.bottom > bottomEdge + 6);
        const centered = wraps.filter((w) => w.top >= topEdge + 12 && w.bottom <= bottomEdge - 12);
        const minTx = Math.min(0, ...wraps.map((w) => w.tx));
        return { overflow, topCrossing, bottomCrossing, centered, minTx };
      })()`);

      assert.equal(downMetrics.overflow, false, `${tabName}: zero horizontal overflow while scrolled down`);
      assert.ok(downMetrics.minTx >= -0.5, `${tabName}: never shift left (negative tx), got ${downMetrics.minTx}`);
      assert.ok(downMetrics.topCrossing.length > 0, `${tabName}: expected a card crossing top viewport edge`);
      assert.ok(
        downMetrics.topCrossing.some((w) => w.tx > 5),
        `${tabName}: top-exiting card must slide out right (+tx), got ${JSON.stringify(downMetrics.topCrossing)}`
      );
      if (downMetrics.bottomCrossing.length > 0) {
        assert.ok(
          downMetrics.bottomCrossing.some((w) => w.tx > 5),
          `${tabName}: bottom-entering card must slide in from right (+tx), got ${JSON.stringify(downMetrics.bottomCrossing)}`
        );
      }
      assert.ok(
        downMetrics.centered.every((w) => Math.abs(w.tx) < 0.5),
        `${tabName}: centered cards must rest at 0px`
      );

      // Scroll up mid-way and verify bottom-exiting slides right (+tx), then return to scrollY=0
      await cdp.evalJs(`window.scrollTo(0, ${Math.round(scrollYDown * 0.45)})`);
      await delay(90);
      const midUpMetrics = await cdp.evalJs(`(() => {
        const wraps = Array.from(document.querySelectorAll("${listSelector} .swipe-wrap")).map((el) => {
          const r = el.getBoundingClientRect();
          const tr = getComputedStyle(el).transform;
          const tx = tr && tr !== "none" ? new DOMMatrixReadOnly(tr).m41 : 0;
          return { top: r.top, bottom: r.bottom, tx };
        });
        const navRect = document.getElementById("bottom-nav")?.getBoundingClientRect();
        const bottomEdge = navRect && navRect.height ? Math.min(window.innerHeight, navRect.top + navRect.height * 0.72) : window.innerHeight - 10;
        const bottomExiting = wraps.filter((w) => w.top < bottomEdge - 8 && w.bottom > bottomEdge + 6);
        return { bottomExiting, minTx: Math.min(0, ...wraps.map((w) => w.tx)) };
      })()`);
      assert.ok(midUpMetrics.minTx >= -0.5, `${tabName}: scroll up must never shift left`);
      if (midUpMetrics.bottomExiting.length > 0) {
        assert.ok(
          midUpMetrics.bottomExiting.some((w) => w.tx > 5),
          `${tabName}: scrolling up must slide bottom-exiting card right (+tx)`
        );
      }

      await cdp.evalJs(`window.scrollTo(0, 0)`);
      await delay(90);
      const resetFirstTx = await cdp.evalJs(`(() => {
        const el = document.querySelector("${listSelector} .swipe-wrap");
        const tr = el ? getComputedStyle(el).transform : "none";
        return tr && tr !== "none" ? Math.abs(new DOMMatrixReadOnly(tr).m41) : 0;
      })()`);
      assert.ok(resetFirstTx < 0.5, `${tabName}: first card must return to 0px at scrollY=0`);
    };

    await inspectScrollTab("home", "#home-review-list");
    await inspectScrollTab("board", "#board-list");
    await inspectScrollTab("stories", "#stories-list");

    // Verify prefers-reduced-motion disables horizontal shift
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await cdp.evalJs(`window.scrollTo(0, 260)`);
    await delay(90);
    const maxReducedTx = await cdp.evalJs(`(() => {
      const wraps = Array.from(document.querySelectorAll("#stories-list .swipe-wrap"));
      return Math.max(0, ...wraps.map((el) => {
        const tr = getComputedStyle(el).transform;
        return tr && tr !== "none" ? Math.abs(new DOMMatrixReadOnly(tr).m41) : 0;
      }));
    })()`);
    assert.ok(maxReducedTx < 0.5, `prefers-reduced-motion: reduce must disable horizontal shift, got ${maxReducedTx}`);

    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
    });
    await cdp.evalJs(`window.scrollTo(0, 0)`);
  });

  it("supports quick triage modal, project profiles, Done celebration vanish, tokens, and v=22 assets (R3 / R4)", async () => {
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="stories"]').click()`);
    await cdp.waitFor('document.querySelectorAll("#stories-list .story-strip").length >= 10');
    await cdp.evalJs(`window.scrollTo(0, 0)`);
    await delay(50);

    // Tap Google Messages Project Avatar (.msg-ava[data-triage-key]) on ERP-4 -> opens #triage-modal, NOT #detail-view
    const rowChecks = await cdp.evalJs(`(() => {
      const strip = document.querySelector('#stories-list .story-strip[data-key="ERP-4"]');
      return {
        hasAvaKey: strip?.querySelector('.msg-ava-key')?.textContent.trim(),
        avaContained: (() => {
          const ava = strip?.querySelector('.msg-ava');
          const key = strip?.querySelector('.msg-ava-key');
          if (!ava || !key) return false;
          return key.getBoundingClientRect().width <= ava.getBoundingClientRect().width;
        })(),
        hasModule: Boolean(strip?.querySelector('.msg-module')?.textContent.trim()),
        hasSnippet: Boolean(strip?.querySelector('.msg-snippet')?.textContent.trim()),
        hasDue: Boolean(strip?.querySelector('.msg-due')?.textContent.trim()),
        hasStatusTint: strip?.classList.contains('st-review'),
        noOldPill: !strip?.querySelector('.strip-status-pill'),
        noStatusWord: !strip?.querySelector('.msg-st-label'),
      };
    })()`);
    assert.equal(rowChecks.hasAvaKey, "ERP");
    assert.equal(rowChecks.avaContained, true);
    assert.equal(rowChecks.hasModule, true);
    assert.equal(rowChecks.hasSnippet, true);
    assert.equal(rowChecks.hasDue, true);
    assert.equal(rowChecks.hasStatusTint, true);
    assert.equal(rowChecks.noOldPill, true);
    assert.equal(rowChecks.noStatusWord, true);

    await cdp.evalJs(`
      document.querySelector('#stories-list .story-strip[data-key="ERP-4"] [data-triage-key="ERP-4"]').click();
    `);
    await cdp.waitFor('!document.getElementById("triage-modal").classList.contains("hidden")');
    const detailHidden = await cdp.evalJs(`document.getElementById("detail-view").classList.contains("hidden")`);
    assert.equal(detailHidden, true, "tapping avatar quick-triage must NOT open #detail-view");

    // One-tap status update in #triage-modal -> PATCHes once with 0 extra list_stories calls
    apiRequests.length = 0;
    mockMcp.toolCalls.length = 0;

    const tappedStatus = await cdp.evalJs(`(() => {
      const modal = document.getElementById("triage-modal");
      const btn = modal.querySelector('[data-triage-status="In Progress"], [data-status="In Progress"]')
        || Array.from(modal.querySelectorAll("button")).find((b) => b.textContent.trim() === "In Progress");
      if (!btn) return false;
      btn.click();
      return true;
    })()`);
    assert.equal(tappedStatus, true, "expected one-tap 'In Progress' status button in #triage-modal");

    await cdp.waitFor(`
      document.querySelector('#stories-list .story-strip[data-key="ERP-4"]')?.dataset.status === "In Progress"
        && document.querySelector('#stories-list .story-strip[data-key="ERP-4"]')?.classList.contains('st-progress')
    `);
    const popAndToast = await cdp.evalJs(`(() => ({
      hasPop: document.querySelector('#stories-list .story-strip[data-key="ERP-4"]')?.closest('.swipe-wrap')?.classList.contains('row-status-pop'),
      toastOk: document.getElementById('toast')?.classList.contains('tone-ok'),
    }))()`);
    assert.equal(popAndToast.hasPop, true, "updated row should trigger .row-status-pop feedback");
    assert.equal(popAndToast.toastOk, true, "status update should trigger .tone-ok animated toast");
    await delay(100);

    const patchCalls = apiRequests.filter((r) => r.method === "PATCH" && r.path === "/api/stories/ERP-4");
    const extraListCalls = mockMcp.toolCalls.filter((c) => c.name === "list_stories");
    assert.equal(patchCalls.length, 1, "quick triage should send 1 PATCH /api/stories/ERP-4");
    assert.equal(extraListCalls.length, 0, "quick triage must update in-place without triggering extra list_stories calls");

    // Close triage modal if still open
    await cdp.evalJs(`
      if (!document.getElementById("triage-modal").classList.contains("hidden")) {
        document.getElementById("close-triage-btn")?.click();
      }
    `);

    // Check dark theme tokens
    const darkTokens = await cdp.evalJs(`(() => {
      const cs = getComputedStyle(document.documentElement);
      return {
        bg: cs.getPropertyValue("--bg").trim().toLowerCase(),
        surface: cs.getPropertyValue("--surface").trim().toLowerCase(),
        accent: cs.getPropertyValue("--accent").trim().toLowerCase(),
      };
    })()`);
    assert.equal(darkTokens.bg, "#0a0a0c");
    assert.equal(darkTokens.surface, "#121318");
    assert.equal(darkTokens.accent, "#ff5a36");

    // Switch to Me tab & Light theme -> verify light tokens
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="profile"]').click()`);
    await cdp.evalJs(`document.querySelector('#theme-picker .seg-opt[data-theme="light"]').click()`);
    await delay(40);
    const lightTokens = await cdp.evalJs(`(() => {
      const cs = getComputedStyle(document.documentElement);
      return {
        bg: cs.getPropertyValue("--bg").trim().toLowerCase(),
        surface: cs.getPropertyValue("--surface").trim().toLowerCase(),
        accent: cs.getPropertyValue("--accent").trim().toLowerCase(),
      };
    })()`);
    assert.equal(lightTokens.bg, "#f6f7f9");
    assert.equal(lightTokens.surface, "#ffffff");
    assert.equal(lightTokens.accent, "#ff5a36");

    // Customize Project Profile (color + logo instead of key code) in Profile tab
    await cdp.waitFor('document.querySelectorAll("#project-profiles-list .proj-prof-item").length >= 1');
    await cdp.evalJs(`document.querySelector('#project-profiles-list [data-proj-profile-id="10222"]')?.click()`);
    await cdp.waitFor('!document.getElementById("proj-profile-modal").classList.contains("hidden")');
    await cdp.evalJs(`
      document.querySelector('#proj-prof-colors [data-proj-color="#10b981"]')?.click();
      document.querySelector('#proj-prof-logos [data-proj-logo="pill"]')?.click();
      document.getElementById("proj-prof-done-btn")?.click();
    `);
    await cdp.waitFor('document.getElementById("proj-profile-modal").classList.contains("hidden")');
    const customProfState = await cdp.evalJs(`(() => {
      const prefRow = document.querySelector('#project-profiles-list [data-proj-profile-id="10222"]');
      const stripAva = document.querySelector('#stories-list .story-strip[data-key="ERP-4"] .msg-ava');
      return {
        prefSub: prefRow?.querySelector('.proj-pref-sub')?.textContent.trim(),
        hasColorClass: stripAva?.classList.contains('has-proj-color'),
        hasSvgLogo: Boolean(stripAva?.querySelector('.msg-ava-svg')),
        noKeyText: !stripAva?.querySelector('.msg-ava-key'),
        stored: Boolean(localStorage.getItem('s0_project_profiles')),
      };
    })()`);
    assert.match(customProfState.prefSub || "", /Pharma · Emerald/);
    assert.equal(customProfState.hasColorClass, true);
    assert.equal(customProfState.hasSvgLogo, true);
    assert.equal(customProfState.noKeyText, true);
    assert.equal(customProfState.stored, true);

    // Reset back to default Key code & Auto color
    await cdp.evalJs(`document.querySelector('#project-profiles-list [data-proj-profile-id="10222"]')?.click()`);
    await cdp.waitFor('!document.getElementById("proj-profile-modal").classList.contains("hidden")');
    await cdp.evalJs(`
      document.getElementById("proj-prof-reset-btn")?.click();
      document.getElementById("proj-prof-done-btn")?.click();
    `);
    await cdp.waitFor('document.getElementById("proj-profile-modal").classList.contains("hidden")');
    const resetAvaOk = await cdp.evalJs(`
      document.querySelector('#stories-list .story-strip[data-key="ERP-4"] .msg-ava-key')?.textContent.trim() === "ERP"
    `);
    assert.equal(resetAvaOk, true, "resetting project profile should restore key code badge");

    // Plain spoken English copy checks
    const copy = await cdp.evalJs(`({
      storiesTab: document.querySelector('.nav-item[data-tab="stories"]')?.textContent.trim(),
      focusHeader: document.querySelector('#page-home .head-with-hint h2')?.textContent.trim(),
      loginSub: document.querySelector('#login-view .muted')?.textContent.trim(),
    })`);
    assert.equal(copy.storiesTab, "Stories");
    assert.equal(copy.focusHeader, "Waiting on you");
    assert.match(copy.loginSub || "", /Check story status/i);

    // Verify details Bento/Spec card & Composer Dock visibility across subtabs
    await cdp.evalJs(`document.querySelector('#stories-list .story-strip')?.click()`);
    await cdp.waitFor('!document.getElementById("detail-view").classList.contains("hidden") && Boolean(document.querySelector("#detail-content .detail-hero-card .meta-bento"))');
    const detailChecks = await cdp.evalJs(`(() => {
      const hasSpec = Boolean(document.querySelector("#detail-content .spec-card"));
      document.querySelector('#detail-subtabs [data-subtab="history"]')?.click();
      const dockHiddenOnHistory = document.getElementById("composer-dock")?.classList.contains("hidden");
      document.querySelector('#detail-subtabs [data-subtab="overview"]')?.click();
      const dockShownOnOverview = !document.getElementById("composer-dock")?.classList.contains("hidden");
      document.getElementById("back-btn")?.click();
      return { hasSpec, dockHiddenOnHistory, dockShownOnOverview };
    })()`);
    assert.equal(detailChecks.hasSpec, true, "details view must render .spec-card");
    assert.equal(detailChecks.dockHiddenOnHistory, true, "composer dock should hide on History tab");
    assert.equal(detailChecks.dockShownOnOverview, true, "composer dock should show on Details tab");
    await cdp.waitFor('document.getElementById("detail-view").classList.contains("hidden")');

    // Mark ERP-5 Done on Focus -> modal auto-closes, row celebrates (✓ Done badge) -> vanishes cleanly from Overdue & Review
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="home"]').click()`);
    await cdp.waitFor('Boolean(document.querySelector(\'#home-overdue-list .story-strip[data-key="ERP-5"]\'))');
    await cdp.evalJs(`document.querySelector('#home-overdue-list [data-triage-key="ERP-5"]')?.click()`);
    await cdp.waitFor('!document.getElementById("triage-modal").classList.contains("hidden")');
    await cdp.evalJs(`document.querySelector('#triage-modal [data-triage-status="Done"]')?.click()`);

    await cdp.waitFor(`
      document.getElementById("triage-modal").classList.contains("hidden")
        && Boolean(document.querySelector('#home-overdue-list .story-strip[data-key="ERP-5"]')?.closest('.swipe-wrap')?.classList.contains('row-celebrating'))
    `);
    const badgeOk = await cdp.evalJs(`
      document.querySelector('#home-overdue-list .story-strip[data-key="ERP-5"]')?.closest('.swipe-wrap')?.querySelector('.row-celebrate-badge')?.textContent.trim()
    `);
    assert.equal(badgeOk, "✓ Done", "Done celebration should show ✓ Done badge on row");

    await cdp.waitFor(`
      !document.querySelector('#home-overdue-list .story-strip[data-key="ERP-5"]')
        && !document.querySelector('#home-review-list .story-strip[data-key="ERP-5"]')
    `, 3000);

    // Switch back to stories tab for remaining detail checks
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="stories"]').click()`);
    await cdp.waitFor('document.querySelectorAll("#stories-list .story-strip").length >= 10');

    // Verify v=22 assets, sw.js cache name, and updated PWA icons
    const [htmlRes, swRes, manifestRes, icon192Res, iconMaskRes] = await Promise.all([
      fetch(`${baseUrl}/`).then((r) => r.text()),
      fetch(`${baseUrl}/sw.js`).then((r) => r.text()),
      fetch(`${baseUrl}/manifest.webmanifest`).then((r) => r.json()),
      fetch(`${baseUrl}/icons/icon-v2-192.png`),
      fetch(`${baseUrl}/icons/icon-maskable-v2-512.png`),
    ]);
    assert.match(htmlRes, /\/styles\.css\?v=22/);
    assert.match(htmlRes, /\/app\.js\?v=22/);
    assert.match(htmlRes, /\/icons\/icon\.svg\?v=22/);
    assert.match(swRes, /s0-mobile-v22/);
    assert.ok(manifestRes.icons.some((i) => i.src === "/icons/icon-v2-512.png" && i.purpose === "any"));
    assert.ok(manifestRes.icons.some((i) => i.src === "/icons/icon-maskable-v2-512.png" && i.purpose === "maskable"));
    assert.equal(icon192Res.status, 200);
    assert.equal(iconMaskRes.status, 200);
  });

  it("displays AI approval status across rows, detail, triage, and filters, and toggles All In Review on Focus", async () => {
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="home"]').click()`);
    await cdp.waitFor('document.querySelectorAll("#home-review-list .story-strip").length >= 10');

    // Focus defaults to "By me" ("Waiting on you"): excludes ERP-26/27 by Tanvi, shows AI badges + Hero AI pill
    const mineState = await cdp.evalJs(`(() => {
      const heroAi = document.getElementById("hero-ai-waiting-pill")?.textContent.trim();
      const hasErp26 = Boolean(document.querySelector('#home-review-list .story-strip[data-key="ERP-26"]'));
      const erp12Ai = document.querySelector('#home-review-list .story-strip[data-key="ERP-12"] .msg-ai-tag')?.textContent.trim();
      const erp8Ai = document.querySelector('#home-review-list .story-strip[data-key="ERP-8"] .msg-ai-tag')?.textContent.trim();
      const cntMine = document.getElementById("scope-cnt-mine")?.textContent.trim();
      const cntAll = document.getElementById("scope-cnt-all")?.textContent.trim();
      const heading = document.getElementById("focus-review-heading")?.textContent.trim();
      return { heroAi, hasErp26, erp12Ai, erp8Ai, cntMine, cntAll, heading };
    })()`);
    assert.equal(mineState.heading, "Waiting on you");
    assert.equal(mineState.hasErp26, false, "By me Focus must exclude team In Review stories");
    assert.equal(mineState.erp12Ai, "AI Waiting");
    assert.equal(mineState.erp8Ai, "AI Approved");
    assert.match(mineState.heroAi || "", /AI waiting/);
    assert.ok(Number(mineState.cntAll) > Number(mineState.cntMine), `All (${mineState.cntAll}) should exceed By me (${mineState.cntMine})`);

    // Toggle to "All In Review" using the Focus swipe toggle control -> includes ERP-26 & ERP-27 with reporter tag
    apiRequests.length = 0;
    await cdp.evalJs(`document.querySelector('#focus-scope-toggle .scope-opt[data-scope="all"]').click()`);
    await cdp.waitFor('document.getElementById("focus-review-heading")?.textContent.trim() === "All in review"');
    await cdp.waitFor('Boolean(document.querySelector(\'#home-review-list .story-strip[data-key="ERP-26"]\'))');

    const allState = await cdp.evalJs(`(() => {
      const strip26 = document.querySelector('#home-review-list .story-strip[data-key="ERP-26"]');
      const strip27 = document.querySelector('#home-review-list .story-strip[data-key="ERP-27"]');
      return {
        eyebrow: document.getElementById("hero-eyebrow-label")?.textContent.trim(),
        heroCount: document.getElementById("hero-review-num")?.textContent.trim(),
        hasScopeClass: document.getElementById("hero-card")?.classList.contains("scope-all"),
        rep26: strip26?.querySelector(".msg-rep-tag")?.textContent.trim(),
        ai26: strip26?.querySelector(".msg-ai-tag")?.textContent.trim(),
        ai27: strip27?.querySelector(".msg-ai-tag")?.textContent.trim(),
      };
    })()`);
    assert.equal(allState.eyebrow, "ALL IN REVIEW");
    assert.equal(allState.hasScopeClass, true);
    assert.equal(allState.rep26, "by Tanvi");
    assert.equal(allState.ai26, "AI Waiting");
    assert.equal(allState.ai27, "AI Approved");
    assert.equal(apiRequests.filter((r) => r.path.startsWith("/api/stories")).length, 0, "Focus swipe toggle should use local complete snapshot");

    // Swipe toggle horizontally back to "By me" via pointer drag scrub on #focus-scope-toggle
    await cdp.evalJs(`(() => {
      const el = document.getElementById("focus-scope-toggle");
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 11, clientX: r.right - 20, clientY: r.top + r.height / 2, button: 0 }));
      el.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 11, clientX: r.left + 20, clientY: r.top + r.height / 2 }));
      el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 11, clientX: r.left + 20, clientY: r.top + r.height / 2 }));
    })()`);
    await cdp.waitFor('document.getElementById("focus-review-heading")?.textContent.trim() === "Waiting on you"');
    const backMine = await cdp.evalJs(`!document.querySelector('#home-review-list .story-strip[data-key="ERP-26"]')`);
    assert.equal(backMine, true, "Dragging toggle back to By me must restore personal Waiting on you list");

    // Check AI Waiting badge in Triage Modal and Detail View
    await cdp.evalJs(`document.querySelector('#home-review-list .story-strip[data-key="ERP-12"] [data-triage-key="ERP-12"]').click()`);
    await cdp.waitFor('!document.getElementById("triage-modal").classList.contains("hidden")');
    const triageAiText = await cdp.evalJs(`document.getElementById("triage-ai-badge")?.textContent.trim()`);
    assert.equal(triageAiText, "AI Waiting");
    await cdp.evalJs(`document.getElementById("triage-open-btn").click()`);
    await cdp.waitFor('!document.getElementById("detail-view").classList.contains("hidden") && Boolean(document.querySelector("#detail-content .detail-hero-card"))');
    const detailAi = await cdp.evalJs(`({
      topBadge: document.getElementById("detail-ai-badge")?.textContent.trim(),
      heroBadge: document.querySelector("#detail-content .detail-badges .ai-tag")?.textContent.trim(),
    })`);
    assert.equal(detailAi.topBadge, "AI Waiting");
    assert.equal(detailAi.heroBadge, "AI Waiting");
    await cdp.evalJs(`document.getElementById("back-btn").click()`);
    await cdp.waitFor('document.getElementById("detail-view").classList.contains("hidden")');

    // Tap Hero AI waiting pill -> switches to Stories filtered to ai-waiting
    await cdp.evalJs(`document.getElementById("hero-ai-waiting-pill").click()`);
    await cdp.waitFor('!document.getElementById("page-stories").classList.contains("hidden")');
    await delay(40);
    const aiFilterResult = await cdp.evalJs(`(() => {
      const chipActive = document.querySelector('#filter-chips .f-chip.active')?.dataset.filter;
      const cards = Array.from(document.querySelectorAll('#stories-list .story-strip'));
      return {
        chipActive,
        count: cards.length,
        allWaiting: cards.every((c) => c.querySelector('.msg-ai-tag')?.textContent.trim() === "AI Waiting"),
      };
    })()`);
    assert.equal(aiFilterResult.chipActive, "ai-waiting");
    assert.ok(aiFilterResult.count >= 2, "expected AI Waiting filtered items");
    assert.equal(aiFilterResult.allWaiting, true);

    // Tap AI Approved filter chip & reset back to Open
    await cdp.evalJs(`document.querySelector('#filter-chips .f-chip[data-filter="ai-approved"]').click()`);
    await delay(40);
    const approvedCheck = await cdp.evalJs(`(() => {
      const cards = Array.from(document.querySelectorAll('#stories-list .story-strip'));
      return cards.length >= 1 && cards.every((c) => c.querySelector('.msg-ai-tag')?.textContent.trim() === "AI Approved");
    })()`);
    assert.equal(approvedCheck, true);
    await cdp.evalJs(`document.querySelector('#filter-chips .f-chip[data-filter="open"]').click()`);
  });

  it("recovers cleanly from synchronous AbortSignal same-path re-fetch race on Stories search", async () => {
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="stories"]').click()`);
    await cdp.waitFor('document.querySelectorAll("#stories-list .story-strip").length >= 10');

    // Ensure clean "open" filter and empty search input before race
    await cdp.evalJs(`(() => {
      document.querySelector('#filter-chips .f-chip[data-filter="open"]').click();
      const input = document.getElementById("search-input");
      if (input.value) {
        input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
    })()`);
    await delay(360);

    mockMcp.setListStoriesDelay(250);
    try {
      await cdp.evalJs(`(() => {
        const input = document.getElementById("search-input");
        input.value = "ERP-1";
        input.dispatchEvent(new Event("input", { bubbles: true }));
      })()`);

      // Wait until debounced search enters renderStoriesFeed() and shows skeletons while in-flight
      await cdp.waitFor('document.querySelectorAll("#stories-list .skeleton-strip").length > 0');

      // Synchronously re-trigger renderStoriesFeed() for the exact same query/path while in-flight
      await cdp.evalJs(`document.querySelector('.nav-item[data-tab="stories"]').click()`);

      await cdp.waitFor(
        'document.querySelectorAll("#stories-list .skeleton-strip").length === 0 && document.querySelectorAll("#stories-list .story-strip").length > 0'
      );

      const result = await cdp.evalJs(`(() => {
        const skeletons = document.querySelectorAll("#stories-list .skeleton-strip").length;
        const keys = Array.from(document.querySelectorAll("#stories-list .story-strip")).map(
          (el) => el.dataset.key
        );
        return { skeletons, keys };
      })()`);

      assert.equal(result.skeletons, 0, "Stories list must not remain stuck on skeleton placeholders");
      assert.ok(result.keys.length > 0, "Stories list must render matching cards after same-path abort race");
      assert.ok(
        result.keys.every((k) => k.includes("ERP-1")),
        `expected only ERP-1* matches, got ${JSON.stringify(result.keys)}`
      );
    } finally {
      mockMcp.setListStoriesDelay(0);
    }
  });

  it("renders animated Dashboard analytics from selected project data with zero extra boot calls and no overflow", async () => {
    apiRequests.length = 0;

    // Switch to Dash tab
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="dashboard"]').click()`);
    await cdp.waitFor('!document.getElementById("page-dashboard").classList.contains("hidden") && Boolean(document.querySelector("#dashboard-content .dash-hero-card"))');
    await delay(560); // allow count-up & SVG ring animation to settle

    const dashStoryCalls = apiRequests.filter((r) => r.path.startsWith("/api/stories"));
    assert.equal(dashStoryCalls.length, 0, "Switching to Dashboard must reuse complete local snapshot with 0 /api/stories calls");

    const dashCheck = await cdp.evalJs(`(() => {
      const navLabels = Array.from(document.querySelectorAll('#bottom-nav .nav-item span')).map((s) => s.textContent.trim());
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const projName = document.querySelector('#dashboard-content .dash-proj-name')?.textContent.trim();
      const compPct = Number(document.getElementById('dash-comp-num')?.textContent.trim());
      const kpiScore = Number(document.getElementById('dash-kpi-num')?.textContent.trim());
      const ringEl = document.querySelector('#dashboard-content .dash-ring-fg');
      const reporterNames = Array.from(document.querySelectorAll('#dashboard-content .dash-rep-name')).map((el) => el.textContent.trim());
      const reporterRatings = Array.from(document.querySelectorAll('#dashboard-content .dash-rating-badge')).map((el) => el.textContent.trim());
      const staleItems = Array.from(document.querySelectorAll('#dashboard-content .dash-stale-item')).map((el) => ({
        key: el.dataset.openKey,
        age: el.querySelector('.dash-stale-age')?.textContent.trim(),
      }));
      const kpiNums = Array.from(document.querySelectorAll('#dashboard-content .dash-kpi-num')).map((el) => Number(el.textContent.trim()));
      return {
        navLabels,
        overflow,
        projName,
        compPct,
        kpiScore,
        ringCurOffset: ringEl?.style.strokeDashoffset,
        ringTargetOffset: ringEl?.dataset.targetOffset,
        reporterNames,
        reporterRatings,
        staleItems,
        kpiNums,
      };
    })()`);

    assert.deepEqual(dashCheck.navLabels, ["Focus", "Dash", "Board", "Stories", "Me"]);
    assert.ok(dashCheck.overflow <= 0, `Dashboard must have zero horizontal overflow at 390px, got ${dashCheck.overflow}`);
    assert.equal(dashCheck.projName, "All Projects");
    assert.ok(dashCheck.compPct > 0 && dashCheck.compPct <= 100, `expected positive completion %, got ${dashCheck.compPct}`);
    assert.ok(dashCheck.kpiScore > 0 && dashCheck.kpiScore <= 100, `expected positive Success KPI, got ${dashCheck.kpiScore}`);
    assert.equal(dashCheck.ringCurOffset, dashCheck.ringTargetOffset, "Animated ring must transition to target stroke-dashoffset");
    assert.ok(dashCheck.reporterNames.some((n) => n.includes("Viral Parmar")));
    assert.ok(dashCheck.reporterNames.some((n) => n.includes("Tanvi Patel")));
    assert.ok(dashCheck.reporterRatings.every((r) => /^★ \d\.\d$/.test(r)));
    assert.ok(dashCheck.staleItems.length >= 1, "expected overdue stale risk items list");
    assert.ok(dashCheck.kpiNums[0] >= 1, "expected non-zero Done count in KPI grid");

    // Expand first reporter card -> reveals detail stats & clickable keys
    await cdp.evalJs(`document.querySelector('#dashboard-content .dash-rep-btn').click()`);
    const expandedOk = await cdp.evalJs(`(() => {
      const card = document.querySelector('#dashboard-content .dash-rep-card');
      return {
        isOpen: card?.classList.contains('is-open'),
        cells: card?.querySelectorAll('.dash-rep-cell').length || 0,
      };
    })()`);
    assert.equal(expandedOk.isOpen, true);
    assert.equal(expandedOk.cells, 4);

    // Tap first stale item -> opens Detail view cleanly, then close
    const firstStaleKey = dashCheck.staleItems[0].key;
    await cdp.evalJs(`document.querySelector('#dashboard-content .dash-stale-item').click()`);
    await cdp.waitFor(`!document.getElementById("detail-view").classList.contains("hidden") && document.getElementById("detail-key").textContent.trim() === ${JSON.stringify(firstStaleKey)}`);
    await cdp.evalJs(`document.getElementById("back-btn").click()`);
    await cdp.waitFor('document.getElementById("detail-view").classList.contains("hidden")');

    // Switch project filter to Pharma ERP (47, empty mock list) -> Dashboard updates to 0 stories empty state
    await cdp.evalJs(`document.getElementById("project-picker-btn").click()`);
    await cdp.waitFor('!document.getElementById("picker-modal").classList.contains("hidden")');
    await cdp.evalJs(`document.querySelector('#picker-list .picker-opt[data-val="47"]').click()`);
    await cdp.waitFor('document.querySelector("#dashboard-content .dash-scope-chip")?.textContent.trim() === "0 stories"');

    // Switch back to All Projects and verify KPI jump -> Stories filtered to Overdue
    await cdp.evalJs(`document.getElementById("project-picker-btn").click()`);
    await cdp.waitFor('!document.getElementById("picker-modal").classList.contains("hidden")');
    await cdp.evalJs(`document.querySelector('#picker-list .picker-opt[data-val="all"]').click()`);
    await cdp.waitFor('Boolean(document.querySelector("#dashboard-content .dash-kpi[data-dash-jump=\'overdue\']"))');
    await delay(500);
    await cdp.evalJs(`document.querySelector("#dashboard-content .dash-kpi[data-dash-jump='overdue']").click()`);
    await cdp.waitFor('!document.getElementById("page-stories").classList.contains("hidden") && document.querySelector("#filter-chips .f-chip.active")?.dataset.filter === "overdue"');

    // Return Focus to clean state
    await cdp.evalJs(`document.querySelector('#filter-chips .f-chip[data-filter="open"]').click()`);
    await cdp.evalJs(`document.querySelector('.nav-item[data-tab="home"]').click()`);
  });
});
