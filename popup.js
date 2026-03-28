const EXTENSION_ENABLED_KEY = "extensionEnabled";
const FOCUS_MODE_ENABLED_KEY = "focusModeEnabled";

const extensionToggle = document.getElementById("extension-toggle");
const focusModeToggle = document.getElementById("focus-mode-toggle");
const statusText = document.getElementById("status-text");

function setStatus(extensionEnabled, focusModeEnabled) {
  if (!extensionEnabled) {
    statusText.textContent = "Blocker disabled";
    return;
  }

  statusText.textContent = focusModeEnabled
    ? "Blocker enabled, focus mode on"
    : "Blocker enabled, focus mode off";
}

chrome.storage.sync.get(
  {
    [EXTENSION_ENABLED_KEY]: true,
    [FOCUS_MODE_ENABLED_KEY]: true
  },
  (result) => {
    const extensionEnabled = result[EXTENSION_ENABLED_KEY];
    const focusModeEnabled = result[FOCUS_MODE_ENABLED_KEY];

    extensionToggle.checked = extensionEnabled;
    focusModeToggle.checked = focusModeEnabled;
    focusModeToggle.disabled = !extensionEnabled;
    setStatus(extensionEnabled, focusModeEnabled);
  }
);

extensionToggle.addEventListener("change", () => {
  const extensionEnabled = extensionToggle.checked;
  const focusModeEnabled = focusModeToggle.checked;

  chrome.storage.sync.set({ [EXTENSION_ENABLED_KEY]: extensionEnabled }, () => {
    focusModeToggle.disabled = !extensionEnabled;
    setStatus(extensionEnabled, focusModeEnabled);
  });
});

focusModeToggle.addEventListener("change", () => {
  const extensionEnabled = extensionToggle.checked;
  const focusModeEnabled = focusModeToggle.checked;

  chrome.storage.sync.set({ [FOCUS_MODE_ENABLED_KEY]: focusModeEnabled }, () => {
    setStatus(extensionEnabled, focusModeEnabled);
  });
});
