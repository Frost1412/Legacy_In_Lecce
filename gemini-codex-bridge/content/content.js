(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});
  const { ADAPTER, EXTRACTOR, OBSERVER, MESSAGES, UTILS } = ns;

  let collectionIds = new Set();
  let toastTimer = null;

  function showToast(message, options = {}) {
    let toast = document.querySelector(".codex-bridge-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "codex-bridge-toast";
      document.body.appendChild(toast);
    }
    toast.innerHTML = "";
    const textSpan = document.createElement("span");
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    if (options.needsPairing) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "codex-bridge-toast-btn";
      btn.textContent = "Mở Options";
      btn.addEventListener("click", () => {
        chrome.runtime.sendMessage({ type: MESSAGES.OPEN_OPTIONS });
      });
      toast.appendChild(btn);
    }

    toast.classList.toggle("is-error", Boolean(options.error));
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, options.duration || 4200);
  }

  function updateButtonStates(container, index) {
    const bar = container.querySelector(".codex-bridge-actions");
    if (!bar) return;
    const streaming = ADAPTER.isStreaming(container);
    const quickBtn = bar.querySelector(".codex-btn-quick");
    const addBtn = bar.querySelector(".codex-btn-collect");
    const responseId = ADAPTER.getStableResponseId(container, index);
    const inCollection = collectionIds.has(responseId);

    if (quickBtn) {
      quickBtn.disabled = streaming;
      quickBtn.title = streaming
        ? "Đang chờ Gemini trả lời xong..."
        : "Nhập nhanh phản hồi này vào bài học mới trên CODEX REGIA";
    }
    if (addBtn) {
      addBtn.disabled = streaming;
      addBtn.classList.toggle("is-added", inCollection);
      addBtn.textContent = inCollection ? "✓ Đã thêm" : "+ Bộ sưu tập";
      addBtn.title = streaming
        ? "Đang chờ Gemini trả lời xong..."
        : inCollection
          ? "Bấm để bỏ khỏi Bộ sưu tập"
          : "Thêm phản hồi này vào Bộ sưu tập";
    }
  }

  function injectControls(container, index) {
    if (container.querySelector(".codex-bridge-actions")) {
      updateButtonStates(container, index);
      return;
    }

    const bar = document.createElement("div");
    bar.className = "codex-bridge-actions";

    const quickBtn = document.createElement("button");
    quickBtn.type = "button";
    quickBtn.className = "codex-bridge-btn codex-btn-quick";

    const iconImg = document.createElement("img");
    iconImg.src = chrome.runtime.getURL("icons/icon48.png");
    iconImg.alt = "";
    iconImg.className = "codex-bridge-icon";

    const quickLabel = document.createElement("span");
    quickLabel.textContent = "Import vào CODEX";
    quickBtn.append(iconImg, quickLabel);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "codex-bridge-btn codex-btn-collect";
    addBtn.textContent = "+ Bộ sưu tập";

    quickBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (ADAPTER.isStreaming(container)) {
        showToast("Gemini đang tạo câu trả lời, vui lòng đợi xong rồi import.", { error: true });
        return;
      }
      quickBtn.disabled = true;
      quickLabel.textContent = "Đang gửi...";
      try {
        const item = EXTRACTOR.extractResponse(container, index);
        const res = await chrome.runtime.sendMessage({
          type: MESSAGES.QUICK_IMPORT,
          item,
          idempotencyKey: UTILS.createIdempotencyKey("quick"),
        });
        if (!res || !res.ok) {
          showToast(res?.error || "Import thất bại.", {
            error: true,
            needsPairing: Boolean(res?.needsPairing),
          });
        } else {
          showToast("Đã gửi sang CODEX REGIA! Hãy chọn môn học và lưu bài.");
        }
      } catch (err) {
        showToast(err?.message || "Không thể trích xuất phản hồi.", { error: true });
      } finally {
        quickLabel.textContent = "Import vào CODEX";
        updateButtonStates(container, index);
      }
    });

    addBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (ADAPTER.isStreaming(container)) {
        showToast("Gemini đang tạo câu trả lời, vui lòng đợi xong.", { error: true });
        return;
      }
      const responseId = ADAPTER.getStableResponseId(container, index);
      try {
        if (collectionIds.has(responseId)) {
          const res = await chrome.runtime.sendMessage({
            type: MESSAGES.COLLECTION_REMOVE,
            responseId,
          });
          if (res && res.ok) {
            collectionIds = new Set((res.items || []).map((i) => i.response_id));
            showToast("Đã bỏ phản hồi khỏi Bộ sưu tập.");
          }
        } else {
          const item = EXTRACTOR.extractResponse(container, index);
          const res = await chrome.runtime.sendMessage({
            type: MESSAGES.COLLECTION_ADD,
            item,
          });
          if (!res || !res.ok) {
            showToast(res?.error || "Không thể thêm vào Bộ sưu tập.", { error: true });
          } else {
            collectionIds = new Set((res.items || []).map((i) => i.response_id));
            showToast(`Đã thêm vào Bộ sưu tập (${collectionIds.size} phản hồi).`);
          }
        }
      } catch (err) {
        showToast(err?.message || "Lỗi thao tác Bộ sưu tập.", { error: true });
      } finally {
        updateButtonStates(container, index);
      }
    });

    bar.append(quickBtn, addBtn);
    const target = ADAPTER.getToolbarTarget(container);
    if (target && target !== container) {
      target.appendChild(bar);
    } else {
      container.appendChild(bar);
    }
    updateButtonStates(container, index);
  }

  function scanResponses() {
    const containers = ADAPTER.findResponseContainers(document);
    containers.forEach((container, idx) => injectControls(container, idx));
  }

  async function syncCollectionState() {
    try {
      const res = await chrome.runtime.sendMessage({ type: MESSAGES.COLLECTION_GET });
      if (res && res.ok && Array.isArray(res.items)) {
        collectionIds = new Set(res.items.map((i) => i.response_id));
        scanResponses();
      }
    } catch {
      // Ignore if service worker is waking up
    }
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === MESSAGES.COLLECTION_UPDATED && msg.payload) {
      collectionIds = new Set((msg.payload.items || []).map((i) => i.response_id));
      scanResponses();
    }
  });

  syncCollectionState();
  scanResponses();
  OBSERVER.createObserver(scanResponses);
  setInterval(scanResponses, 1500);
})(typeof globalThis !== "undefined" ? globalThis : self);
