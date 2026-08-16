(() => {
  "use strict";

  const KEY = "aiOverviewHideEnabled";

  // CSS is scoped under html.ai-overview-hide so we can toggle on/off.
  // Covers known Google containers plus structural fallbacks (the "Learn more"
  // link Google puts in every AI Overview).
  const CSS = `
html.ai-overview-hide .YzCcne,
html.ai-overview-hide div[data-ai-answer-content],
html.ai-overview-hide #m-x-content,
html.ai-overview-hide div:has(> #m-x-content),
html.ai-overview-hide #rcnt div:has(a[href^="https://support.google.com/websearch?p=ai_overviews"]),
html.ai-overview-hide #center_col div:has(a[href^="https://support.google.com/websearch?p=ai_overviews"]) {
  display: none !important;
}`;

  const style = document.createElement("style");
  style.id = "ai-overview-hide-css";
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);

  let enabled = true;
  let scanQueued = false;
  const hidden = new WeakSet();

  const isAiHeading = (text) => /^AI Overview/i.test(text);

  function hide(el) {
    if (!el || hidden.has(el)) return;
    hidden.add(el);
    el.style.setProperty("display", "none", "important");
  }

  // Walk up from the "AI Overview" heading to the container that holds it,
  // stopping at the search-results boundary so organic results are untouched.
  function findContainer(node) {
    let el = node;
    let guard = 0;
    while (el && el.parentElement && guard++ < 10) {
      if (el.matches("div[data-ai-answer-content], #m-x-content")) return el;
      const parent = el.parentElement;
      if (
        parent.id === "search" ||
        parent.id === "rcnt" ||
        parent.getAttribute("role") === "main"
      ) {
        return el;
      }
      el = parent;
    }
    return node;
  }

  function scan() {
    if (!enabled || !document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const t = node.textContent.trim();
        if (t.length > 60) return NodeFilter.FILTER_REJECT;
        return isAiHeading(t) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      },
    });
    while (walker.nextNode()) {
      hide(findContainer(walker.currentNode.parentElement));
    }
  }

  function applyState() {
    document.documentElement.classList.toggle("ai-overview-hide", enabled);
    if (enabled) scan();
  }

  // Google streams the AI Overview in dynamically, so watch for new nodes.
  const observer = new MutationObserver(() => {
    if (!enabled || scanQueued) return;
    scanQueued = true;
    requestAnimationFrame(() => {
      scanQueued = false;
      scan();
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  if (chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(KEY, (r) => {
      enabled = r[KEY] !== false;
      applyState();
    });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "sync" && changes[KEY]) {
        enabled = changes[KEY].newValue !== false;
        applyState();
      }
    });
  } else {
    applyState();
  }

  document.addEventListener("DOMContentLoaded", scan);
})();
