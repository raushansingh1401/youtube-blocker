// Function to hide or show recommendations
function toggleRecommended(hide) {
    const selectors = [
        // Homepage video grid
        "ytd-browse[page-subtype='home'] #contents",
        // Sidebar "Up next"
        "#secondary",
        "ytd-watch-next-secondary-results-renderer",
        // "Recommended for you" sections
        "ytd-shelf-renderer.style-scope.ytd-browse"
    ];

    selectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(sec => {
            sec.style.display = hide ? "none" : "";
        });
    });
}

// Apply settings initially
chrome.storage.sync.get("blockRecommended", (data) => {
    toggleRecommended(data.blockRecommended);

    // Observe for changes in the DOM (YouTube is a single-page app)
    const observer = new MutationObserver(() => {
        toggleRecommended(data.blockRecommended);
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});

// Listen for toggle changes
chrome.storage.onChanged.addListener((changes) => {
    if (changes.blockRecommended) {
        toggleRecommended(changes.blockRecommended.newValue);
    }
});
