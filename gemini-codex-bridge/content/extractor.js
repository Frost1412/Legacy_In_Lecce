(function (root) {
  const ns = (root.CodexBridge = root.CodexBridge || {});
  const { ADAPTER, UTILS } = ns;

  function restoreLatexInClone(clone) {
    // 1. KaTeX blocks / inline math
    clone.querySelectorAll(".katex-display, .katex, [data-math]").forEach((mathEl) => {
      const dataMath = mathEl.getAttribute("data-math");
      const annotation = mathEl.querySelector("annotation[encoding='application/x-tex']");
      const tex = (dataMath || (annotation ? annotation.textContent : "") || "").trim();
      if (!tex) return;
      const isDisplay =
        mathEl.classList.contains("katex-display") ||
        Boolean(mathEl.closest(".math-block, [data-math-display='true']"));
      const wrapped = isDisplay ? `$$${tex}$$` : `$${tex}$`;
      mathEl.replaceWith(document.createTextNode(wrapped));
    });

    // 2. Fallback MathML annotations not inside .katex
    clone.querySelectorAll("math").forEach((mathEl) => {
      const annotation = mathEl.querySelector("annotation[encoding='application/x-tex']");
      if (!annotation) return;
      const tex = (annotation.textContent || "").trim();
      if (!tex) return;
      const isDisplay = mathEl.getAttribute("display") === "block";
      mathEl.replaceWith(document.createTextNode(isDisplay ? `$$${tex}$$` : `$${tex}$`));
    });
  }

  function cleanCodeBlocksInClone(clone) {
    // Gemini wraps code blocks with a header bar (language label + Copy button)
    clone.querySelectorAll("code-block, .code-block").forEach((block) => {
      const headerLang = block.querySelector(".code-block-decoration span, .language-label");
      const lang = headerLang ? headerLang.textContent.trim().toLowerCase() : "";
      block.querySelectorAll(".code-block-decoration, button, mat-icon").forEach((ui) => ui.remove());
      const pre = block.querySelector("pre");
      const code = block.querySelector("code");
      if (pre && code && lang && !code.className.includes("language-")) {
        code.setAttribute("data-lang", lang);
      }
    });
  }

  function stripUiElements(clone) {
    clone
      .querySelectorAll(
        ".codex-bridge-actions, message-actions, button, mat-icon, script, style, iframe, object, embed, svg"
      )
      .forEach((el) => el.remove());
  }

  function resolveImagesInClone(liveRegion, clone) {
    const liveImgs = Array.from(liveRegion.querySelectorAll("img"));
    const cloneImgs = Array.from(clone.querySelectorAll("img"));
    cloneImgs.forEach((clonedImg, idx) => {
      const liveImg = liveImgs[idx];
      if (!liveImg) return;
      if (liveImg.closest(".codex-bridge-actions, message-actions, mat-icon")) {
        clonedImg.remove();
        return;
      }
      const w = liveImg.naturalWidth || liveImg.width || 0;
      const h = liveImg.naturalHeight || liveImg.height || 0;
      if (w > 0 && h > 0 && w < 32 && h < 32) {
        clonedImg.remove();
        return;
      }
      let src = (liveImg.currentSrc || liveImg.getAttribute("src") || liveImg.getAttribute("data-src") || "").trim();
      if (src.startsWith("blob:") && liveImg.complete && liveImg.naturalWidth > 0) {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = liveImg.naturalWidth;
          canvas.height = liveImg.naturalHeight;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(liveImg, 0, 0);
          src = canvas.toDataURL("image/png");
        } catch {
          // Cross-origin tainted canvas; keep src or remove
        }
      }
      if (!src || src.startsWith("blob:")) {
        clonedImg.remove();
        return;
      }
      clonedImg.setAttribute("src", src);

      // Gemini wraps clickable content images inside <button> for lightbox preview;
      // lift the <img> out before stripUiElements() removes <button> elements.
      const btnParent = clonedImg.closest("button");
      if (btnParent && btnParent.parentNode) {
        btnParent.parentNode.insertBefore(clonedImg, btnParent);
      }
    });
  }

  function extractResponse(container, index = 0) {
    const region = ADAPTER.getContentRegion(container);
    if (!region) {
      throw new Error("Không tìm thấy vùng nội dung phản hồi trên trang Gemini.");
    }

    const clone = region.cloneNode(true);
    resolveImagesInClone(region, clone);
    cleanCodeBlocksInClone(clone);
    restoreLatexInClone(clone);
    stripUiElements(clone);

    const html = clone.innerHTML.trim();
    const text = (clone.textContent || "").replace(/\n{3,}/g, "\n\n").trim();
    if (!html && !text) {
      throw new Error("Nội dung phản hồi trống.");
    }

    const responseId = ADAPTER.getStableResponseId(container, index);
    const meta = ADAPTER.getConversationMetadata(container);
    const title = UTILS.deriveTitleFromContent(text, meta.conversation_title || "Bài học từ Gemini");

    return {
      response_id: responseId,
      source: "gemini",
      title,
      content: {
        html,
        markdown: "",
        text,
      },
      metadata: {
        conversation_url: meta.conversation_url,
        conversation_title: meta.conversation_title,
        prompt_text: meta.prompt_text || "",
        captured_at: new Date().toISOString(),
        position: index + 1,
      },
    };
  }

  ns.EXTRACTOR = {
    extractResponse,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
