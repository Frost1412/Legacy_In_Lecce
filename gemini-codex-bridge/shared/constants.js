(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});
  ns.CONSTANTS = {
    DEFAULT_ENDPOINT: "http://127.0.0.1:5000",
    SCHEMA_VERSION: 1,
    SOURCE_GEMINI: "gemini",
    STORAGE_KEYS: {
      ENDPOINT: "codex_endpoint",
      TOKEN: "codex_bridge_token",
      COLLECTION: "codex_collection_items",
      COLLECTION_TITLE: "codex_collection_title",
      LAST_IMPORT: "codex_last_import",
      PENDING_IMPORT: "codex_pending_import",
    },
    REQUEST_TIMEOUT_MS: 12000,
    STREAM_STABILITY_MS: 800,
    MAX_COLLECTION_ITEMS: 50,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
