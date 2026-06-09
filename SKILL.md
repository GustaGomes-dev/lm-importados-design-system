---
name: lm-importados-design
description: Use this skill to generate well-branded interfaces and assets for LM Importados (premium original Arabic perfumes, Brazil), for production or throwaway prototypes/mocks. Contains the brand's design guidelines, colors, type, fonts, assets, and a full storefront UI kit for prototyping mobile-first, high-conversion e-commerce.
user-invocable: true
---

# LM Importados — Design Skill

LM Importados sells **original Arabic perfumes** (Lattafa, Armaf, French Avenue) in Brazil with an *accessible-luxury* positioning: designer-level performance and presence for a fraction of the price. The aesthetic is **"oud and gold"** — warm near-black backgrounds, antique gold (`#d6b25e`), champagne text, moody product photography, and a high-conversion, mobile-first commercial tone in Brazilian Portuguese.

## How to use this skill
1. **Read `readme.md` first** — it holds the full brand context, CONTENT FUNDAMENTALS (voice, casing, the fixação/projeção/ocasião vocabulary, the honest "inspiração olfativa" rule), VISUAL FOUNDATIONS, and ICONOGRAPHY.
2. **Link `styles.css`** in any HTML you build — it imports all tokens (colors, type, spacing) and fonts (Cormorant Garamond + Jost via Google Fonts). Reference semantic tokens (`--surface-page`, `--accent`, `--text-1`, `--gold-400`, `--radius-lg`, `--shadow-gold`…).
3. **Reuse the components** in `components/core/` (Button, Badge, Tag, PriceTag, Rating, QtyStepper, Input, SectionHeader, ProductCard, TrustBadge, Accordion). Each has a `.prompt.md` with usage. For a full screen, copy from `ui_kits/storefront/`.
4. **Use real assets** from `assets/` — the `lm-mark.svg` logo, `hero-banner.jpg`, and 19 product photos in `assets/products/`. Never hand-draw SVG illustrations or invent product imagery.
5. **Icons:** Lucide (CDN). When in React, render icons as inline SVG (see `ui_kits/storefront/ui.jsx` `Icon`) rather than mutating the DOM with `createIcons()` — it breaks React reconciliation.

## Output modes
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets you need into your working folder and produce static/standalone HTML files for the user to view.
- **Production code**: copy assets and read the rules here to design accurately with the brand; `components/core/*` is the source of truth for component contracts.

## Brand guardrails
- Portuguese (pt-BR), "você", tracked-uppercase gold eyebrows, serif headlines, benefit-led bullets.
- Designer scents are always **"inspiração / similaridade olfativa"**, never claimed as the original. Sell **100% Original**.
- Gold is a spice, not a flood — one or two accent colors per screen. Warm imagery, soft radii, gold glow, subtle motion.
- Avoid: purple/blue gradients, generic templates, emoji as decoration (only functional 💬 / 🥇🥈🥉), Arial/Inter/Roboto.

If invoked with no brief, ask what the user wants to build (landing page, product page, campaign banner, deck, full store), ask a few focused questions (surface, audience, variations, tone), then act as an expert designer producing HTML artifacts or production code.
