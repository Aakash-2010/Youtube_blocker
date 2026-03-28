# YouTube Extras Blocker

A lightweight Manifest V3 browser extension that removes distracting YouTube UI elements and adds a cleaner viewing experience.

It is built for Chromium-based browsers and works by injecting a content script and stylesheet on YouTube pages.

## What It Does

This extension currently supports:

- Hiding `Shorts` shelves and Shorts links
- Removing the `Shorts` item from the left sidebar
- Removing the `Explore` section from the sidebar
- Removing the `More from YouTube` section from the sidebar
- Removing `YouTube Playables` shelves and game promos
- Removing common `Try Premium` and `YouTube Premium` promotions
- Adding collapsible sidebar controls for `You` and `Subscriptions`
- Hiding watch-page distractions through `Focus mode`
- Providing popup controls so features can be turned on or off without editing code

## Popup Controls

The extension popup currently includes:

- `Enable blocker`
  Turns the extension on or off globally.
- `Focus mode`
  Controls whether YouTube watch pages hide comments, related videos, autoplay surfaces, end-screen cards, and similar engagement panels.

## Focus Mode

When `Focus mode` is enabled, the extension hides common watch-page distractions such as:

- Comments
- Related videos
- Autoplay modules
- End-screen cards and video walls
- Extra engagement panels on watch pages

If you want the core blocker but still want comments and recommendations visible, leave the main blocker enabled and turn `Focus mode` off in the popup.

## Supported Browsers

This project is designed for Chromium-based browsers that support Manifest V3, including:

- Google Chrome
- Microsoft Edge
- Brave
- Opera
- Arc

It may also work in other Chromium browsers with similar extension support.

## Installation

### Chrome

1. Open `chrome://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this folder:

   `C:\Personal\Code practice\Youtube_blocker`

### Microsoft Edge

1. Open `edge://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this folder:

   `C:\Personal\Code practice\Youtube_blocker`

### Brave

1. Open `brave://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this folder:

   `C:\Personal\Code practice\Youtube_blocker`

### Opera

1. Open `opera://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this folder:

   `C:\Personal\Code practice\Youtube_blocker`

## How To Use

1. Load the extension in your browser.
2. Open YouTube.
3. Click the extension icon in the browser toolbar.
4. Use the popup toggles to enable or disable the blocker.
5. Use the `Focus mode` toggle to hide or restore comments, related videos, autoplay, and end-screen elements.
6. Refresh YouTube if the page does not update immediately.

## Project Structure

- `manifest.json`
  Manifest V3 config, permissions, popup registration, and content script injection.
- `content.js`
  Main DOM cleanup logic for YouTube pages.
- `styles.css`
  CSS-based hiding for supported YouTube surfaces.
- `popup.html`
  Popup layout shown when clicking the extension icon.
- `popup.css`
  Popup styling.
- `popup.js`
  Popup toggle logic using `chrome.storage.sync`.
- `README.md`
  Project documentation.

## Permissions

The extension uses:

- `storage`
  Saves popup toggle state such as whether the blocker and focus mode are enabled.
- `tabs`
  Supports tab-related extension behavior when toggles change.
- YouTube host permissions
  Allows the extension to run on `youtube.com` pages.

## Notes

- YouTube changes its DOM structure frequently, so some selectors may need updates over time.
- This extension is currently built as an unpacked developer extension, not a Chrome Web Store package.
- The extension does not use a background service worker right now.
- The extension is focused on YouTube UI cleanup and does not collect user data.

## Reloading After Changes

If you edit the extension files:

1. Open your browser's extensions page
2. Find `YouTube Extras Blocker`
3. Click `Reload`
4. Refresh any open YouTube tabs

## Customization Ideas

Possible next improvements:

- Add per-feature toggles for Shorts, Premium promos, Playables, and sidebar cleanup
- Add a dedicated options page
- Add custom extension icons
- Add export/import support for settings
- Add per-page rules for Home, Watch, Shorts, and channel pages

## Local Path

Current project folder:

`C:\Personal\Code practice\Youtube_blocker`
