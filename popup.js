const KEY = "aiOverviewHideEnabled";
const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function setStatus(enabled) {
  status.textContent = enabled
    ? "On — AI Overview is hidden"
    : "Off — AI Overview is visible";
}

chrome.storage.sync.get(KEY, (r) => {
  const enabled = r[KEY] !== false;
  toggle.checked = enabled;
  setStatus(enabled);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ [KEY]: enabled });
  setStatus(enabled);
});
