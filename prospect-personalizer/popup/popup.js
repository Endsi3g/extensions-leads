// State Management
let leads = [];
let currentStep = 'upload';

// UI Elements
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadSection = document.getElementById('upload-section');
const progressSection = document.getElementById('progress-section');
const actionSection = document.getElementById('action-section');
const statusText = document.getElementById('status-text');
const progressCount = document.getElementById('progress-count');
const progressFill = document.getElementById('progress-fill');
const btnDownload = document.getElementById('btn-download');

// Event Listeners
dropZone.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = 'var(--primary)';
});

dropZone.addEventListener('dragleave', () => {
    dropZone.style.borderColor = 'var(--border)';
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
});

async function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) processFile(file);
}

async function processFile(file) {
    showSection('progress');
    statusText.innerText = 'Lecture du fichier...';
    
    try {
        const text = await file.text();
        if (file.name.endsWith('.csv')) {
            leads = parseCSV(text);
        } else {
            leads = JSON.parse(text);
        }

        if (!Array.isArray(leads)) {
            // Handle single object from Apify
            leads = [leads];
        }

        statusText.innerText = `${leads.length} leads importés avec succès.`;
        updateProgress(100, leads.length, leads.length);
        
        setTimeout(() => {
            showSection('action');
            btnDownload.disabled = false;
        }, 800);

        // Store leads in local storage
        chrome.storage.local.set({ leads });

    } catch (error) {
        console.error('Error parsing file:', error);
        statusText.innerText = 'Erreur lors de la lecture du fichier.';
        showSection('upload');
    }
}

function parseCSV(text) {
    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
        const obj = {};
        headers.forEach((header, i) => {
            obj[header] = values[i] || '';
        });
        return obj;
    });
}

function showSection(sectionId) {
    [uploadSection, progressSection, actionSection].forEach(s => s.classList.add('hidden'));
    document.getElementById(`${sectionId}-section`).classList.remove('hidden');
}

function updateProgress(percent, current, total) {
    progressFill.style.width = `${percent}%`;
    progressCount.innerText = `${current}/${total}`;
}

// Action Buttons
document.getElementById('btn-scrape').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'START_SCRAPING' });
    statusText.innerText = 'Scraping en cours...';
    showSection('progress');
});

document.getElementById('btn-screenshots').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'START_SCREENSHOTS' });
    statusText.innerText = 'Capture des preuves en cours...';
    showSection('progress');
});

document.getElementById('btn-generate').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'GENERATE_AI_MESSAGES' });
    statusText.innerText = 'Génération IA en cours...';
    showSection('progress');
});

// Listen for background updates
chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === 'PROGRESS_UPDATE') {
        updateProgress(msg.percent, msg.current, msg.total);
        statusText.innerText = msg.status;
        refreshLeads(); // On rafraîchit la liste pendant la progression
    }
    if (msg.type === 'PROCESS_COMPLETE') {
        showSection('action');
        btnDownload.disabled = false;
        refreshLeads();
    }
});

async function refreshLeads() {
    const { leads: updatedLeads } = await chrome.storage.local.get('leads');
    if (updatedLeads) {
        leads = updatedLeads;
        renderLeadsList();
    }
}

function renderLeadsList() {
    const container = document.getElementById('leads-list');
    if (!container) return;

    container.innerHTML = leads.map(lead => `
        <div class="lead-item">
            <div class="lead-info">
                <p class="lead-name">${lead.name || lead['Nom de leurs compagnies'] || 'Inconnu'}</p>
                <span class="lead-meta mono">${lead.website || lead['Site Web '] || 'Pas de site'}</span>
            </div>
            <div class="lead-badges">
                ${lead.services ? '<span class="badge badge-scrape">Scrapé</span>' : ''}
                ${lead.screenshotMaps ? '<span class="badge badge-proof">Preuve</span>' : ''}
                ${lead.personalizedMessage ? '<span class="badge badge-ai">IA</span>' : ''}
            </div>
        </div>
    `).join('');
}
