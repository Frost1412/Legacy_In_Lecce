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

  async function loadCollection() {
    const res = await chrome.runtime.sendMessage({ type: MESSAGES.COLLECTION_GET });
    if (res && res.ok) {
      renderCollection(res.items || [], res.title || "");
    }
  }

  btnOptions.addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: MESSAGES.OPEN_OPTIONS });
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
  loadCollection();
})();
