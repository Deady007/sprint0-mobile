import fs from "node:fs";
import path from "node:path";

const DEFAULT_DATA_DIR = path.resolve(import.meta.dirname, "..", ".data");

export function getStoreDir(dataDir) {
  return dataDir || process.env.SPRINT0_DATA_DIR || DEFAULT_DATA_DIR;
}

function getStoreFile(dataDir) {
  return path.join(getStoreDir(dataDir), "store.json");
}

function ensureDir(dataDir) {
  const dir = getStoreDir(dataDir);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  }
}

export function readStore(dataDir) {
  ensureDir(dataDir);
  const storeFile = getStoreFile(dataDir);
  if (!fs.existsSync(storeFile)) {
    return { clients: {}, sessions: {} };
  }
  try {
    const raw = fs.readFileSync(storeFile, "utf8");
    const parsed = JSON.parse(raw);
    return {
      clients: parsed.clients || {},
      sessions: parsed.sessions || {},
    };
  } catch {
    return { clients: {}, sessions: {} };
  }
}

export function writeStore(data, dataDir) {
  ensureDir(dataDir);
  const storeFile = getStoreFile(dataDir);
  const tmp = `${storeFile}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, storeFile);
}

export function updateStore(updater, dataDir) {
  const current = readStore(dataDir);
  const next = updater(current) || current;
  writeStore(next, dataDir);
  return next;
}
