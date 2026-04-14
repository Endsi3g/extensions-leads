// Enhanced Export logic (CSV + screenshots in ZIP)

document.getElementById('btn-download').addEventListener('click', async () => {
    const { leads } = await chrome.storage.local.get('leads');
    if (!leads || leads.length === 0) {
        alert("Aucun lead à exporter.");
        return;
    }

    try {
        statusText.innerText = 'Préparation du pack ZIP...';
        const zip = new JSZip();
        
        // 1. Create CSV
        const csvContent = convertToCSV(leads);
        zip.file("leads_enrichis.csv", csvContent);

        // 2. Add screenshots
        const imgFolder = zip.folder("screenshots");
        let hasImages = false;
        leads.forEach((lead, index) => {
            if (lead.screenshotMaps && lead.screenshotMaps.includes('base64,')) {
                const base64Data = lead.screenshotMaps.split('base64,')[1];
                imgFolder.file(`${lead.name || index}_maps.png`, base64Data, {base64: true});
                hasImages = true;
            }
        });

        if (!hasImages) {
            console.warn("Aucune capture d'écran trouvée pour l'export.");
        }

        // 3. Generate ZIP and download
        const content = await zip.generateAsync({type: "blob"});
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = `prospects_export_${new Date().getTime()}.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        statusText.innerText = 'Export terminé !';
    } catch (error) {
        console.error('Export Error:', error);
        alert("Erreur lors de la création du ZIP : " + error.message);
    }
});

function convertToCSV(data) {
    if (data.length === 0) return '';
    const headers = Object.keys(data[0]).filter(k => k !== 'screenshotMaps' && k !== 'screenshotSocial');
    const rows = data.map(row => {
        return headers.map(header => {
            const val = row[header] || '';
            const stringVal = Array.isArray(val) ? val.join('|') : String(val);
            return `"${stringVal.replace(/"/g, '""')}"`;
        }).join(',');
    });
    return [headers.join(','), ...rows].join('\n');
}
