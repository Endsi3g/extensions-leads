# Prospect Personalizer 🚀

[![Powered by Uprising Studio](https://img.shields.io/badge/Powered_by-Uprising_Studio-2563eb?style=for-the-badge)](https://uprisingstudio.dev)

**Prospect Personalizer** est une extension Chrome (Manifest V3) conçue pour transformer la prospection à froid (cold outreach) en une expérience automatisée et ultra-personnalisée. 

Elle permet d'enrichir les listes de leads extraites via Apify (Google Maps) en scrapant les sites web des entreprises, en capturant des preuves visuelles et en générant des messages personnalisés via une IA locale.

## ✨ Fonctionnalités

- 📥 **Import intelligent** : Supporte les fichiers CSV et JSON exportés de Google Maps via Apify.
- 🔍 **Scraping de site web** : Analyse automatiquement le contenu des sites des prospects (meta-descriptions, services, etc.).
- 📸 **Captures d'écran Automatiques** : Capture les preuves visuelles des avis Google Maps pour renforcer la crédibilité.
- 🪄 **IA Locale (Ollama)** : Génère des messages d'approche personnalisés en utilisant Llama 3 localement (confidentialité totale, pas de frais d'API).
- 📦 **Export ZIP complet** : Téléchargez un pack contenant le CSV enrichi et toutes les captures d'écran.

## 🛠️ Installation

1. Clonez ce dépôt.
2. Allez sur `chrome://extensions`.
3. Activez le **Mode développeur**.
4. Cliquez sur **Charger l'extension non empaquetée** et sélectionnez le dossier `prospect-personalizer`.

### Pré-requis pour l'IA
- Installez [Ollama](https://ollama.com).
- Lancez le modèle Llama 3 : `ollama run llama3`.

## 🎨 Design (Taste-Skill)
Le design suit les principes du "Taste-Skill" pour offrir une expérience premium :
- Typographie `Outfit`.
- Interface "Soft UI" avec effets "Liquid Glass".
- Interactions basées sur la physique.

## 🛠️ Dépannage (Outil CLI Claude Code)

Si vous rencontrez l'erreur "claude : Le terme 'claude' n'est pas reconnu", cela signifie que le dossier des binaires locaux n'est pas dans votre PATH.

**Solution (Windows) :**
1. Ouvrez les **Propriétés Système** → **Variables d'environnement**.
2. Dans **Variables utilisateur**, sélectionnez **Path** et cliquez sur **Modifier**.
3. Cliquez sur **Nouveau** et ajoutez : `C:\Users\Kael\.local\bin`.
4. Redémarrez votre terminal.

## 📄 Licence
Propriété de **Uprising Studio**.

---
*Créé avec passion pour scaler vos opérations de prospection.*
