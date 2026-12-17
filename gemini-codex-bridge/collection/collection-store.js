import "../shared/constants.js";

const { STORAGE_KEYS } = globalThis.CodexBridge.CONSTANTS;

export async function getCollectionState() {
  const res = await chrome.storage.local.get([
    STORAGE_KEYS.COLLECTION,
    STORAGE_KEYS.COLLECTION_TITLE,
  ]);
  const items = Array.isArray(res[STORAGE_KEYS.COLLECTION]) ? res[STORAGE_KEYS.COLLECTION] : [];
  const title = typeof res[STORAGE_KEYS.COLLECTION_TITLE] === "string"
    ? res[STORAGE_KEYS.COLLECTION_TITLE]
    : "";
  return { items, title };
}

export async function saveCollectionState(items, title = "") {
  await chrome.storage.local.set({
    [STORAGE_KEYS.COLLECTION]: Array.isArray(items) ? items : [],
    [STORAGE_KEYS.COLLECTION_TITLE]: typeof title === "string" ? title : "",
  });
}

export async function clearCollectionState() {
  await chrome.storage.local.set({
    [STORAGE_KEYS.COLLECTION]: [],
    [STORAGE_KEYS.COLLECTION_TITLE]: "",
  });
}
