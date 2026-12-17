(function () {
  const { CONSTANTS, MESSAGES } = globalThis.CodexBridge;

  const inputEndpoint = document.getElementById("input-endpoint");
  const btnTestHealth = document.getElementById("btn-test-health");
  const healthStatus = document.getElementById("health-status");
  const inputPairingCode = document.getElementById("input-pairing-code");
  const btnPair = document.getElementById("btn-pair");
  const pairStatus = document.getElementById("pair-status");
  const btnDisconnect = document.getElementById("btn-disconnect");

  async function refreshState() {
    const stored = await chrome.storage.local.get([
      CONSTANTS.STORAGE_KEYS.ENDPOINT,
      CONSTANTS.STORAGE_KEYS.TOKEN,
    ]);
    inputEndpoint.value = stored[CONSTANTS.STORAGE_KEYS.ENDPOINT] || CONSTANTS.DEFAULT_ENDPOINT;
    const hasToken = Boolean(stored[CONSTANTS.STORAGE_KEYS.TOKEN]);
    pairStatus.textContent = hasToken ? "Đã ghép nối với CODEX REGIA" : "Chưa ghép nối";
    btnDisconnect.classList.toggle("hidden", !hasToken);
  }

  btnTestHealth.addEventListener("click", async () => {
    healthStatus.textContent = "Đang kiểm tra...";
    const res = await chrome.runtime.sendMessage({
      type: MESSAGES.HEALTH_CHECK,
      endpoint: inputEndpoint.value.trim(),
    });
    if (res && res.ok) {
      healthStatus.textContent = `Kết nối thành công tới ${res.endpoint} (v${res.data?.version || "1.0.0"}).`;
    } else {
      healthStatus.textContent = res?.error || "Không thể kết nối tới CODEX REGIA.";
    }
  });

  btnPair.addEventListener("click", async () => {
    const code = inputPairingCode.value.trim();
    if (!code) {
      pairStatus.textContent = "Vui lòng nhập mã ghép nối.";
      return;
    }
    btnPair.disabled = true;
    const label = navigator.userAgent.includes("Edg/") ? "Microsoft Edge" : "Google Chrome";
    const res = await chrome.runtime.sendMessage({
      type: MESSAGES.PAIR_EXCHANGE,
      code,
      endpoint: inputEndpoint.value.trim(),
      label,
    });
    btnPair.disabled = false;
    if (res && res.ok) {
      inputPairingCode.value = "";
      await refreshState();
      pairStatus.textContent = `Ghép nối thành công (${res.label})!`;
    } else {
      pairStatus.textContent = res?.error || "Ghép nối thất bại.";
    }
  });

  btnDisconnect.addEventListener("click", async () => {
    await chrome.runtime.sendMessage({ type: MESSAGES.DISCONNECT });
    await refreshState();
  });

  refreshState();
})();
