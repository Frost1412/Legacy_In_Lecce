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
      spawnGoldBurst(quickBtn, 14);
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
            spawnGoldBurst(addBtn, 10);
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

  let jumpTimer = null;
  let activeRitualCleanup = null;

  function spawnGoldBurst(el, count = 12) {
    if (!el || typeof el.getBoundingClientRect !== "function") return;
    const rect = el.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement("span");
      spark.className = "codex-spark";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 34 + Math.random() * 44;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 8;
      const dur = 480 + Math.random() * 240;
      const size = 5 + Math.random() * 5;
      spark.style.left = `${ox}px`;
      spark.style.top = `${oy}px`;
      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      spark.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      spark.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      spark.style.setProperty("--dur", `${Math.round(dur)}ms`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), dur + 80);
    }
  }

  function parsePromptSnippetFromHash() {
    const hash = window.location.hash || "";
    if (!hash.includes("codex_prompt=")) return "";
    const raw = hash.replace(/^#/, "");
    const params = new URLSearchParams(raw);
    return (params.get("codex_prompt") || "").trim();
  }

  function applyMetaphorHighlight(promptEl) {
    const bubble = ADAPTER.getPromptBubbleElement(promptEl);
    if (!bubble) return;

    if (typeof activeRitualCleanup === "function") {
      activeRitualCleanup(false);
    }

    bubble.classList.remove("codex-metaphor-highlight", "codex-metaphor-settled");
    void bubble.offsetWidth;
    bubble.classList.add("codex-metaphor-highlight");

    let pin = bubble.querySelector(".codex-metaphor-pin");
    if (!pin) {
      pin = document.createElement("span");
      pin.className = "codex-metaphor-pin";
      pin.innerHTML =
        '<span class="codex-pin-seal">✦</span>' +
        '<span>NGUỒN CODEX REGIA</span>' +
        '<span class="codex-pin-star">✦</span>';
      bubble.appendChild(pin);
    } else {
      pin.classList.remove("is-settled");
    }

    // Build full-screen summoning ritual layer (spotlight + astrolabe + frame + gold dust)
    const layer = document.createElement("div");
    layer.className = "codex-ritual-layer";

    const backdrop = document.createElement("div");
    backdrop.className = "codex-ritual-backdrop";

    const banner = document.createElement("div");
    banner.className = "codex-ritual-banner";
    banner.innerHTML =
      '<span class="codex-pin-star">✦</span>' +
      '<span>TRIỆU HỒI NGUỒN TRI THỨC</span>' +
      '<span class="codex-ritual-banner-hint">Nhấn nền tối hoặc Esc để đọc tiếp</span>';

    const shockwave = document.createElement("div");
    shockwave.className = "codex-ritual-shockwave";

    const astrolabe = document.createElement("div");
    astrolabe.className = "codex-ritual-astrolabe";
    astrolabe.innerHTML =
      '<div class="codex-ast-ring codex-ast-outer"></div>' +
      '<div class="codex-ast-ring codex-ast-mid"></div>' +
      '<div class="codex-ast-diamond"></div>';

    const frame = document.createElement("div");
    frame.className = "codex-ritual-frame";
    frame.innerHTML =
      '<span class="codex-ritual-corner tl"></span>' +
      '<span class="codex-ritual-corner tr"></span>' +
      '<span class="codex-ritual-corner bl"></span>' +
      '<span class="codex-ritual-corner br"></span>';

    layer.append(backdrop, banner, shockwave, astrolabe, frame);

    const motes = [];
    for (let i = 0; i < 18; i += 1) {
      const mote = document.createElement("span");
      mote.className = "codex-ritual-mote";
      const size = 4 + Math.random() * 6;
      const dur = 3.2 + Math.random() * 2.4;
      const delay = Math.random() * 2.2;
      const drift = (Math.random() - 0.5) * 60;
      mote.style.setProperty("--ms", `${size.toFixed(1)}px`);
      mote.style.setProperty("--md", `${dur.toFixed(2)}s`);
      mote.style.setProperty("--ml", `${delay.toFixed(2)}s`);
      mote.style.setProperty("--mx", `${drift.toFixed(1)}px`);
      layer.appendChild(mote);
      motes.push({
        el: mote,
        xOff: (Math.random() - 0.5) * 1.15,
        yOff: (Math.random() - 0.15) * 1.1,
      });
    }

    document.body.appendChild(layer);

    let rafId = null;
    let settled = false;
    let fadeTimer = null;
    let removeTimer = null;

    const syncGeometry = () => {
      if (!bubble.isConnected) return;
      const rect = bubble.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = Math.max(220, rect.width * 0.62 + 80);
      const ry = Math.max(120, rect.height * 0.65 + 70);
      const astSize = Math.min(760, Math.max(400, Math.max(rect.width, rect.height) * 1.45));

      layer.style.setProperty("--cx", `${cx.toFixed(1)}px`);
      layer.style.setProperty("--cy", `${cy.toFixed(1)}px`);
      layer.style.setProperty("--rx", `${rx.toFixed(1)}px`);
      layer.style.setProperty("--ry", `${ry.toFixed(1)}px`);
      layer.style.setProperty("--ast-size", `${astSize.toFixed(1)}px`);
      layer.style.setProperty("--fx", `${rect.left.toFixed(1)}px`);
      layer.style.setProperty("--fy", `${rect.top.toFixed(1)}px`);
      layer.style.setProperty("--fw", `${rect.width.toFixed(1)}px`);
      layer.style.setProperty("--fh", `${rect.height.toFixed(1)}px`);

      motes.forEach((m) => {
        const mx = cx + m.xOff * Math.max(rect.width, 280);
        const my = cy + m.yOff * Math.max(rect.height, 140);
        m.el.style.left = `${mx.toFixed(1)}px`;
        m.el.style.top = `${my.toFixed(1)}px`;
      });
    };

    const onViewportChange = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncGeometry);
    };

    const dismiss = (settle = true) => {
      if (settled) return;
      settled = true;
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onViewportChange, true);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("keydown", onKeyDown, true);

      layer.classList.remove("is-active");
      layer.classList.add("is-fading");

      bubble.classList.remove("codex-metaphor-highlight");
      if (settle && bubble.isConnected) {
        bubble.classList.add("codex-metaphor-settled");
        if (pin && pin.isConnected) pin.classList.add("is-settled");
      } else if (pin && pin.parentNode) {
        pin.remove();
      }

      removeTimer = setTimeout(() => {
        if (layer.parentNode) layer.remove();
      }, 950);

      if (activeRitualCleanup === dismiss) {
        activeRitualCleanup = null;
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") dismiss(true);
    };

    activeRitualCleanup = dismiss;
    syncGeometry();
    requestAnimationFrame(() => layer.classList.add("is-active"));

    layer.addEventListener("click", () => dismiss(true));
    window.addEventListener("scroll", onViewportChange, true);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("keydown", onKeyDown, true);

    // 6.5s grand climax -> gracefully fade into subtle settled pin
    fadeTimer = setTimeout(() => dismiss(true), 6500);
  }

  function scrollPromptIntoCenter(promptEl, smooth = true) {
    const bubble = ADAPTER.getPromptBubbleElement(promptEl) || promptEl;
    bubble.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
  }

  function handleJumpToPromptFromHash() {
    const snippet = parsePromptSnippetFromHash();
    if (!snippet) return;
    if (jumpTimer) clearInterval(jumpTimer);

    let attempts = 0;
    const maxAttempts = 40; // ~16s while Gemini hydrates conversation
    let foundOnce = false;

    const finishJump = (targetEl) => {
      if (jumpTimer) {
        clearInterval(jumpTimer);
        jumpTimer = null;
      }
      scrollPromptIntoCenter(targetEl, true);
      applyMetaphorHighlight(targetEl);
      showToast("✦ Đã nhảy tới câu prompt nguồn!");

      // Gemini's SPA often auto-scrolls back to the bottom after hydration;
      // re-check and lock onto the prompt if it drifted out of view.
      [450, 1100, 1900, 2800].forEach((delay, idx, arr) => {
        setTimeout(() => {
          const el = ADAPTER.findPromptElementBySnippet(snippet) || targetEl;
          if (!el || !el.isConnected) return;
          const bubble = ADAPTER.getPromptBubbleElement(el) || el;
          const rect = bubble.getBoundingClientRect();
          if (rect.top < 70 || rect.bottom > window.innerHeight - 60) {
            scrollPromptIntoCenter(el, idx === 0);
          }
          if (idx === arr.length - 1 && window.history && window.history.replaceState) {
            window.history.replaceState(null, "", window.location.href.split("#")[0]);
          }
        }, delay);
      });
    };

    const tryJump = () => {
      attempts += 1;
      const targetEl = ADAPTER.findPromptElementBySnippet(snippet);
      if (targetEl && !foundOnce) {
        foundOnce = true;
        finishJump(targetEl);
        return true;
      }
      if (attempts >= maxAttempts) {
        clearInterval(jumpTimer);
        jumpTimer = null;
      }
      return false;
    };

    if (!tryJump()) {
      jumpTimer = setInterval(tryJump, 400);
    }
  }

  window.addEventListener("hashchange", handleJumpToPromptFromHash);

  syncCollectionState();
  scanResponses();
  handleJumpToPromptFromHash();
  OBSERVER.createObserver(scanResponses);
  setInterval(scanResponses, 1500);
})(typeof globalThis !== "undefined" ? globalThis : self);
