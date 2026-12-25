import "../shared/constants.js";
import "../shared/messages.js";
import "../shared/utils.js";
import "../shared/validators.js";
import { checkHealth, createImportSession, disconnectBridge, exchangePairingCode } from "./api-client.js";
import { openCodexImportTab } from "./tab-manager.js";
import {
  addToCollection,
  clearCollection,
  getCollectionState,
  removeFromCollection,
  reorderCollection,
} from "../collection/collection-manager.js";
import {
  clearPendingImport,
  getPendingImport,
  savePendingImport,
  syncPendingImport,
} from "../collection/pending-import.js";

const { MESSAGES, CONSTANTS, VALIDATORS, UTILS } = globalThis.CodexBridge;

async function updateActionBadge() {
  const { items } = await getCollectionState();
  const count = items.length;
  await chrome.action.setBadgeText({ text: count > 0 ? String(count) : "" });
  await chrome.action.setBadgeBackgroundColor({ color: "#9c3627" });
}

function broadcastCollectionUpdated(state) {
  chrome.runtime.sendMessage({
    type: MESSAGES.COLLECTION_UPDATED,
    payload: state,
  }).catch(() => {});
}

async function refreshPendingImport() {
  const { pending, collection } = await syncPendingImport();
  if (collection) {
    await updateActionBadge();
    broadcastCollectionUpdated(collection);
  }
  return pending;
}

/** Remember the session before opening its tab, so a tab that fails to open can be opened again. */
async function openReview(session, { mode, title, responseIds }) {
  await savePendingImport({
    import_id: session.import_id,
    import_url: session.import_url,
    endpoint: session.endpoint,
    status: "pending",
    mode,
    title,
    response_ids: responseIds,
    created_at: session.created_at,
  });
  try {
    await openCodexImportTab(session.import_url, session.endpoint);
  } catch {
    throw new Error("Đã gửi sang CODEX nhưng chưa mở được tab duyệt. Bấm “Mở lại” trong popup của tiện ích.");
  }
}

function buildApiPayload({ mode, title, items, conversation }) {
  return {
    schema_version: CONSTANTS.SCHEMA_VERSION,
    source: CONSTANTS.SOURCE_GEMINI,
    mode,
    title: title || "Bài học từ Gemini",
    responses: items.map((item, idx) => ({
      response_id: item.response_id || `r${String(idx + 1).padStart(3, "0")}`,
      position: idx + 1,
      html: item.content?.html || "",
      markdown: item.content?.markdown || "",
      text: item.content?.text || "",
    })),
    conversation: conversation || { url: "", title: "" },
  };
}

chrome.runtime.onInstalled.addListener(() => {
  updateActionBadge();
});

chrome.runtime.onStartup.addListener(() => {
  updateActionBadge();
});

