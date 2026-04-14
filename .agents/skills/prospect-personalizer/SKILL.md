---
name: prospect-personalizer
description: Helps manage the Prospect Personalizer lead enrichment workflow. Use when analyzing leads, scraping sites, and generating personalized messages for Uprising Studio.
---

# Prospect Personalizer Skill

This skill provides the logic and instructions for managing the lead enrichment cycle for Uprising Studio prospects.

## When to use this skill

- Use when auditing a list of LinkedIn/Google Maps leads.
- Use when you need to research a company's services to write a cold outreach message.
- Use when coordinating the Chrome extension tasks (scraping, screenshots, AI generation).

## Workflow Guidelines

1. **Lead Import**: Parse CSV/JSON files from Apify. Ensure fields like `name`, `website`, and `city` are present.
2. **Context Enrichment**:
    - Scrape the company website for "Trifecta" signals (Framer site, automated content, cold call readiness).
    - Identify key services and "About Us" information.
3. **Visual Proof**:
    - Capture Google Maps reviews as social proof.
    - Check social media (FB, LinkedIn, IG) for recent activity or style.
4. **Message Generation**:
    - Use the "ROI focus" and "Trifecta" value proposition.
    - Tone: Quebec local/professional, results-oriented.
    - Reference specific findings from the scraping step.

## Integration with Ollama

When generating messages, use the local Ollama instance (port 11434).
- Preferred Models: `llama3`, `mistral`, or `command-r`.
- System Prompt: "You are a senior sales copywriter for Uprising Studio, experts in AI-driven lead generation and high-ROI conversion."
