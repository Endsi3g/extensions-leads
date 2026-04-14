<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# aqide moi a planifier afin de créer une extension chrome qui me permettera de pourvoir fournir un csv complet ou des jsons file venant de  apify afin d'analyse et créer des messages ultra personnalisées en scrapant d'abord les entreprises trouver

Voici un plan structuré pour créer ton extension Chrome qui traite les CSV/JSON d'Apify (typiquement des leads d'entreprises de Google Maps), scrape les sites des entreprises pour enrichir les données, et génère des messages ultra-personnalisés pour ta prospection chez Uprising Studio.[^1][^2]

Ce workflow s'intègre parfaitement à ton "Sales OS" open-source gratuit, en backend frontend Next.js avec Apify + Gmail.[^3]

## Architecture Globale

Utilise Manifest V3 (obligatoire depuis 2024) avec un popup pour l'upload, un service worker pour le processing asynchrone, et des content scripts pour le scraping.[^2][^4]

- **Popup (HTML/JS/CSS)**: Interface pour uploader CSV/JSON d'Apify, lancer l'analyse.
- **Background Service Worker (background.js)**: Parse fichiers, stocke en chrome.storage.local, orchestre scraping et IA.
- **Content Scripts**: Injectés sur sites cibles pour extraire infos (ex: services, équipe, actualités).
- **Offscreen Document**: Pour scraping headless complexe sans perturber l'utilisateur (DOM APIs non dispo en service worker).[^5]

Permissions clés dans manifest.json: "storage", "activeTab", "offscreen", "scripting", "downloads".[^6][^2]

## Étape 1: Setup Initial

Crée un dossier extension avec ces fichiers de base.[^2]

```
manifest.json:
{
  "manifest_version": 3,
  "name": "Prospect Personalizer Uprising",
  "version": "1.0",
  "permissions": ["storage", "offscreen", "scripting", "activeTab", "downloads"],
  "action": { "default_popup": "popup.html" },
  "background": { "service_worker": "background.js" },
  "content_scripts": [{ "matches": ["<all_urls>"], "js": ["content.js"] }],
  "web_accessible_resources": [{ "resources": ["offscreen.html"] }]
}
```

Charge en dev: chrome://extensions/ > Mode dev > Charger l'extension non empaquetée.[^2]

## Étape 2: Upload et Parse CSV/JSON

Dans popup.html, ajoute un input file drag-drop. Parse avec FileReader API.[^7][^8]

Exemple JS popup:

```js
document.getElementById('upload').addEventListener('change', async (e) => {
  const file = e.target.files[^0];
  const text = await file.text();
  let leads;
  if (file.name.endsWith('.csv')) {
    // PapaParse ou split simple
    leads = parseCSV(text);
  } else {
    leads = JSON.parse(text);  // Apify JSON array
  }
  chrome.storage.local.set({ leads });
  chrome.runtime.sendMessage({ action: 'processLeads' });
});
```

Stocke en chrome.storage.local (SQLite interne, persistant).[^9]

## Étape 3: Scraping Entreprises

Pour chaque lead (ex: {name: "Café XYZ", url: "cafexyz.com"}), va sur l'URL via content script ou offscreen.[^10][^5]

- Background.js lance chrome.offscreen.createDocument({url: 'offscreen.html', reasons: ['DOM_PARSER']}) pour charger page invisible.
- Content script extrait: titre, meta desc, services (selectors CSS comme '.service', h2), équipe ('.team'), news.
- Exemple content.js:

```js
chrome.runtime.onMessage.addListener((req) => {
  if (req.action === 'scrape') {
    const data = {
      title: document.title,
      services: Array.from(document.querySelectorAll('.service')).map(el => el.textContent),
      // Ajoute IA locale via Ollama worker si besoin
    };
    chrome.runtime.sendMessage({ scraped: data });
  }
});
```

Gère anti-bot: delays, user-agent. Respecte robots.txt.[^11]

## Étape 4: Génération Messages Personnalisés

Post-scraping, enrichis leads: {lead + scraped}. Utilise IA gratuite (Gemini API gratuit, ou Ollama local via extension).[^3]

