import "../shared/constants.js";
import "../shared/utils.js";

const { STORAGE_KEYS, DEFAULT_ENDPOINT, REQUEST_TIMEOUT_MS } = globalThis.CodexBridge.CONSTANTS;
const { normalizeEndpoint } = globalThis.CodexBridge.UTILS;

export async function getApiConfig() {
  const res = await chrome.storage.local.get([STORAGE_KEYS.ENDPOINT, STORAGE_KEYS.TOKEN]);
  return {
    endpoint: normalizeEndpoint(res[STORAGE_KEYS.ENDPOINT] || DEFAULT_ENDPOINT),
    token: typeof res[STORAGE_KEYS.TOKEN] === "string" ? res[STORAGE_KEYS.TOKEN] : "",
  };
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err && err.name === "AbortError") {
      throw new Error("Kết nối tới CODEX REGIA bị quá thời gian (timeout). Hãy thử lại.");
    }
    throw new Error("Không thể kết nối tới CODEX REGIA. Hãy đảm bảo server đang chạy ở http://127.0.0.1:5000.");
  } finally {
    clearTimeout(timer);
  }
}

export async function checkHealth(customEndpoint = null) {
  const cfg = await getApiConfig();
  const endpoint = customEndpoint ? normalizeEndpoint(customEndpoint) : cfg.endpoint;
  const res = await fetchWithTimeout(`${endpoint}/api/v1/health`, { method: "GET" });
  if (!res.ok) {
    throw new Error(`CODEX REGIA trả về lỗi (${res.status}).`);
  }
  const data = await res.json();
  return { ok: true, endpoint, hasToken: Boolean(cfg.token), data };
}

export async function exchangePairingCode(code, customEndpoint = null, label = "Browser Extension") {
  const cfg = await getApiConfig();
  const endpoint = customEndpoint ? normalizeEndpoint(customEndpoint) : cfg.endpoint;
  const res = await fetchWithTimeout(`${endpoint}/api/v1/pairing/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: String(code || "").trim(), label }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Mã ghép nối không hợp lệ hoặc đã hết hạn.");
  }
  await chrome.storage.local.set({
    [STORAGE_KEYS.ENDPOINT]: endpoint,
    [STORAGE_KEYS.TOKEN]: data.token,
  });
  return { endpoint, tokenId: data.token_id, label: data.label };
}

export async function disconnectBridge() {
  await chrome.storage.local.remove(STORAGE_KEYS.TOKEN);
}

/** How far a review got: pending, opened, completed or missing. Null when Codex cannot tell right now. */
export async function getImportStatus(importId) {
  const { endpoint, token } = await getApiConfig();
  if (!token) return null;
  try {
    const res = await fetchWithTimeout(`${endpoint}/api/v1/imports/${encodeURIComponent(importId)}/status`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.status === "string" ? data.status : null;
  } catch {
    return null;
  }
}

export async function createImportSession(payload, idempotencyKey) {
  const { endpoint, token } = await getApiConfig();
  if (!token) {
    const err = new Error("Extension chưa được ghép nối với CODEX REGIA. Hãy mở Options để nhập mã ghép nối.");
    err.needsPairing = true;
    throw err;
  }

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  if (idempotencyKey) {
    headers["X-Idempotency-Key"] = idempotencyKey;
  }

  const res = await fetchWithTimeout(`${endpoint}/api/v1/imports`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    const err = new Error(data.error || "Token ghép nối không hợp lệ hoặc đã bị thu hồi. Hãy ghép nối lại.");
    err.needsPairing = true;
    throw err;
  }
  if (!res.ok) {
    throw new Error(data.error || `Không thể tạo phiên import (${res.status}).`);
  }
  return { ...data, endpoint };
}
