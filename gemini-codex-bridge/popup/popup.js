(function () {
  const { MESSAGES } = globalThis.CodexBridge;

  const statusDot = document.getElementById("status-dot");
  const statusText = document.getElementById("status-text");
  const countEl = document.getElementById("collection-count");
  const emptyEl = document.getElementById("collection-empty");
  const bodyEl = document.getElementById("collection-body");
  const listEl = document.getElementById("collection-list");
  const titleInput = document.getElementById("input-collection-title");
  const btnClear = document.getElementById("btn-clear-collection");
  const btnImport = document.getElementById("btn-import-collection");
  const btnOptions = document.getElementById("btn-open-options");
  const feedbackEl = document.getElementById("popup-feedback");
  const pendingEl = document.getElementById("pending-import");
  const pendingTitle = document.getElementById("pending-title");
  const pendingHint = document.getElementById("pending-hint");
  const btnReopen = document.getElementById("btn-reopen-import");
  const btnDismiss = document.getElementById("btn-dismiss-import");
  let pendingImport = null;

  function showFeedback(msg, isErr = false) {
    feedbackEl.textContent = msg;
    feedbackEl.classList.toggle("err", isErr);
    feedbackEl.classList.remove("hidden");
  }

  async function refreshStatus() {
    const res = await chrome.runtime.sendMessage({ type: MESSAGES.HEALTH_CHECK });
    if (res && res.ok) {
      if (res.hasToken) {
        statusDot.className = "status-dot ok";
        statusText.textContent = "Đã kết nối & sẵn sàng import";
      } else {
        statusDot.className = "status-dot";
        statusText.textContent = "Server chạy · Chưa ghép nối (mở ⚙)";
      }
    } else {
      statusDot.className = "status-dot err";
      statusText.textContent = "CODEX REGIA chưa chạy";
    }
  }

  function renderCollection(items, title) {
    countEl.textContent = String(items.length);
    const hasItems = items.length > 0;
    emptyEl.classList.toggle("hidden", hasItems);
    bodyEl.classList.toggle("hidden", !hasItems);
    btnClear.classList.toggle("hidden", !hasItems);
    if (hasItems && !titleInput.value && title) {
      titleInput.value = title;
    }

    listEl.innerHTML = "";
    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "collection-item";

      const pos = document.createElement("span");
      pos.className = "item-pos";
      pos.textContent = `${idx + 1}.`;

      const titleSpan = document.createElement("span");
      titleSpan.className = "item-title";
      titleSpan.textContent = item.title || `Phản hồi ${idx + 1}`;
      titleSpan.title = item.title || "";
      if (pendingImport && pendingImport.status !== "missing" && (pendingImport.response_ids || []).includes(item.response_id)) {
        const sent = document.createElement("small");
        sent.className = "item-sent";
        sent.textContent = "đã gửi";
        titleSpan.prepend(sent, " ");
      }

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "item-btn";
      upBtn.setAttribute("aria-label", `Đưa phản hồi ${idx + 1} lên`);
      upBtn.textContent = "↑";
      upBtn.disabled = idx === 0;
      upBtn.addEventListener("click", async () => {
        const res = await chrome.runtime.sendMessage({
          type: MESSAGES.COLLECTION_REORDER,
          fromIndex: idx,
          toIndex: idx - 1,
        });
        if (res && res.ok) renderCollection(res.items || [], res.title || "");
      });

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "item-btn";
      downBtn.setAttribute("aria-label", `Đưa phản hồi ${idx + 1} xuống`);
      downBtn.textContent = "↓";
      downBtn.disabled = idx === items.length - 1;
      downBtn.addEventListener("click", async () => {
        const res = await chrome.runtime.sendMessage({
          type: MESSAGES.COLLECTION_REORDER,
          fromIndex: idx,
          toIndex: idx + 1,
        });
        if (res && res.ok) renderCollection(res.items || [], res.title || "");
      });

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "item-btn remove";
      rmBtn.setAttribute("aria-label", `Bỏ phản hồi ${idx + 1} khỏi bộ sưu tập`);
      rmBtn.textContent = "×";
      rmBtn.addEventListener("click", async () => {
        const res = await chrome.runtime.sendMessage({
          type: MESSAGES.COLLECTION_REMOVE,
          responseId: item.response_id,
        });
        if (res && res.ok) renderCollection(res.items || [], res.title || "");
      });

      li.append(pos, titleSpan, upBtn, downBtn, rmBtn);
      listEl.appendChild(li);
    });
  }

  const PENDING_STEPS = ["sent", "opened", "completed"];
  const PENDING_HINTS = {
    pending: "Codex đã nhận nhưng chưa mở phần duyệt. Bộ sưu tập được giữ đến khi bạn lưu bài.",
    opened: "Chọn môn và bấm Lưu trong Codex. Bộ sưu tập được giữ đến khi bạn lưu bài.",
    completed: "Bài học đã được lưu trong Codex.",
    missing: "Phiên duyệt đã hết hạn hoặc bị hủy. Phản hồi trong bộ sưu tập vẫn còn, hãy gửi lại.",
  };

  function renderPending(pending) {
    pendingImport = pending;
    pendingEl.classList.toggle("hidden", !pending);
    if (!pending) return;
    const status = PENDING_HINTS[pending.status] ? pending.status : "pending";
    const reached = status === "missing" ? -1 : PENDING_STEPS.indexOf(status === "pending" ? "sent" : status);
    pendingEl.querySelectorAll("[data-step]").forEach((step, index) => {
      step.classList.toggle("done", index < reached);
      if (index === reached) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    pendingTitle.textContent = pending.title || "Bài học từ Gemini";
    pendingHint.textContent = status === "missing" && pending.mode === "single"
      ? "Phiên duyệt đã hết hạn hoặc bị hủy. Hãy import lại phản hồi từ trang Gemini."
      : PENDING_HINTS[status];
    btnReopen.classList.toggle("hidden", status === "completed" || status === "missing");
    // A finished import is shown once, then forgotten.
    if (status === "completed") chrome.runtime.sendMessage({ type: MESSAGES.PENDING_DISMISS });
  }

  async function loadPending() {
    const res = await chrome.runtime.sendMessage({ type: MESSAGES.PENDING_GET });
    if (res && res.ok) renderPending(res.pending);
  }

  async function loadCollection() {
    const res = await chrome.runtime.sendMessage({ type: MESSAGES.COLLECTION_GET });
    if (res && res.ok) {
      renderCollection(res.items || [], res.title || "");
    }
  }

  btnOptions.addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: MESSAGES.OPEN_OPTIONS });
  });

  btnReopen.addEventListener("click", async () => {
    btnReopen.disabled = true;
    const res = await chrome.runtime.sendMessage({ type: MESSAGES.PENDING_REOPEN });
    btnReopen.disabled = false;
    if (!res || !res.ok) {
      showFeedback(res?.error || "Chưa mở được tab duyệt. Hãy thử lại.", true);
    } else if (res.pending && !["completed", "missing"].includes(res.pending.status)) {
      window.close();
    } else {
      renderPending(res.pending);
      loadCollection();
    }
  });

  btnDismiss.addEventListener("click", async () => {
    await chrome.runtime.sendMessage({ type: MESSAGES.PENDING_DISMISS });
    renderPending(null);
    loadCollection();
  });

  btnClear.addEventListener("click", async () => {
    const res = await chrome.runtime.sendMessage({ type: MESSAGES.COLLECTION_CLEAR });
    if (res && res.ok) {
      titleInput.value = "";
      renderCollection([], "");
    }
  });

  btnImport.addEventListener("click", async () => {
    btnImport.disabled = true;
    btnImport.textContent = "Đang gửi sang CODEX...";
    const res = await chrome.runtime.sendMessage({
      type: MESSAGES.COLLECTION_IMPORT,
      title: titleInput.value.trim(),
    });
    btnImport.disabled = false;
    btnImport.textContent = "Import Bộ sưu tập";
    if (!res || !res.ok) {
      showFeedback(res?.error || "Import Bộ sưu tập thất bại.", true);
      loadPending().then(loadCollection);
    } else {
      window.close();
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === MESSAGES.COLLECTION_UPDATED && msg.payload) {
      renderCollection(msg.payload.items || [], msg.payload.title || "");
    }
  });

  refreshStatus();
  loadPending().then(loadCollection);
})();
