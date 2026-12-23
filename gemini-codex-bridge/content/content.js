(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});
  const { ADAPTER, EXTRACTOR, OBSERVER, MESSAGES, UTILS, CONSTANTS } = ns;

  let collectionIds = new Set();
  let toastTimer = null;

  function showToast(message, options = {}) {
    let toast = document.querySelector(".codex-bridge-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "codex-bridge-toast";
      toast.setAttribute("aria-live", "polite");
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
      addBtn.setAttribute("aria-pressed", String(inCollection));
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
    addBtn.setAttribute("aria-label", "Bộ sưu tập");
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

  chrome.storage.onChanged.addListener((changes, area) => {
    const collection = changes[CONSTANTS.STORAGE_KEYS.COLLECTION];
    if (area !== "local" || !collection) return;
    const items = Array.isArray(collection.newValue) ? collection.newValue : [];
    collectionIds = new Set(items.map((item) => item.response_id));
    scanResponses();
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

    // Unlock ALL CSS clipping modes (overflow, overflow:clip, contain:paint, content-visibility,
    // clip-path, mask-image) and raise stacking order on ancestors up to the scroll container.
    const scroller = findScrollableAncestor(bubble);
    const unlockedAncestors = [];
    const raisedAncestors = [];
    let anc = bubble.parentElement;
    for (let step = 0; step < 10 && anc && anc !== document.body && anc !== scroller; step += 1) {
      const cs = window.getComputedStyle(anc);
      const isClipped =
        cs.overflow !== "visible" ||
        cs.overflowX !== "visible" ||
        cs.overflowY !== "visible" ||
        (cs.contain && cs.contain !== "none") ||
        (cs.contentVisibility && cs.contentVisibility !== "visible") ||
        (cs.clipPath && cs.clipPath !== "none") ||
        (cs.maskImage && cs.maskImage !== "none") ||
        (cs.webkitMaskImage && cs.webkitMaskImage !== "none");
      if (isClipped) {
        anc.classList.add("codex-overflow-visible");
        unlockedAncestors.push(anc);
      }
      anc.classList.add("codex-raise-layer");
      raisedAncestors.push(anc);
      anc = anc.parentElement;
    }

    // Ensure the top frame edge (-8px border, -5px filigree, -5px diamond finial => ~20px)
    // plus generous breathing room NEVER gets sliced by Gemini's scroller top edge or sticky header.
    const FRAME_TOP_CLEARANCE = 30;
    const isDocScroller =
      scroller === document.documentElement ||
      scroller === document.body ||
      scroller === document.scrollingElement;
    const scrollerTop = isDocScroller ? 0 : Math.max(0, scroller.getBoundingClientRect().top);
    const headerFloor = getTopHeaderBottom();
    const safeTop = Math.max(scrollerTop, headerFloor) + FRAME_TOP_CLEARANCE;

    let clearedBubble = null;
    const applyTopClearanceIfNeeded = () => {
      if (!bubble.isConnected) return;
      const bTop = bubble.getBoundingClientRect().top;
      if (bTop < safeTop) {
        const currentScroll = isDocScroller ? window.scrollY : scroller.scrollTop;
        const needed = Math.ceil(safeTop - bTop);
        if (currentScroll > 2) {
          // Try scrolling UP first to bring the prompt out from under the top edge
          if (isDocScroller) {
            window.scrollTo({ top: Math.max(0, currentScroll - needed), behavior: "auto" });
          } else {
            scroller.scrollTo({ top: Math.max(0, currentScroll - needed), behavior: "auto" });
          }
        }
        // Re-check after scroll: if still trapped at scrollTop=0, push bubble itself down
        const afterTop = bubble.getBoundingClientRect().top;
        if (afterTop < safeTop) {
          const prevMargin = parseFloat(bubble.style.getPropertyValue("--codex-clear-top")) || 0;
          const addMargin = Math.ceil(safeTop - afterTop);
          const nextMargin = Math.min(96, Math.max(prevMargin + addMargin, 32));
          bubble.style.setProperty("--codex-clear-top", `${nextMargin}px`);
          bubble.classList.add("codex-top-clearance");
          clearedBubble = bubble;
        }
      }
    };
    applyTopClearanceIfNeeded();

    // Mount clipped specular sweep layer strictly inside the bubble
    const sweep = document.createElement("div");
    sweep.className = "codex-sweep-layer";
    bubble.appendChild(sweep);

    // Mount frame, shockwave & golden motes DIRECTLY INSIDE the bubble (0.00ms lag, 0px drift!)
    const shockwave = document.createElement("div");
    shockwave.className = "codex-ritual-shockwave";
    bubble.appendChild(shockwave);

    const frame = document.createElement("div");
    frame.className = "codex-ritual-frame";
    frame.innerHTML =
      '<span class="codex-ritual-corner tl"></span>' +
      '<span class="codex-ritual-corner tr"></span>' +
      '<span class="codex-ritual-corner bl"></span>' +
      '<span class="codex-ritual-corner br"></span>' +
      '<span class="codex-frame-finial top"></span>' +
      '<span class="codex-frame-finial left"></span>' +
      '<span class="codex-frame-finial right"></span>';

    for (let i = 0; i < 16; i += 1) {
      const mote = document.createElement("span");
      mote.className = "codex-ritual-mote";
      const size = 4 + Math.random() * 5.5;
      const dur = 3.0 + Math.random() * 2.2;
      const delay = Math.random() * 2.0;
      const drift = (Math.random() - 0.5) * 44;
      mote.style.left = `${(2 + Math.random() * 96).toFixed(1)}%`;
      mote.style.bottom = `${(-4 + Math.random() * 76).toFixed(1)}%`;
      mote.style.setProperty("--ms", `${size.toFixed(1)}px`);
      mote.style.setProperty("--md", `${dur.toFixed(2)}s`);
      mote.style.setProperty("--ml", `${delay.toFixed(2)}s`);
      mote.style.setProperty("--mx", `${drift.toFixed(1)}px`);
      frame.appendChild(mote);
    }
    bubble.appendChild(frame);

    // Only the top viewport banner lives on document.body
    const layer = document.createElement("div");
    layer.className = "codex-ritual-layer";

    const banner = document.createElement("div");
    banner.className = "codex-ritual-banner";
    banner.innerHTML =
      '<span class="codex-pin-star">✦</span>' +
      '<span>TRIỆU HỒI NGUỒN TRI THỨC</span>' +
      '<span class="codex-ritual-banner-hint">Nhấn Esc để ẩn khung</span>';

    layer.appendChild(banner);
    document.body.appendChild(layer);

    let settled = false;
    let fadeTimer = null;
    let removeTimer = null;

    const dismiss = (settle = true) => {
      if (settled) return;
      settled = true;
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
      window.removeEventListener("keydown", onKeyDown, true);

      layer.classList.remove("is-active");
      layer.classList.add("is-fading");
      frame.classList.remove("is-active");
      frame.classList.add("is-fading");

      bubble.classList.remove("codex-metaphor-highlight");
      if (settle && bubble.isConnected) {
        bubble.classList.add("codex-metaphor-settled");
        if (pin && pin.isConnected) pin.classList.add("is-settled");
      } else if (pin && pin.parentNode) {
        pin.remove();
      }

      if (!settle) {
        if (layer.parentNode) layer.remove();
        if (frame.parentNode) frame.remove();
        if (shockwave.parentNode) shockwave.remove();
        if (sweep.parentNode) sweep.remove();
        unlockedAncestors.forEach((el) => el.classList.remove("codex-overflow-visible"));
        raisedAncestors.forEach((el) => el.classList.remove("codex-raise-layer"));
        if (clearedBubble) {
          clearedBubble.classList.remove("codex-top-clearance");
          clearedBubble.style.removeProperty("--codex-clear-top");
        }
      } else {
        removeTimer = setTimeout(() => {
          if (layer.parentNode) layer.remove();
          if (frame.parentNode) frame.remove();
          if (shockwave.parentNode) shockwave.remove();
          if (sweep.parentNode) sweep.remove();
          raisedAncestors.forEach((el) => el.classList.remove("codex-raise-layer"));
          // Keep .codex-overflow-visible when settled pin stays mounted so it never clips
          if (!pin || !pin.isConnected) {
            unlockedAncestors.forEach((el) => el.classList.remove("codex-overflow-visible"));
          }
          if (clearedBubble) {
            clearedBubble.classList.remove("codex-top-clearance");
            clearedBubble.style.removeProperty("--codex-clear-top");
          }
        }, 700);
      }

      if (activeRitualCleanup === dismiss) {
        activeRitualCleanup = null;
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") dismiss(true);
    };

    activeRitualCleanup = dismiss;
    requestAnimationFrame(() => {
      layer.classList.add("is-active");
      frame.classList.add("is-active");
    });

    window.addEventListener("keydown", onKeyDown, true);

    // 6.5s grand climax -> gracefully fade into subtle settled pin
    fadeTimer = setTimeout(() => dismiss(true), 6500);
  }

  let centerLockCleanup = null;

  function findScrollableAncestor(el) {
    let cur = el ? el.parentElement : null;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const style = window.getComputedStyle(cur);
      const oy = style.overflowY;
      if ((oy === "auto" || oy === "scroll" || oy === "overlay") && cur.scrollHeight > cur.clientHeight + 20) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return document.scrollingElement || document.documentElement;
  }

  function getTopHeaderBottom() {
    let maxBottom = 0;
    const candidates = document.querySelectorAll("header, [role='banner'], .top-bar-actions, top-bar-actions");
    candidates.forEach((el) => {
      const cs = window.getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") return;
      const r = el.getBoundingClientRect();
      if (r.top <= 4 && r.height > 20 && r.height < 140 && r.width > window.innerWidth * 0.4) {
        maxBottom = Math.max(maxBottom, r.bottom);
      }
    });
    return maxBottom;
  }

  function getIdealViewportCenterY() {
    // Slightly above 50% to visually center above Gemini's bottom input bar
    const headerBottom = getTopHeaderBottom();
    return Math.max(headerBottom + 96, window.innerHeight * 0.44);
  }

  function scrollPromptIntoCenter(promptEl, smooth = false) {
    const bubble = ADAPTER.getPromptBubbleElement(promptEl) || promptEl;
    if (!bubble || !bubble.isConnected) return false;
    const scroller = findScrollableAncestor(bubble);
    const rect = bubble.getBoundingClientRect();
    const targetCenterY = getIdealViewportCenterY();
    const bubbleCenterY = rect.top + rect.height / 2;
    const delta = bubbleCenterY - targetCenterY;

    if (Math.abs(delta) <= 4) return true;

    const behavior = smooth ? "smooth" : "auto";
    if (scroller === document.documentElement || scroller === document.body || scroller === document.scrollingElement) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + delta),
        behavior,
      });
    } else {
      scroller.scrollTo({
        top: Math.max(0, scroller.scrollTop + delta),
        behavior,
      });
    }
    return true;
  }

  function handleJumpToPromptFromHash() {
    const snippet = parsePromptSnippetFromHash();
    if (!snippet) return;
    if (jumpTimer) clearInterval(jumpTimer);
    if (typeof centerLockCleanup === "function") centerLockCleanup();

    let attempts = 0;
    const maxAttempts = 40; // ~16s while Gemini hydrates conversation
    let foundOnce = false;

    const finishJump = (targetEl) => {
      if (jumpTimer) {
        clearInterval(jumpTimer);
        jumpTimer = null;
      }

      // 1. Instantly lock prompt to the visual center BEFORE launching frame
      scrollPromptIntoCenter(targetEl, false);

      let userInteracted = false;
      const stopLock = () => {
        userInteracted = true;
        cleanupLock();
      };

      const lockStartedAt = Date.now();
      const lockInterval = setInterval(() => {
        const elapsed = Date.now() - lockStartedAt;
        if (userInteracted || elapsed > 3800) {
          cleanupLock();
          if (elapsed > 3800 && window.history && window.history.replaceState) {
            window.history.replaceState(null, "", window.location.href.split("#")[0]);
          }
          return;
        }
        const el = ADAPTER.findPromptElementBySnippet(snippet) || targetEl;
        if (!el || !el.isConnected) return;
        const bubble = ADAPTER.getPromptBubbleElement(el) || el;
        const rect = bubble.getBoundingClientRect();
        const drift = Math.abs(rect.top + rect.height / 2 - getIdealViewportCenterY());
        // Re-center tightly whenever Gemini hydration shifts the prompt > 24px
        if (drift > 24) {
          scrollPromptIntoCenter(el, false);
        }
      }, 150);

      const onUserScrollKey = (e) => {
        if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
          stopLock();
        }
      };

      const cleanupLock = () => {
        clearInterval(lockInterval);
        window.removeEventListener("wheel", stopLock, true);
        window.removeEventListener("touchmove", stopLock, true);
        window.removeEventListener("keydown", onUserScrollKey, true);
        if (centerLockCleanup === cleanupLock) {
          centerLockCleanup = null;
        }
      };

      centerLockCleanup = cleanupLock;
      window.addEventListener("wheel", stopLock, { passive: true, capture: true });
      window.addEventListener("touchmove", stopLock, { passive: true, capture: true });
      window.addEventListener("keydown", onUserScrollKey, true);

      // Wait one paint frame so bounding rect is already dead-center when the frame locks on
      requestAnimationFrame(() => {
        scrollPromptIntoCenter(targetEl, false);
        requestAnimationFrame(() => {
          applyMetaphorHighlight(targetEl);
          showToast("Đã nhảy tới câu prompt nguồn!");
        });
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
