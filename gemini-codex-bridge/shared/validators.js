(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});

  function validateNormalizedResponse(item) {
    if (!item || typeof item !== "object") return "Phản hồi không hợp lệ.";
    const content = item.content || {};
    const hasHtml = typeof content.html === "string" && content.html.trim().length > 0;
    const hasMd = typeof content.markdown === "string" && content.markdown.trim().length > 0;
    const hasText = typeof content.text === "string" && content.text.trim().length > 0;
    if (!hasHtml && !hasMd && !hasText) {
      return "Nội dung phản hồi trống, không thể import.";
    }
    return null;
  }

  ns.VALIDATORS = {
    validateNormalizedResponse,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
