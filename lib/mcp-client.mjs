import { getValidAccessToken } from "./sprint0-oauth.mjs";

const DEFAULT_MCP_URL = "https://app.sprint0.dev/mcp";
const MAX_CACHE_ENTRIES = 250;

const READ_ONLY_TTLS = {
  whoami: 120_000,
  list_projects: 300_000,
  list_stories: 20_000,
  get_story: 20_000,
};

const READ_ONLY_TOOLS = new Set(Object.keys(READ_ONLY_TTLS));
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);
const RETRY_BACKOFF_MS = [350, 900];

const mcpSessionIds = new Map();
const initLocks = new Map();
const readCache = new Map();
const inFlightReads = new Map();
const mutationEpochs = new Map();

const pendingQueue = [];
let activeCount = 0;
let lastDispatchAt = 0;
let pumpTimer = null;
let rpcId = 1;

export function getMcpUrl(options = {}) {
  return options?.mcpUrl || process.env.SPRINT0_MCP_URL || DEFAULT_MCP_URL;
}

function getConcurrencyLimit() {
  const n = Number(process.env.SPRINT0_MCP_CONCURRENCY);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 2;
}

function getSpacingMs() {
  const raw = process.env.SPRINT0_MCP_SPACING_MS;
  if (raw === undefined || raw === "") return 80;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : 80;
}

function getCacheTtl(toolName) {
  if (!READ_ONLY_TOOLS.has(toolName)) return 0;
  const raw = process.env.SPRINT0_CACHE_TTL_MS;
  if (raw !== undefined && raw !== "") {
    const override = Number(raw);
    if (Number.isFinite(override) && override >= 0) {
      return override;
    }
  }
  return READ_ONLY_TTLS[toolName] || 0;
}

function sleep(ms) {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sanitizeValue(value) {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item));
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      const v = value[key];
      if (v !== undefined) {
        out[key] = sanitizeValue(v);
      }
    }
    return out;
  }
  return value;
}

function canonicalizeArgs(args) {
  return JSON.stringify(sanitizeValue(args || {}));
}

function getMutationEpoch(appSessionId) {
  return mutationEpochs.get(appSessionId) || 0;
}

function bumpMutationEpoch(appSessionId) {
  const next = getMutationEpoch(appSessionId) + 1;
  mutationEpochs.set(appSessionId, next);
  return next;
}

function invalidateSessionReadCache(appSessionId, storyNumber) {
  const listPrefix = `${appSessionId}:list_stories:`;
  const getPrefix = `${appSessionId}:get_story:`;
  for (const [key, entry] of readCache.entries()) {
    if (key.startsWith(listPrefix)) {
      readCache.delete(key);
    } else if (
      storyNumber != null &&
      key.startsWith(getPrefix) &&
      entry.storyNumber === storyNumber
    ) {
      readCache.delete(key);
    }
  }
}

function setReadCache(key, entry) {
  if (readCache.has(key)) {
    readCache.delete(key);
  }
  while (readCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = readCache.keys().next().value;
    if (oldestKey === undefined) break;
    readCache.delete(oldestKey);
  }
  readCache.set(key, entry);
}

export function clearMcpSessionCache(appSessionId) {
  if (!appSessionId) return;
  const colonPrefix = `${appSessionId}:`;
  for (const key of readCache.keys()) {
    if (key.startsWith(colonPrefix)) readCache.delete(key);
  }
  for (const key of inFlightReads.keys()) {
    if (key.startsWith(colonPrefix)) inFlightReads.delete(key);
  }
  const sessionPrefix = `${appSessionId}::`;
  for (const key of mcpSessionIds.keys()) {
    if (key === appSessionId || key.startsWith(sessionPrefix)) {
      mcpSessionIds.delete(key);
    }
  }
  for (const key of initLocks.keys()) {
    if (key === appSessionId || key.startsWith(sessionPrefix)) {
      initLocks.delete(key);
    }
  }
  mutationEpochs.delete(appSessionId);
}

function pumpQueue() {
  if (pumpTimer) {
    clearTimeout(pumpTimer);
    pumpTimer = null;
  }

  const maxConcurrency = getConcurrencyLimit();
  const spacingMs = getSpacingMs();

  while (pendingQueue.length > 0 && activeCount < maxConcurrency) {
    const now = Date.now();
    const elapsed = now - lastDispatchAt;
    if (spacingMs > 0 && lastDispatchAt > 0 && elapsed < spacingMs) {
      const waitMs = spacingMs - elapsed;
      pumpTimer = setTimeout(() => {
        pumpTimer = null;
        pumpQueue();
      }, waitMs);
      return;
    }

    const item = pendingQueue.shift();
    activeCount++;
    lastDispatchAt = Date.now();

    Promise.resolve()
      .then(item.fn)
      .then(
        (val) => {
          activeCount--;
          pumpQueue();
          item.resolve(val);
        },
        (err) => {
          activeCount--;
          pumpQueue();
          item.reject(err);
        }
      );
  }
}

