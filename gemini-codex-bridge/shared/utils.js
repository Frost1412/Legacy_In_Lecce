(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});

  function normalizeEndpoint(url) {
    const fallback = (ns.CONSTANTS && ns.CONSTANTS.DEFAULT_ENDPOINT) || "http://127.0.0.1:5000";
    if (!url || typeof url !== "string") return fallback;
    const trimmed = url.trim().replace(/\/+$/, "");
    if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(trimmed)) {
      return fallback;
    }
    return trimmed;
  }

  function createIdempotencyKey(prefix = "imp") {
    const rand = Math.random().toString(36).slice(2, 10);
    return `${prefix}_${Date.now()}_${rand}`;
  }

  function deriveTitleFromContent(text, fallback = "Bài học từ Gemini") {
    if (!text || typeof text !== "string") return fallback;
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.replace(/^#{1,6}\s*/, "").trim())
      .filter(Boolean);
    if (!lines.length) return fallback;
    const first = lines[0].replace(/[*_`~]/g, "").trim();
    if (!first) return fallback;
    return first.length > 90 ? `${first.slice(0, 87)}...` : first;
  }

  function hashString(str) {
    let hash = 5381;
    for (let i = 0; i < str.length; i += 1) {
      hash = ((hash << 5) + hash + str.charCodeAt(i)) | 0;
    }
    return `r_${(hash >>> 0).toString(16)}`;
  }

  ns.UTILS = {
    normalizeEndpoint,
    createIdempotencyKey,
    deriveTitleFromContent,
    hashString,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
