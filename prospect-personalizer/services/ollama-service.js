// Ollama API Integration Service

const OLLAMA_URL = 'http://localhost:11434/api/generate';
const DEFAULT_MODEL = 'llama3';

export async function generateMessage(lead) {
    const prompt = `Génère un email de prospection ultra-personnalisé pour Uprising Studio.
Lead: ${lead.name || lead['Nom de leurs compagnies']}
Site: ${lead.website || lead['Site Web ']}
Services détectés: ${lead.services?.join(', ') || 'Paysagisme et entretien'}
Description: ${lead.metaDescription || 'Entreprise locale de confiance'}

Ton: Professionnel, focus ROI, local Québecois.
Proposition de valeur: Trifecta (site Framer, contenu auto, cold calls).
Référence visuelle: Mentionne que nous avons vu leurs reviews sur Maps.

Message:`;

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: DEFAULT_MODEL,
                prompt: prompt,
                stream: false
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) throw new Error(`Ollama error: ${response.statusText}`);

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error('Ollama Generation Error:', error);
        if (error.name === 'AbortError') return "L'IA a mis trop de temps à répondre (Time-out).";
        return `Erreur IA : Assurez-vous qu'Ollama est lancé et que le modèle 'llama3' est installé.`;
    }
}

// In case we want to use the chat API (better for instructions)
async function generateChatMessage(lead) {
    const systemPrompt = "Tu es un copywriter senior chez Uprising Studio. Nous aidons les entreprises à scaler avec notre système Trifecta (Framer, Contenu AI, Cold Calls). Ton ton est direct, professionnel et québécois.";
    const userPrompt = `Rédige un message pour ${lead.name}.\nServices: ${lead.services?.join(', ')}\nContext: ${lead.metaDescription}\n\nSois concis et percutant.`;

    try {
        const response = await fetch('http://localhost:11434/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: DEFAULT_MODEL,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                stream: false
            })
        });

        const data = await response.json();
        return data.message.content;
    } catch (error) {
        console.error('Ollama Chat Error:', error);
        return null;
    }
}
