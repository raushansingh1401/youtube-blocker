document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("toggleBlock");

    // Load saved state
    chrome.storage.sync.get("blockRecommended", (data) => {
        toggle.checked = data.blockRecommended || false;
    });

    // Save new state when toggled
    toggle.addEventListener("change", () => {
        chrome.storage.sync.set({ blockRecommended: toggle.checked });
    });
});
