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

  function getConversationMetadata() {
    const rawTitle = (document.title || "").replace(/\s*[-|–]\s*Gemini\s*$/i, "").trim();
    return {
      conversation_url: window.location.href,
      conversation_title: rawTitle || "Gemini Conversation",
    };
  }

  ns.ADAPTER = {
    findResponseContainers,
    getContentRegion,
    getToolbarTarget,
    isStreaming,
    getStableResponseId,
    getConversationMetadata,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
