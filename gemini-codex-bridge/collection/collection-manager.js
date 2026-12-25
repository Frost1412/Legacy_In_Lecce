import "../shared/constants.js";
import { getCollectionState, saveCollectionState, clearCollectionState } from "./collection-store.js";

const { MAX_COLLECTION_ITEMS } = globalThis.CodexBridge.CONSTANTS;

// Changes run one after another, so an add and a clean-up at the same moment cannot undo each other.
let queue = Promise.resolve();
function inTurn(change) {
  const run = queue.then(change);
  queue = run.catch(() => {});
  return run;
}

export const addToCollection = (item) => inTurn(() => addItem(item));
export const removeFromCollection = (responseId) => inTurn(() => removeItems([responseId]));
/** Drop responses that became a lesson. What is left is a new lesson, so it takes its own title. */
export const removeSavedFromCollection = (responseIds) => inTurn(() => removeItems(responseIds, true));
export const reorderCollection = (fromIndex, toIndex) => inTurn(() => reorderItems(fromIndex, toIndex));

async function addItem(item) {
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

async function removeItems(responseIds, retitle = false) {
  const { items, title } = await getCollectionState();
  const next = items
    .filter((item) => !responseIds.includes(item.response_id))
    .map((item, idx) => ({ ...item, position: idx + 1 }));
  const nextTitle = next.length ? (retitle && next[0].title) || title : "";
  await saveCollectionState(next, nextTitle);
  return { items: next, title: nextTitle };
}

async function reorderItems(fromIndex, toIndex) {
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

export const clearCollection = () => inTurn(async () => {
  await clearCollectionState();
  return { items: [], title: "" };
});

export { getCollectionState };
