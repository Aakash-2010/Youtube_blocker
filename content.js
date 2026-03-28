const BLOCKED_LABELS = new Set([
  "shorts",
  "explore",
  "more from youtube",
  "youtube playables",
  "youtube premium",
  "try premium"
]);

const BLOCKED_SECTION_PARTIALS = [
  "shorts",
  "more from youtube",
  "explore",
  "youtube playables",
  "playables",
  "youtube premium",
  "try premium",
  "premium"
];

const BLOCKED_HREF_PARTIALS = [
  "/shorts",
  "premium"
];

const COLLAPSIBLE_SECTION_TITLES = new Set([
  "you",
  "subscriptions"
]);

const SIDEBAR_STATE_STORAGE_KEY = "youtube-extras-sidebar-state";
const EXTENSION_ENABLED_KEY = "extensionEnabled";
const FOCUS_MODE_ENABLED_KEY = "focusModeEnabled";
const ENABLED_CLASS = "yt-extras-enabled";
const FOCUS_MODE_CLASS = "yt-extras-focus-mode";

function normalizeText(value) {
  return (value || "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function textMatchesBlockedLabel(text) {
  return BLOCKED_LABELS.has(normalizeText(text));
}

function textContainsBlockedSection(text) {
  const normalized = normalizeText(text);
  return BLOCKED_SECTION_PARTIALS.some((item) => normalized.includes(item));
}

function hrefLooksBlocked(href) {
  const normalized = normalizeText(href);
  return BLOCKED_HREF_PARTIALS.some((item) => normalized.includes(item));
}

function loadSidebarState() {
  try {
    return JSON.parse(localStorage.getItem(SIDEBAR_STATE_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveSidebarState(state) {
  localStorage.setItem(SIDEBAR_STATE_STORAGE_KEY, JSON.stringify(state));
}

function getExtensionEnabled() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({ [EXTENSION_ENABLED_KEY]: true }, (result) => {
      resolve(result[EXTENSION_ENABLED_KEY]);
    });
  });
}

function getFocusModeEnabled() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({ [FOCUS_MODE_ENABLED_KEY]: true }, (result) => {
      resolve(result[FOCUS_MODE_ENABLED_KEY]);
    });
  });
}

function setEnabledClass(isEnabled) {
  document.documentElement.classList.toggle(ENABLED_CLASS, isEnabled);
}

function setFocusModeClass(isEnabled) {
  document.documentElement.classList.toggle(FOCUS_MODE_CLASS, isEnabled);
}

function removeIfFound(element) {
  if (element) {
    element.remove();
    return true;
  }
  return false;
}

function removeSidebarEntries(root = document) {
  const guideLinks = root.querySelectorAll(
    [
      "ytd-guide-entry-renderer a",
      "ytd-mini-guide-entry-renderer a",
      "tp-yt-paper-item a"
    ].join(",")
  );

  guideLinks.forEach((link) => {
    const labelText = normalizeText(
      link.getAttribute("title") ||
      link.getAttribute("aria-label") ||
      link.textContent
    );

    const href = link.getAttribute("href") || "";
    const looksBlockedByHref = hrefLooksBlocked(href);

    if (looksBlockedByHref || textMatchesBlockedLabel(labelText)) {
      removeIfFound(
        link.closest("ytd-guide-entry-renderer") ||
        link.closest("ytd-mini-guide-entry-renderer") ||
        link.closest("tp-yt-paper-item")
      );
    }
  });
}

function removeSidebarSections(root = document) {
  const sectionSelectors = [
    "ytd-guide-section-renderer",
    "ytd-mini-guide-renderer"
  ];

  root.querySelectorAll(sectionSelectors.join(",")).forEach((section) => {
    const heading = normalizeText(
      section.querySelector("#guide-section-title, h3, yt-formatted-string")?.textContent ||
      ""
    );

    if (textContainsBlockedSection(heading)) {
      removeIfFound(section);
    }
  });
}

function removeShortsContent(root = document) {
  const directSelectors = [
    "ytd-reel-shelf-renderer",
    "ytd-rich-shelf-renderer[is-shorts]",
    "ytd-guide-entry-renderer a[href^='/shorts']",
    "ytd-mini-guide-entry-renderer a[href^='/shorts']",
    "a[href^='/shorts']",
    "a[href*='/shorts/']"
  ];

  root.querySelectorAll(directSelectors.join(",")).forEach((node) => {
    const removable =
      node.closest("ytd-reel-shelf-renderer") ||
      node.closest("ytd-rich-shelf-renderer") ||
      node.closest("ytd-rich-section-renderer") ||
      node.closest("ytd-rich-item-renderer") ||
      node.closest("ytd-video-renderer") ||
      node.closest("ytd-compact-video-renderer") ||
      node.closest("ytd-grid-video-renderer") ||
      node.closest("ytd-guide-entry-renderer") ||
      node.closest("ytd-mini-guide-entry-renderer") ||
      node;

    removeIfFound(removable);
  });
}

function removeShelvesByHeading(root = document) {
  root.querySelectorAll(
    [
      "ytd-horizontal-card-list-renderer",
      "ytd-rich-section-renderer",
      "ytd-shelf-renderer",
      "ytd-item-section-renderer"
    ].join(",")
  ).forEach((section) => {
    const text = normalizeText(
      section.querySelector("#title, #heading, h2, yt-formatted-string")?.textContent ||
      section.textContent
    );

    if (textContainsBlockedSection(text)) {
      removeIfFound(section);
    }
  });
}

