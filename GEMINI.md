# Project Intelligence: Prospect Personalizer

## Component Map
- `prospect-personalizer/`: The Chrome Extension source.
  - `popup/`: UI and interaction logic.
  - `background/`: Orchestrator (scraping, screenshots, AI generation).
  - `services/`: Clean API integrations (Ollama).
  - `assets/`: Extensions icons and branding.
- `landing-page/`: Landing page located at root (`index.html`, `index.css`).

## Design Tokens (Taste-Skill Compliant)
- **Palette**: Zinc-950, Slate-600, Electric Blue (#2563eb).
- **Typography**: Outfit (Sans), JetBrains Mono (Technical).
- **Aesthetic**: Soft UI / Liquid Glass. 1px inner borders with backdrop-blur.

## Development Patterns
- **IA Locale**: Local LLM integration using Ollama (`llama3`). Endpoint: `http://localhost:11434`.
- **Scraping**: Uses Chrome Offscreen Documents for heavy tasks.
- **Async Workflow**: Message-based progress updates from Service Worker to Popup.

## Skills Local
- `internal_skills/taste-skill/`: Design principles for premium frontend generation.
