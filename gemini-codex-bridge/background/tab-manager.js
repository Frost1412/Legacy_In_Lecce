export async function openCodexImportTab(importUrl, endpoint) {
  const normalizedBase = (endpoint || "http://127.0.0.1:5000").replace(/\/+$/, "");
  const tabs = await chrome.tabs.query({ url: [`${normalizedBase}/*`] });
  if (tabs && tabs.length > 0) {
    const target = tabs[0];
    await chrome.tabs.update(target.id, { url: importUrl, active: true });
    if (typeof target.windowId === "number") {
      await chrome.windows.update(target.windowId, { focused: true }).catch(() => {});
    }
    return target;
  }
  return chrome.tabs.create({ url: importUrl, active: true });
}
