// Background Service Worker (ES Module version)
import { generateMessage } from '../services/ollama-service.js';

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    switch (message.action) {
        case 'START_SCRAPING':
            handleScraping();
            break;
        case 'START_SCREENSHOTS':
            handleScreenshots();
            break;
        case 'GENERATE_AI_MESSAGES':
            handleAIGeneration();
            break;
    }
    return true;
});

// ... handleScraping and handleScreenshots remain mostly same but move within this scope ...

async function handleScraping() {
    const { leads } = await chrome.storage.local.get('leads');
    if (!leads) return;

    for (let i = 0; i < leads.length; i++) {
        const lead = leads[i];
        const url = lead.website || lead.url;
        
        updateProgress('Enrichissement via scraping...', i + 1, leads.length);

        if (url) {
            try {
                const tab = await chrome.tabs.create({ url, active: false });
                await new Promise(r => setTimeout(r, 4000));
                
                const results = await chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    files: ['content/scraper.js']
                });

                if (results && results[0]) {
                    leads[i] = { ...lead, ...results[0].result };
                }
                await chrome.tabs.remove(tab.id);
            } catch (e) { console.error(e); }
        }
        await chrome.storage.local.set({ leads });
        await new Promise(r => setTimeout(r, 1000));
    }
    chrome.runtime.sendMessage({ type: 'PROCESS_COMPLETE' });
}

async function handleScreenshots() {
    const { leads } = await chrome.storage.local.get('leads');
    if (!leads) return;

    for (let i = 0; i < leads.length; i++) {
        const lead = leads[i];
        updateProgress('Capture des preuves visuelles...', i + 1, leads.length);

        const companyName = lead.name || lead.title;
        const query = encodeURIComponent(`${companyName} reviews google maps`);
        const mapUrl = `https://www.google.com/maps/search/${query}`;

        try {
            const tab = await chrome.tabs.create({ url: mapUrl, active: true });
            await new Promise(r => setTimeout(r, 5000));
            const screenshot = await chrome.tabs.captureVisibleTab(null, { format: 'png' });
            leads[i].screenshotMaps = screenshot;
            await chrome.tabs.remove(tab.id);
        } catch (e) { console.error(e); }
        await chrome.storage.local.set({ leads });
    }
    chrome.runtime.sendMessage({ type: 'PROCESS_COMPLETE' });
}

async function handleAIGeneration() {
    const { leads } = await chrome.storage.local.get('leads');
    if (!leads) return;

    for (let i = 0; i < leads.length; i++) {
        const lead = leads[i];
        updateProgress('Génération avec Ollama...', i + 1, leads.length);

        try {
            const message = await generateMessage(lead);
            leads[i].personalizedMessage = message;
        } catch (e) {
            console.error('AI Generation error:', e);
            leads[i].personalizedMessage = "Erreur de génération.";
        }

        await chrome.storage.local.set({ leads });
    }
    chrome.runtime.sendMessage({ type: 'PROCESS_COMPLETE' });
}

function updateProgress(status, current, total) {
    const percent = Math.round((current / total) * 100);
    chrome.runtime.sendMessage({
        type: 'PROGRESS_UPDATE',
        status,
        percent,
        current,
        total
    });
}
