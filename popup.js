const KEY = "aiOverviewHideEnabled";
const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function setStatus(enabled) {
  toggle.src = enabled ? "on.png" : "off.png";
  toggle.alt = enabled ? "On" : "Off";
  status.textContent = enabled
    ? "On — AI Overview is hidden"
    : "Off — AI Overview is visible";
}

chrome.storage.sync.get(KEY, (r) => {
  setStatus(r[KEY] !== false);
});

toggle.addEventListener("click", () => {
  const enabled = toggle.src.includes("on.png") ? false : true;
  chrome.storage.sync.set({ [KEY]: enabled });
  setStatus(enabled);
});
