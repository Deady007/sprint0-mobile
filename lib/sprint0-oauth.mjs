import crypto from "node:crypto";
import { readStore, writeStore } from "./store.mjs";

const ISSUER = "https://app.sprint0.dev";
const RESOURCE = "https://app.sprint0.dev/mcp";
const SCOPES = "sprint0:read sprint0:write";
const PKCE_TTL_MS = 10 * 60 * 1000;

let cachedMetadata = null;
const pendingAuth = new Map();
const refreshLocks = new Map();

function base64Url(buf) {
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

export async function getOAuthMetadata() {
  if (cachedMetadata) return cachedMetadata;
  const res = await fetch(`${ISSUER}/.well-known/oauth-authorization-server`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`OAuth discovery failed (${res.status})`);
  }
  cachedMetadata = await res.json();
  return cachedMetadata;
}

async function getOrRegisterClient(redirectUri) {
  const store = readStore();
  if (store.clients[redirectUri]?.client_id) {
    return store.clients[redirectUri];
  }

  const meta = await getOAuthMetadata();
  if (!meta.registration_endpoint) {
    throw new Error("Sprint 0 does not advertise dynamic client registration");
  }

  const res = await fetch(meta.registration_endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      client_name: "Sprint 0 Mobile PWA",
      redirect_uris: [redirectUri],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
      scope: SCOPES,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Client registration failed (${res.status}): ${errText}`);
  }

  const creds = await res.json();
  if (!creds.client_id) {
    throw new Error("Client registration did not return client_id");
  }

  const latest = readStore();
  latest.clients[redirectUri] = creds;
  writeStore(latest);
  return creds;
}

function purgeExpiredAuth() {
  const now = Date.now();
  for (const [k, v] of pendingAuth.entries()) {
    if (v.expiresAt <= now) pendingAuth.delete(k);
  }
}

export async function buildAuthorizationRedirect(origin) {
  purgeExpiredAuth();
  const redirectUri = `${origin}/auth/callback`;
  const [meta, client] = await Promise.all([
    getOAuthMetadata(),
    getOrRegisterClient(redirectUri),
  ]);

  const codeVerifier = base64Url(crypto.randomBytes(32));
  const codeChallenge = base64Url(
    crypto.createHash("sha256").update(codeVerifier).digest()
  );
  const state = crypto.randomBytes(24).toString("hex");

  pendingAuth.set(state, {
    codeVerifier,
    redirectUri,
    clientId: client.client_id,
    expiresAt: Date.now() + PKCE_TTL_MS,
  });

  const params = new URLSearchParams({
    response_type: "code",
    resource: RESOURCE,
    client_id: client.client_id,
    redirect_uri: redirectUri,
    scope: SCOPES,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });

  return `${meta.authorization_endpoint}?${params.toString()}`;
}

export async function completeOAuthCallback({ code, state }) {
  purgeExpiredAuth();
  const entry = pendingAuth.get(state);
  pendingAuth.delete(state);
  if (!entry) {
    throw new Error("Invalid or expired login state. Please try signing in again.");
  }

  const meta = await getOAuthMetadata();
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    resource: RESOURCE,
    code,
    client_id: entry.clientId,
    redirect_uri: entry.redirectUri,
    code_verifier: entry.codeVerifier,
  });

  const res = await fetch(meta.token_endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: body.toString(),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Token exchange failed (${res.status}): ${errText}`);
  }

  const tokens = await res.json();
  if (!tokens.access_token) {
    throw new Error("Missing access_token in OAuth token response");
  }

  const sessionId = crypto.randomBytes(32).toString("hex");
  const expiresIn = Number(tokens.expires_in) || 3600;

  const store = readStore();
  store.sessions[sessionId] = {
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token || null,
    expiresAt: Date.now() + expiresIn * 1000,
    clientId: entry.clientId,
    updatedAt: Date.now(),
  };
  writeStore(store);

  return sessionId;
}

export function getSession(sessionId) {
  if (!sessionId) return null;
  const store = readStore();
  return store.sessions[sessionId] || null;
}

export function clearSession(sessionId) {
  if (!sessionId) return;
  const store = readStore();
  if (store.sessions[sessionId]) {
    delete store.sessions[sessionId];
    writeStore(store);
  }
}

export async function getValidAccessToken(sessionId, forceRefresh = false) {
  const session = getSession(sessionId);
  if (!session) {
    const err = new Error("Not signed in");
    err.status = 401;
    throw err;
  }

  const needsRefresh =
    forceRefresh || Date.now() >= (session.expiresAt || 0) - 60_000;
  if (!needsRefresh) {
    return session.accessToken;
  }

  if (!session.refreshToken) {
    clearSession(sessionId);
    const err = new Error("Session expired. Please sign in again.");
    err.status = 401;
    throw err;
  }

  if (refreshLocks.has(sessionId)) {
    return refreshLocks.get(sessionId);
  }

  const p = (async () => {
    try {
      const meta = await getOAuthMetadata();
      const body = new URLSearchParams({
        grant_type: "refresh_token",
        resource: RESOURCE,
        refresh_token: session.refreshToken,
        client_id: session.clientId,
      });

      const res = await fetch(meta.token_endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: body.toString(),
      });

      if (!res.ok) {
        const text = await res.text();
        if (text.includes("invalid_grant") || res.status === 400 || res.status === 401) {
          clearSession(sessionId);
          const err = new Error("Session expired. Please sign in again.");
          err.status = 401;
          throw err;
        }
        throw new Error(`Token refresh failed (${res.status}): ${text}`);
      }

      const tokens = await res.json();
      const store = readStore();
      const expiresIn = Number(tokens.expires_in) || 3600;
      store.sessions[sessionId] = {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token || session.refreshToken,
        expiresAt: Date.now() + expiresIn * 1000,
        clientId: session.clientId,
        updatedAt: Date.now(),
      };
      writeStore(store);
      return tokens.access_token;
    } finally {
      refreshLocks.delete(sessionId);
    }
  })();

  refreshLocks.set(sessionId, p);
  return p;
}
