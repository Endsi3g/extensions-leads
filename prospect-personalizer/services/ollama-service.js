// Ollama API Integration Service

const OLLAMA_URL = 'http://localhost:11434/api/generate';
const DEFAULT_MODEL = 'llama3';

export async function generateMessage(lead) {
    const prompt = `Génère un email de prospection ultra-personnalisé pour Uprising Studio.
Lead: ${lead.name}
Site: ${lead.title}
Services détectés: ${lead.services?.join(', ') || 'Non spécifié'}
Description: ${lead.metaDescription}

Ton: Professionnel, focus ROI, local Québecois.
Proposition de valeur: Trifecta (site Framer, contenu auto, cold calls).
Référence visuelle: Mentionne que nous avons vu leurs reviews sur Maps.

Message:`;

    try {
        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: DEFAULT_MODEL,
                prompt: prompt,
                stream: false
            })
        });

        if (!response.ok) throw new Error(`Ollama error: ${response.statusText}`);

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error('Ollama Generation Error:', error);
        return `Désolé, impossible de générer le message pour le moment (Assurez-vous qu'Ollama est lancé sur le port 11434).`;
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