// Saving the lesson changes the address of the Codex tab, which is the moment to check on the review.
chrome.tabs.onUpdated.addListener(async (_tabId, changeInfo) => {
  if (!changeInfo.url) return;
  const pending = await getPendingImport();
  if (pending && new URL(changeInfo.url).origin === new URL(pending.import_url).origin) await refreshPendingImport();
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || !message.type) return false;

  (async () => {
    switch (message.type) {
      case MESSAGES.HEALTH_CHECK: {
        const res = await checkHealth(message.endpoint || null);
        sendResponse({ ok: true, ...res });
        return;
      }

      case MESSAGES.PAIR_EXCHANGE: {
        const res = await exchangePairingCode(message.code, message.endpoint || null, message.label);
        sendResponse({ ok: true, ...res });
        return;
      }

      case MESSAGES.DISCONNECT: {
        await disconnectBridge();
        sendResponse({ ok: true });
        return;
      }

      case MESSAGES.OPEN_OPTIONS: {
        await chrome.runtime.openOptionsPage();
        sendResponse({ ok: true });
        return;
      }

      case MESSAGES.QUICK_IMPORT: {
        const item = message.item;
        const errMsg = VALIDATORS.validateNormalizedResponse(item);
        if (errMsg) throw new Error(errMsg);

        const apiPayload = buildApiPayload({
          mode: "single",
          title: item.title,
          items: [item],
          conversation: {
            url: item.metadata?.conversation_url || "",
            title: item.metadata?.conversation_title || "",
            prompt_text: item.metadata?.prompt_text || "",
          },
        });
        const idemKey = message.idempotencyKey || UTILS.createIdempotencyKey("quick");
        const session = await createImportSession(apiPayload, idemKey);
        await chrome.storage.local.set({
          [CONSTANTS.STORAGE_KEYS.LAST_IMPORT]: {
            import_id: session.import_id,
            mode: "single",
            created_at: session.created_at,
          },
        });
        await openReview(session, { mode: "single", title: apiPayload.title, responseIds: [] });
        sendResponse({ ok: true, session });
        return;
      }

      case MESSAGES.PENDING_GET: {
        sendResponse({ ok: true, pending: await refreshPendingImport() });
        return;
      }

      case MESSAGES.PENDING_REOPEN: {
        const pending = await refreshPendingImport();
        if (pending && pending.status !== "completed" && pending.status !== "missing") {
          await openCodexImportTab(pending.import_url, pending.endpoint);
        }
        sendResponse({ ok: true, pending });
        return;
      }

      case MESSAGES.PENDING_DISMISS: {
        await clearPendingImport();
        sendResponse({ ok: true, pending: null });
        return;
      }

      case MESSAGES.COLLECTION_GET: {
        const state = await getCollectionState();
        sendResponse({ ok: true, ...state });
        return;
      }

      case MESSAGES.COLLECTION_ADD: {
        const item = message.item;
        const errMsg = VALIDATORS.validateNormalizedResponse(item);
        if (errMsg) throw new Error(errMsg);
        const result = await addToCollection(item);
        await updateActionBadge();
        broadcastCollectionUpdated(result);
        sendResponse({ ok: true, ...result });
        return;
      }

      case MESSAGES.COLLECTION_REMOVE: {
        const result = await removeFromCollection(message.responseId);
        await updateActionBadge();
        broadcastCollectionUpdated(result);
        sendResponse({ ok: true, ...result });
        return;
      }

      case MESSAGES.COLLECTION_REORDER: {
        const result = await reorderCollection(message.fromIndex, message.toIndex);
        broadcastCollectionUpdated(result);
        sendResponse({ ok: true, ...result });
        return;
      }

      case MESSAGES.COLLECTION_CLEAR: {
        const result = await clearCollection();
        await updateActionBadge();
        broadcastCollectionUpdated(result);
        sendResponse({ ok: true, ...result });
        return;
      }

      case MESSAGES.COLLECTION_IMPORT: {
        const { items, title } = await getCollectionState();
        if (!items.length) {
          throw new Error("Bộ sưu tập đang trống.");
        }
        const firstMeta = items[0].metadata || {};
        const apiPayload = buildApiPayload({
          mode: "collection",
          title: message.title || title || "Bài học tổng hợp từ Gemini",
          items,
          conversation: {
            url: firstMeta.conversation_url || "",
            title: firstMeta.conversation_title || "",
            prompt_text: firstMeta.prompt_text || "",
          },
        });
        const idemKey = message.idempotencyKey || UTILS.createIdempotencyKey("coll");
        const session = await createImportSession(apiPayload, idemKey);
        await openReview(session, {
          mode: "collection",
          title: apiPayload.title,
          responseIds: items.map((item) => item.response_id),
        });
        sendResponse({ ok: true, session });
        return;
      }

      default:
        sendResponse({ ok: false, error: "Unknown message type" });
    }
  })().catch((err) => {
    sendResponse({
      ok: false,
      error: err?.message || "Đã xảy ra lỗi trong extension.",
      needsPairing: Boolean(err?.needsPairing),
    });
  });

  return true;
});
