// Offscreen Document Script
// Used for DOM parsing that doesn't work in Service Workers

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.target !== 'offscreen') return;

    if (message.action === 'PARSE_DOM') {
        const parser = new DOMParser();
        const doc = parser.parseFromString(message.html, 'text/html');
        // Perform complex parsing here if needed
        sendResponse({ success: true });
    }
});