function enqueueMcpTask(fn) {
  return new Promise((resolve, reject) => {
    pendingQueue.push({ fn, resolve, reject });
    pumpQueue();
  });
}

function parseRetryAfterMs(headerVal) {
  if (!headerVal) return null;
  const trimmed = String(headerVal).trim();
  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    return Math.min(Math.max(0, Math.round(Number(trimmed) * 1000)), 30_000);
  }
  const ts = Date.parse(trimmed);
  if (!Number.isNaN(ts)) {
    return Math.min(Math.max(0, ts - Date.now()), 30_000);
  }
  return null;
}

function getRetryDelayMs(err, attemptIndex) {
  if (Number.isFinite(err?.retryAfterMs) && err.retryAfterMs >= 0) {
    return Math.min(err.retryAfterMs, 30_000);
  }
  const base = RETRY_BACKOFF_MS[attemptIndex] ?? 900;
  const jitter = Math.floor(Math.random() * 60);
  return base + jitter;
}

function parseSseJson(text, targetId) {
  const events = text.split(/\r?\n\r?\n/);
  const messages = [];
  for (const ev of events) {
    const dataLines = ev
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart());
    if (!dataLines.length) continue;
    const raw = dataLines.join("\n").trim();
    if (!raw || raw === "[DONE]") continue;
    try {
      messages.push(JSON.parse(raw));
    } catch {
      // ignore non-json comments/pings
    }
  }
  if (targetId != null) {
    const exact = messages.find((m) => m.id === targetId);
    if (exact) return exact;
  }
  return messages[messages.length - 1] || null;
}

async function sendRpc(accessToken, mcpSessionId, payload, mcpUrl) {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };
  if (mcpSessionId) {
    headers["Mcp-Session-Id"] = mcpSessionId;
  }

  const res = await fetch(mcpUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  const returnedSessionId = res.headers.get("mcp-session-id") || mcpSessionId;
  const contentType = res.headers.get("content-type") || "";

  if (!res.ok) {
    const bodyText = await res.text().catch(() => "");
    const err = new Error(`Sprint 0 MCP HTTP ${res.status}: ${bodyText || res.statusText}`);
    err.status = res.status;
    const retryAfterMs = parseRetryAfterMs(res.headers.get("retry-after"));
    if (retryAfterMs !== null) {
      err.retryAfterMs = retryAfterMs;
    }
    throw err;
  }

  if (payload.id == null) {
    return { result: null, mcpSessionId: returnedSessionId };
  }

  let msg;
  if (contentType.includes("text/event-stream")) {
    const text = await res.text();
    msg = parseSseJson(text, payload.id);
  } else {
    msg = await res.json();
  }

  if (!msg) {
    throw new Error("Empty response from Sprint 0 MCP");
  }
  if (msg.error) {
    throw new Error(msg.error.message || JSON.stringify(msg.error));
  }
  return { result: msg.result, mcpSessionId: returnedSessionId };
}

async function ensureMcpSession(
  appSessionId,
  accessToken,
  forceNew = false,
  mcpUrl = getMcpUrl(),
  failedSessionId = null
) {
  const sessionKey = `${appSessionId}::${mcpUrl}`;

  if (forceNew) {
    const existing = mcpSessionIds.get(sessionKey);
    if (existing !== undefined && (!failedSessionId || existing === failedSessionId)) {
      mcpSessionIds.delete(sessionKey);
    }
  }

  if (!forceNew && mcpSessionIds.has(sessionKey)) {
    return mcpSessionIds.get(sessionKey);
  }
  if (forceNew && failedSessionId && mcpSessionIds.has(sessionKey)) {
    return mcpSessionIds.get(sessionKey);
  }
  if (initLocks.has(sessionKey)) {
    return initLocks.get(sessionKey);
  }

  const p = (async () => {
    const initPayload = {
      jsonrpc: "2.0",
      id: rpcId++,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "sprint0-mobile-pwa", version: "1.0.0" },
      },
    };

    const { mcpSessionId } = await sendRpc(accessToken, null, initPayload, mcpUrl);
    mcpSessionIds.set(sessionKey, mcpSessionId ?? null);

    await sendRpc(
      accessToken,
      mcpSessionId,
      {
        jsonrpc: "2.0",
        method: "notifications/initialized",
      },
      mcpUrl
    ).catch(() => {});

    return mcpSessionId ?? null;
  })();

  initLocks.set(sessionKey, p);
  try {
    return await p;
  } finally {
    if (initLocks.get(sessionKey) === p) {
      initLocks.delete(sessionKey);
    }
  }
}

