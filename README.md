# AI-Overview-Hide

A simple Chrome extension that hides Google's **AI Overview** from search results using `display: none`.

> This AI takes the blogger jobs, and now I take the AI jobs.

## How it works

- Injects CSS rules (`display: none !important`) scoped under `html.ai-overview-hide` targeting Google's known AI Overview containers (`.YzCcne`, `div[data-ai-answer-content]`, `#m-x-content`, and structural fallbacks for the "Learn more" link).
- A MutationObserver-based DOM scanner finds the "AI Overview" heading text and hides its container, catching the block even as Google streams it in dynamically.
- Popup toggle to turn hiding on/off (stored in `chrome.storage.sync`).

## Install

1. Open `chrome://extensions`
2. Turn on **Developer mode** (top-right)
3. Click **Load unpacked**
4. Select the project folder
5. Search on Google — AI Overview is gone

## Project Structure

```
AI-Overview-Hide/
├── icons/
│   ├── icon16.png        # 16x16 toolbar icon
│   ├── icon32.png        # 32x32 icon
│   ├── icon48.png        # 48x48 icon
│   ├── icon128.png       # 128x128 store icon
│   └── icon.png          # original artwork
├── off.png               # toggle "off" image
├── on.png                # toggle "on" image
├── manifest.json         # Manifest V3 configuration
├── content.js            # CSS injection + DOM scanner
├── popup.html            # popup layout
├── popup.js              # popup toggle logic
├── popup.css             # popup styles
├── README.md             # this file
└── .gitignore
```

| File | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3 configuration |
| `content.js` | CSS injection + DOM scanner |
| `popup.html` / `popup.js` / `popup.css` | On/off toggle popup |
| `icons/icon*.png` | Extension icons |
| `on.png` / `off.png` | Toggle images |

## Note

Google frequently changes the DOM structure of the AI Overview. If it stops working, inspect the AI Overview element in DevTools and add its current class/ID to the selector list in `content.js`.