Prompt exemple:

```
Génère email cold ultra-personnalisé pour Uprising Studio (Trifecta: site Framer, contenu auto, cold calls, AI receptionist).
Lead: [nom entreprise], site: [url], services: [scraped services], actu: [news].
Ton: Québec local, focus ROI agency.
```

Intègre à ton backend Next.js via fetch() pour Ollama/Gemini. Stocke résultats, download CSV enrichi ou messages prêts Gmail.[^1]

## Stack et Outils Recommandés

| Composant | Outil/Tech | Pourquoi |
| :-- | :-- | :-- |
| Parse CSV/JSON | PapaParse + native JSON.parse | Rapide, offline [^8][^12] |
| Stockage | chrome.storage.local | Persistant, quota 5MB+ [^9] |
| Scraping | Content scripts + Offscreen | Manifest V3 compliant [^5] |
| IA Perso | Gemini free tier / Ollama | Aligné à ton stack, gratuit [^13] |
| UI | Tailwind CSS popup | Épuré, comme Framer [^14] |

## Roadmap Développement (5-10h)

1. Setup manifest + popup upload (1h).[^2]
2. Parse/stockage leads (1h).
3. Scraping basique 1 site (2h).[^10]
4. IA messages + download (2h).
5. Batch processing + erreurs (2h).
6. Test sur Apify exports Google Maps (leads Québec PME).[^3]
7. Polish: progress bar, templates Uprising.

Repo boilerplate: clone https://github.com/alejandro-ao/chrome-extension-boilerplate et adapte.[^15]

Besoin de code complet pour une étape ou intégration Ollama? Dis-moi!
<span style="display:none">[^16][^17][^18][^19][^20][^21][^22][^23]</span>

<div align="center">⁂</div>

[^1]: https://www.perplexity.ai/search/749184ac-8c8b-44b4-a317-240756c0fe42

[^2]: https://dev.to/azadshukor/simplest-chrome-extension-tutorial-for-2024-using-manifest-v3-h3m

[^3]: https://www.perplexity.ai/search/0f18e03f-4985-451f-9f8d-5d1f4164cec8

[^4]: https://codimite.ai/blog/service-workers-in-chrome-extensions-mv3-powering-background-functionality/

[^5]: https://developer.chrome.com/blog/Offscreen-Documents-in-Manifest-v3

[^6]: https://github.com/w3c/webextensions/issues/170

[^7]: https://dev.to/aussieguy/reading-files-in-a-chrome-extension--2c03

[^8]: https://github.com/rahmanda/mercury

[^9]: https://stackoverflow.com/questions/17774857/where-is-chrome-extensions-chrome-storage-local-data-saved

[^10]: https://github.com/syntithenai/chromescrape

[^11]: https://outscraper.com/chrome-extensions-web-scraping-guide/

[^12]: https://chromewebstore.google.com/detail/csv-⇄-json-converter/hlnlahkmfhmlikmgfeimfbmdgompdobo

[^13]: https://www.perplexity.ai/search/b8397358-92cf-4e64-a6e3-9fee902d38d1

[^14]: https://www.perplexity.ai/search/3802ea1a-5dbf-4016-a16f-e67f8608b768

[^15]: https://www.youtube.com/watch?v=nviEA5chYA8

[^16]: https://chromewebstore.google.com/detail/json-viewer/aimiinbnnkboelefkjlenlgimcabobli

[^17]: https://apify.com/automation-lab/json-csv-converter

[^18]: https://www.youtube.com/watch?v=CmU_xwwYLDc

[^19]: https://stackoverflow.com/questions/76268275/clean-way-to-scrape-web-pages-from-manifest-v3-chrome-extension

[^20]: https://zapier.com/apps/apify/integrations/zapier-chrome-extension

[^21]: https://polymorphiclabs.io/posts-output/2021-02-27-convert-json-to-csv-chrome-extension/

[^22]: https://apify.com/cyberfly/chrome-extensions

[^23]: https://www.webtable.app/blogs/best-web-scraping-chrome-extensions-2025

