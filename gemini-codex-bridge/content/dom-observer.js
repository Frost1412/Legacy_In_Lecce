(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});
  const { ADAPTER } = ns;

  function createObserver(onChange) {
    let debounceTimer = null;

    const scheduleScan = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        debounceTimer = null;
        onChange();
      }, 180);
    };

    const observer = new MutationObserver((mutations) => {
      let relevant = false;
      for (const mutation of mutations) {
        const target = mutation.target;
        if (target && target.nodeType === Node.ELEMENT_NODE) {
          if (
            target.closest(".codex-bridge-actions") ||
            target.closest(".codex-bridge-toast")
          ) {
            continue;
          }
          const container = target.closest(
            "model-response, [data-message-author-role='model'], .response-container"
          );
          if (container) {
            container.dataset.codexLastMutated = String(Date.now());
          }
        }
        relevant = true;
      }
      if (relevant) scheduleScan();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return {
      disconnect() {
        if (debounceTimer) clearTimeout(debounceTimer);
        observer.disconnect();
      },
    };
  }

  ns.OBSERVER = {
    createObserver,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
