import "../shared/constants.js";
import { getImportStatus } from "../background/api-client.js";
import { removeSavedFromCollection } from "./collection-manager.js";

const { PENDING_IMPORT } = globalThis.CodexBridge.CONSTANTS.STORAGE_KEYS;

export async function getPendingImport() {
  const stored = await chrome.storage.local.get(PENDING_IMPORT);
  const pending = stored[PENDING_IMPORT];
  return pending && typeof pending.import_id === "string" ? pending : null;
}

export async function savePendingImport(pending) {
  await chrome.storage.local.set({ [PENDING_IMPORT]: pending });
}

export async function clearPendingImport() {
  await chrome.storage.local.remove(PENDING_IMPORT);
}

/**
 * Ask Codex how the review is going. Only a saved lesson removes responses from the collection, and only
 * the ones that were sent; anything added since stays. Returns { pending, collection }, where collection
 * is null when it did not change.
 */
export async function syncPendingImport() {
  const pending = await getPendingImport();
  if (!pending || pending.status === "completed" || pending.status === "missing") {
    return { pending, collection: null };
  }
  const status = await getImportStatus(pending.import_id);
  // A newer import may have replaced this one while the request was out.
  const latest = await getPendingImport();
  if (!status || !latest || latest.import_id !== pending.import_id || latest.status === "completed") {
    return { pending: latest, collection: null };
  }
  const collection = status === "completed" && pending.response_ids.length
    ? await removeSavedFromCollection(pending.response_ids)
    : null;
  const next = { ...latest, status };
  await savePendingImport(next);
  return { pending: next, collection };
}
