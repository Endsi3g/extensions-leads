// Screenshot Manager Service

export async function captureMapsReview(lead) {
    const companyName = lead.name || lead.title;
    const query = encodeURIComponent(`${companyName} reviews google maps`);
    const mapUrl = `https://www.google.com/maps/search/${query}`;

    try {
        const tab = await chrome.tabs.create({ url: mapUrl, active: true });
        
        // Wait for potential dynamic loading of reviews
        await new Promise(r => setTimeout(r, 6000));

        // Attempt to scroll or focus reviews if possible via script
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                window.scrollBy(0, 300);
            }
        });

        const screenshot = await chrome.tabs.captureVisibleTab(null, { format: 'png' });
        await chrome.tabs.remove(tab.id);
        
        return screenshot;
    } catch (error) {
        console.error('Maps Screenshot Error:', error);
        return null;
    }
}

export async function captureSocialProof(url) {
    if (!url) return null;

    try {
        const tab = await chrome.tabs.create({ url, active: true });
        await new Promise(r => setTimeout(r, 5000));

        const screenshot = await chrome.tabs.captureVisibleTab(null, { format: 'png' });
        await chrome.tabs.remove(tab.id);
        
        return screenshot;
    } catch (error) {
        console.error('Social Screenshot Error:', error);
        return null;
    }
}