function removePremiumPrompts(root = document) {
  root.querySelectorAll(
    [
      "ytd-popup-container",
      "tp-yt-paper-dialog",
      "ytd-mealbar-promo-renderer",
      "ytd-statement-banner-renderer",
      "ytd-banner-promo-renderer",
      "ytd-guide-entry-renderer",
      "ytd-mini-guide-entry-renderer",
      "ytd-rich-section-renderer",
      "ytd-shelf-renderer",
      "ytd-item-section-renderer"
    ].join(",")
  ).forEach((section) => {
    const text = normalizeText(section.textContent);

    if (text.includes("try premium") || text.includes("youtube premium")) {
      removeIfFound(section);
    }
  });
}

function applyFocusMode(root = document) {
  if (!document.documentElement.classList.contains(FOCUS_MODE_CLASS)) {
    return;
  }

  root.querySelectorAll(
    [
      "ytd-watch-flexy #comments",
      "ytd-watch-flexy ytd-comments",
      "ytd-watch-flexy #secondary",
      "ytd-watch-flexy #related",
      "ytd-watch-flexy ytd-watch-next-secondary-results-renderer",
      "ytd-watch-flexy ytd-compact-autoplay-renderer",
      "ytd-watch-flexy #panels",
      "ytd-watch-flexy ytd-engagement-panel-section-list-renderer",
      "ytd-watch-flexy .ytp-ce-element",
      "ytd-watch-flexy .ytp-ce-covering-overlay",
      "ytd-watch-flexy .ytp-videowall-still",
      "ytd-watch-flexy .ytp-endscreen-content",
      "ytd-watch-flexy .ytp-scroll-min"
    ].join(",")
  ).forEach((element) => {
    element.remove();
  });
}

function applySidebarDropdowns(root = document) {
  const sidebarState = loadSidebarState();

  root.querySelectorAll("ytd-guide-renderer ytd-guide-section-renderer").forEach((section) => {
    const titleElement = section.querySelector("#guide-section-title");
    const title = normalizeText(titleElement?.textContent);

    if (!COLLAPSIBLE_SECTION_TITLES.has(title)) {
      return;
    }

    const headerContainer = titleElement?.closest("#header") || titleElement?.parentElement;

    if (!headerContainer) {
      return;
    }

    section.classList.add("yt-extras-collapsible-guide-section");
    section.dataset.ytExtrasSectionKey = title;

    let toggle = section.querySelector(".yt-extras-guide-toggle");

    if (!toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "yt-extras-guide-toggle";
      toggle.dataset.sectionKey = title;
      toggle.innerHTML = `
        <span class="yt-extras-guide-toggle-label"></span>
        <span class="yt-extras-guide-toggle-chevron" aria-hidden="true"></span>
      `;

      toggle.addEventListener("click", () => {
        const nextCollapsed = section.dataset.ytExtrasCollapsed !== "true";
        section.dataset.ytExtrasCollapsed = String(nextCollapsed);
        sidebarState[title] = nextCollapsed;
        saveSidebarState(sidebarState);
        syncSidebarDropdown(section, headerContainer, title);
      });

      headerContainer.insertAdjacentElement("afterend", toggle);
    }

    section.dataset.ytExtrasCollapsed = String(
      sidebarState[title] !== undefined ? sidebarState[title] : true
    );

    syncSidebarDropdown(section, headerContainer, title);
  });
}

function syncSidebarDropdown(section, headerContainer, title) {
  const collapsed = section.dataset.ytExtrasCollapsed === "true";
  const toggle = section.querySelector(".yt-extras-guide-toggle");
  const label = toggle?.querySelector(".yt-extras-guide-toggle-label");

  if (toggle && label) {
    label.textContent = title === "you" ? "You" : "Subscriptions";
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.classList.toggle("is-collapsed", collapsed);
  }

  headerContainer.style.display = "none";

  Array.from(section.children).forEach((child) => {
    if (child === headerContainer || child === toggle) {
      return;
    }

    child.style.display = collapsed ? "none" : "";
  });
}

function cleanPage(root = document) {
  removeSidebarEntries(root);
  removeSidebarSections(root);
  removeShortsContent(root);
  removeShelvesByHeading(root);
  removePremiumPrompts(root);
  applyFocusMode(root);
  applySidebarDropdowns(root);
}

async function initializeExtension() {
  const [isEnabled, isFocusModeEnabled] = await Promise.all([
    getExtensionEnabled(),
    getFocusModeEnabled()
  ]);

  setEnabledClass(isEnabled);
  setFocusModeClass(isFocusModeEnabled);

  if (!isEnabled) {
    return;
  }

  cleanPage();
}

let scheduled = false;

function scheduleClean(target = document) {
  if (scheduled) {
    return;
  }

  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    if (document.documentElement.classList.contains(ENABLED_CLASS)) {
      cleanPage(target);
    }
  });
}

initializeExtension();

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
      scheduleClean(document);
      return;
    }
  }
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

window.addEventListener("yt-navigate-finish", () => {
  scheduleClean(document);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync") {
    return;
  }

  let shouldReload = false;

  if (changes[EXTENSION_ENABLED_KEY]) {
    const nextValue = changes[EXTENSION_ENABLED_KEY].newValue !== false;
    setEnabledClass(nextValue);
    shouldReload = true;
  }

  if (changes[FOCUS_MODE_ENABLED_KEY]) {
    const nextValue = changes[FOCUS_MODE_ENABLED_KEY].newValue !== false;
    setFocusModeClass(nextValue);
    shouldReload = true;
  }

  if (shouldReload) {
    window.location.reload();
  }
});
