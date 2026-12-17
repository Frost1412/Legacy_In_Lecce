import "../shared/constants.js";
import { getCollectionState, saveCollectionState, clearCollectionState } from "./collection-store.js";

const { MAX_COLLECTION_ITEMS } = globalThis.CodexBridge.CONSTANTS;

export async function addToCollection(item) {
  const { items, title } = await getCollectionState();
  if (items.some((existing) => existing.response_id === item.response_id)) {
    return { added: false, duplicate: true, items, title };
  }
  if (items.length >= MAX_COLLECTION_ITEMS) {
    throw new Error(`Bộ sưu tập đã đạt tối đa ${MAX_COLLECTION_ITEMS} phản hồi.`);
  }
  const next = [...items, { ...item, position: items.length + 1 }];
  const nextTitle = title || item.title || "Bài học tổng hợp từ Gemini";
  await saveCollectionState(next, nextTitle);
  return { added: true, duplicate: false, items: next, title: nextTitle };
}

export async function removeFromCollection(responseId) {
  const { items, title } = await getCollectionState();
  const next = items
    .filter((item) => item.response_id !== responseId)
    .map((item, idx) => ({ ...item, position: idx + 1 }));
  await saveCollectionState(next, next.length ? title : "");
  return { items: next, title: next.length ? title : "" };
}

export async function reorderCollection(fromIndex, toIndex) {
  const { items, title } = await getCollectionState();
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length ||
    fromIndex === toIndex
  ) {
    return { items, title };
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  const reindexed = next.map((item, idx) => ({ ...item, position: idx + 1 }));
  await saveCollectionState(reindexed, title);
  return { items: reindexed, title };
}

export async function clearCollection() {
  await clearCollectionState();
  return { items: [], title: "" };
}

export { getCollectionState };
