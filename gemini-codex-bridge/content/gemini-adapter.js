(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});
  const { UTILS } = ns;

  const RESPONSE_CONTAINER_SELECTORS = [
    "model-response",
    "[data-message-author-role='model']",
    ".response-container",
  ];

  const CONTENT_REGION_SELECTORS = [
    "message-content",
    ".model-response-text",
    ".markdown",
    "[data-test-id='model-response-text']",
  ];

  const TOOLBAR_SELECTORS = [
    "message-actions",
    ".response-container-footer",
    ".actions-container-v2",
    ".buttons-container",
  ];

  const STREAMING_CONTROL_SELECTORS = [
    "button[aria-label*='Stop' i]",
    "button[aria-label*='Dừng' i]",
    "button[data-test-id='stop-button']",
    "mat-icon[fonticon='stop']",
  ];

  function isUserPrompt(el) {
    if (!el) return false;
    return Boolean(
      el.closest("user-query, [data-message-author-role='user'], .user-query-container")
    );
  }

  function findResponseContainers(rootNode = document) {
    const found = new Set();
    for (const sel of RESPONSE_CONTAINER_SELECTORS) {
      rootNode.querySelectorAll(sel).forEach((el) => {
        if (!isUserPrompt(el)) found.add(el);
      });
    }
    return Array.from(found);
  }

  function getContentRegion(container) {
    if (!container) return null;
    for (const sel of CONTENT_REGION_SELECTORS) {
      const region = container.querySelector(sel);
      if (region && region.textContent.trim().length > 0) {
        return region;
      }
    }
    return container;
  }

  function getToolbarTarget(container) {
    if (!container) return null;
    for (const sel of TOOLBAR_SELECTORS) {
      const bar = container.querySelector(sel);
      if (bar) return bar;
    }
    return container;
  }

  function isStreaming(container) {
    for (const sel of STREAMING_CONTROL_SELECTORS) {
      const ctrl = document.querySelector(sel);
      if (ctrl && ctrl.offsetParent !== null) {
        return true;
      }
    }
    if (container) {
      if (container.getAttribute("aria-busy") === "true") return true;
      if (container.querySelector("[aria-busy='true'], .typing-indicator, .loading-indicator")) {
        return true;
      }
      const lastChange = Number(container.dataset.codexLastMutated || 0);
      if (lastChange && Date.now() - lastChange < ns.CONSTANTS.STREAM_STABILITY_MS) {
        return true;
      }
    }
    return false;
  }

  function getStableResponseId(container, index = 0) {
    if (!container) return `r_${index + 1}`;
    if (container.dataset.codexResponseId) {
      return container.dataset.codexResponseId;
    }
    const attrId =
      container.getAttribute("data-response-id") ||
      container.getAttribute("data-message-id") ||
      container.id;
    if (attrId) {
      container.dataset.codexResponseId = attrId;
      return attrId;
    }
    const region = getContentRegion(container);
    const textSample = (region ? region.textContent : container.textContent || "").trim().slice(0, 400);
    const id = UTILS.hashString(`${index}:${textSample}`);
    container.dataset.codexResponseId = id;
    return id;
  }

  const USER_PROMPT_SELECTORS = [
    "user-query",
    "[data-message-author-role='user']",
    ".user-query-container",
  ];

  function normalizeText(str) {
    return (str || "").replace(/\s+/g, " ").trim();
  }

  function getPrecedingPromptText(container) {
    if (!container) return "";
    const turn = container.closest(".conversation-container, [data-test-id='conversation-turn']");
    if (turn) {
      for (const sel of USER_PROMPT_SELECTORS) {
        const promptEl = turn.querySelector(sel);
        if (promptEl) {
          const text = normalizeText(promptEl.textContent);
          if (text) return text.slice(0, 160);
        }
      }
    }
    const allPrompts = Array.from(document.querySelectorAll(USER_PROMPT_SELECTORS.join(", ")));
    let bestPrompt = null;
    for (const p of allPrompts) {
      if (p.compareDocumentPosition(container) & Node.DOCUMENT_POSITION_FOLLOWING) {
        bestPrompt = p;
      }
    }
    if (!bestPrompt) return "";
    return normalizeText(bestPrompt.textContent).slice(0, 160);
  }

  function findPromptElementBySnippet(snippet) {
    const target = normalizeText(snippet);
    if (!target) return null;
    const shortTarget = target.slice(0, 60);
    const allPrompts = Array.from(document.querySelectorAll(USER_PROMPT_SELECTORS.join(", ")));
    for (const p of allPrompts) {
      const text = normalizeText(p.textContent);
      if (text && (text.includes(target) || (shortTarget.length >= 12 && text.includes(shortTarget)))) {
        return p;
      }
    }
    return null;
  }

  function getConversationMetadata(container = null) {
    const rawTitle = (document.title || "").replace(/\s*[-|–]\s*Gemini\s*$/i, "").trim();
    const baseUrl = window.location.href.split("#")[0];
    const promptText = getPrecedingPromptText(container);
    const conversationUrl = promptText
      ? `${baseUrl}#codex_prompt=${encodeURIComponent(promptText)}`
      : baseUrl;
    return {
      conversation_url: conversationUrl,
      conversation_title: rawTitle || "Gemini Conversation",
      prompt_text: promptText,
    };
  }

  function getPromptBubbleElement(promptEl) {
    if (!promptEl) return null;
    const explicit = promptEl.querySelector(
      ".user-query-bubble-with-background, [data-test-id='user-query-bubble']"
    );
    if (explicit) return explicit;

    // Walk up from the inner text container to find the tight rounded pill bubble
    const textSeed = promptEl.querySelector(".query-text, .query-text-line, p, span");
    let cur = textSeed ? textSeed.parentElement : null;
    while (cur && cur !== promptEl) {
      const style = window.getComputedStyle(cur);
      const bg = style.backgroundColor || "";
      const radius = parseFloat(style.borderTopLeftRadius || "0");
      if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent" && radius >= 8) {
        return cur;
      }
      cur = cur.parentElement;
    }

    // Fallback: pick the tightest child inside .user-query-container
    const container = promptEl.querySelector(".user-query-container") || promptEl;
    const promptWidth = promptEl.getBoundingClientRect().width;
    const candidates = Array.from(container.children).filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 20 && rect.height > 16 && rect.width < promptWidth * 0.94;
    });
    return candidates[0] || container;
  }

  ns.ADAPTER = {
    findResponseContainers,
    getContentRegion,
    getToolbarTarget,
    isStreaming,
    getStableResponseId,
    getConversationMetadata,
    getPrecedingPromptText,
    findPromptElementBySnippet,
    getPromptBubbleElement,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