function unwrapToolResult(result) {
  const text = result?.content?.find((c) => c.type === "text")?.text;
  if (result?.isError) {
    throw new Error(text || "Sprint 0 tool error");
  }
  if (!text) return result;
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

async function executeQueuedToolCall(appSessionId, initialToken, toolName, cleanArgs, mcpUrl) {
  return enqueueMcpTask(async () => {
    let token = initialToken;
    let mcpSid = null;
    let hasSession = false;
    let authRetried = false;
    let sessionRetried = false;
    let transientAttempt = 0;
    const isReadOnly = READ_ONLY_TOOLS.has(toolName);

    while (true) {
      try {
        if (!hasSession) {
          mcpSid = await ensureMcpSession(appSessionId, token, false, mcpUrl);
          hasSession = true;
        }
        const { result } = await sendRpc(
          token,
          mcpSid,
          {
            jsonrpc: "2.0",
            id: rpcId++,
            method: "tools/call",
            params: { name: toolName, arguments: cleanArgs },
          },
          mcpUrl
        );
        return unwrapToolResult(result);
      } catch (err) {
        if (err.status === 401 && !authRetried) {
          authRetried = true;
          try {
            token = await getValidAccessToken(appSessionId, true);
            mcpSid = await ensureMcpSession(appSessionId, token, true, mcpUrl, mcpSid);
          } catch (refreshErr) {
            if (refreshErr?.status === 401) {
              clearMcpSessionCache(appSessionId);
            }
            throw refreshErr;
          }
          hasSession = true;
          continue;
        }

        if (err.status === 401) {
          clearMcpSessionCache(appSessionId);
          throw err;
        }

        if ((err.status === 400 || err.status === 404) && !sessionRetried) {
          sessionRetried = true;
          try {
            mcpSid = await ensureMcpSession(appSessionId, token, true, mcpUrl, mcpSid);
          } catch (reinitErr) {
            if (reinitErr?.status === 401) {
              clearMcpSessionCache(appSessionId);
            }
            throw reinitErr;
          }
          hasSession = true;
          continue;
        }

        if (isReadOnly && RETRYABLE_STATUSES.has(err.status) && transientAttempt < 2) {
          const delayMs = getRetryDelayMs(err, transientAttempt);
          transientAttempt++;
          await sleep(delayMs);
          continue;
        }

        throw err;
      }
    }
  });
}

export async function callSprint0Tool(appSessionId, toolName, args = {}, options = {}) {
  const { fresh = false, mcpUrl } = options || {};
  const resolvedMcpUrl = getMcpUrl({ mcpUrl });

  let token;
  try {
    token = await getValidAccessToken(appSessionId, false);
  } catch (err) {
    if (err.status === 401) {
      clearMcpSessionCache(appSessionId);
    }
    throw err;
  }

  const cleanArgs = sanitizeValue(args || {});
  const isReadOnly = READ_ONLY_TOOLS.has(toolName);

  if (!isReadOnly) {
    const storyNumber = cleanArgs?.number;
    bumpMutationEpoch(appSessionId);
    invalidateSessionReadCache(appSessionId, storyNumber);
    try {
      return await executeQueuedToolCall(appSessionId, token, toolName, cleanArgs, resolvedMcpUrl);
    } finally {
      bumpMutationEpoch(appSessionId);
      invalidateSessionReadCache(appSessionId, storyNumber);
    }
  }

  const canonical = canonicalizeArgs(cleanArgs);
  const cacheKey = `${appSessionId}:${toolName}:${canonical}`;
  const ttlMs = getCacheTtl(toolName);

  if (!fresh && ttlMs > 0 && readCache.has(cacheKey)) {
    const cached = readCache.get(cacheKey);
    if (Date.now() < cached.expiresAt) {
      return structuredClone(cached.data);
    }
    readCache.delete(cacheKey);
  }

  const inFlightKey = `${appSessionId}:${toolName}:${canonical}:fresh=${Boolean(fresh)}`;
  if (inFlightReads.has(inFlightKey)) {
    const sharedResult = await inFlightReads.get(inFlightKey);
    return structuredClone(sharedResult);
  }

  const epochAtStart = getMutationEpoch(appSessionId);
  const p = (async () => {
    try {
      const data = await executeQueuedToolCall(
        appSessionId,
        token,
        toolName,
        cleanArgs,
        resolvedMcpUrl
      );
      const currentTtl = getCacheTtl(toolName);
      if (currentTtl > 0 && getMutationEpoch(appSessionId) === epochAtStart) {
        setReadCache(cacheKey, {
          data: structuredClone(data),
          expiresAt: Date.now() + currentTtl,
          storyNumber: toolName === "get_story" ? cleanArgs?.number : undefined,
        });
      }
      return data;
    } finally {
      if (inFlightReads.get(inFlightKey) === p) {
        inFlightReads.delete(inFlightKey);
      }
    }
  })();

  inFlightReads.set(inFlightKey, p);
  const result = await p;
  return structuredClone(result);
}
