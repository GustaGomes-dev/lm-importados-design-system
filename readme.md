# LM Importados — Design System

> **Premium Arabic fragrances with strong performance, refined packaging, and standout value** — curated for customers who want luxury, projection, and a signature scent without overpaying.

LM Importados is a Brazilian e-commerce brand selling **original Arabic perfumes** (Lattafa, Armaf, French Avenue and similar houses) positioned in the niche of *accessible luxury* — designer-level performance and presence at a fraction of designer prices. The catalog is organized by **Masculino / Feminino / Unissex**, and each fragrance is presented with an honest **olfactive reference** ("similaridade olfativa") to a famous designer scent it evokes — never claiming to *be* that scent.

This design system elevates the brand's existing dark-and-gold storefront into a **modern, high-conversion, mobile-first** retail experience: visible BRL pricing, cart, checkout (AbacatePay/Pix), and persuasion built in (authority, scarcity, social proof, value-for-money) — while keeping the credible, premium, "oud-and-gold" soul of the brand.

The whole system is built **mobile-first**: thumb-zone CTAs, large tap targets (≥44px), sticky buy bar, minimal taps to purchase, and social proof beside the buy button.

---

## Sources

This system was reverse-engineered and evolved from the brand's own materials. The reader may not have access, but they are recorded here for provenance:

- **GitHub — current storefront:** [`GustaGomes-dev/PerfumesArabes`](https://github.com/GustaGomes-dev/PerfumesArabes)
  Static HTML/CSS/JS site. Source of the palette (`#080808` ink + `#d6b25e` antique gold), the "Original × Similaridade olfativa" comparison pattern, the catalog taxonomy, the WhatsApp-interest flow, real product copy (fixação / projeção / ocasião / notas), and **20 real product photographs** (now in `assets/products/`).
  *Explore this repository further to build new screens with real catalog data and the brand's authentic copy.*
- **Live reference:** <https://lmimportados.net/> — current positioning, categories, CTAs (catálogo, WhatsApp).

> The original site uses **Arial**. This system upgrades type to **Cormorant Garamond** (luxe editorial serif) + **Jost** (modern retail sans) — see *Fonts* note below.

---

## What's in here (index / manifest)

| Path | What it is |
| --- | --- |
| `styles.css` | Global entry point — `@import`-only. Consumers link this one file. |
| `tokens/colors.css` | Ink + gold + champagne palette, semantic aliases. |
| `tokens/typography.css` | Type families, fluid scale, weights, tracking. |
| `tokens/spacing.css` | 8px spacing, radii, shadows, motion, z-index. |
| `tokens/fonts.css` | Webfont loading (Google Fonts CDN). |
| `tokens/base.css` | Reset + brand primitives (`.lm-eyebrow`, `.lm-container`, `.lm-aura`…). |
| `foundations/` | Design-System-tab specimen cards (Type, Colors, Spacing, Brand). |
| `components/core/` | Reusable React primitives — Button, PriceTag, Badge, ProductCard, Rating, QtyStepper, Input, SectionHeader, TrustBar, Accordion. |
| `ui_kits/storefront/` | High-fidelity LM Importados storefront recreation (home, product, cart/checkout). |
| `assets/` | Brand logo mark, hero banner, 20 product photos (`assets/products/`). |
| `SKILL.md` | Agent Skill manifest for downloading/using this system in Claude Code. |

**Components:** Button · IconButton · PriceTag · Badge · Rating · QtyStepper · Input · SectionHeader · ProductCard · TrustBadge · Accordion
**UI kit:** `ui_kits/storefront/` — Home, Product Detail, Cart & Checkout

---

## CONTENT FUNDAMENTALS

How LM Importados writes.

- **Language:** Brazilian Portuguese (pt-BR). All customer-facing copy is in Portuguese. Code/comments may be bilingual.
- **Voice:** commercially aggressive but credible — *magnetic, direct, sensorial, aspirational*. It sells **desire, presence, compliments, and value-for-money**, never hype that can't be backed up.
- **Person:** speaks **to "você"** (you) — "Encontre sua assinatura", "Conheça perfumes…". Warm, confident, advisory — like a knowledgeable consultant, not a hard barker.
- **Casing:** Section eyebrows are **UPPERCASE, widely tracked** ("PERFUMES ÁRABES ORIGINAIS", "SELEÇÃO ESPECIAL"). Headlines are sentence case in elegant serif. Buttons use Title/sentence case ("Explorar Catálogo", "Chamar no WhatsApp").
- **Honesty rule (critical):** designer scents are described as **"inspiração / similaridade olfativa"** — *a reference to help the customer understand the style*, never a claim of being the original. The store sells **100% original** Arabic perfumes. Keep this framing in all generated copy.
- **The fragrance vocabulary** is consistent and should be reused verbatim:
  - **Fixação** (longevity): Média · Alta · Muito Alta · Extremamente Alta
  - **Projeção** (projection/sillage): Média · Alta · Poderosa · Muito Alta
  - **Ocasião** (occasion): Dia a dia · Trabalho · Noite · Encontros · Eventos · Versátil
  - **Notas** (notes): topo / coração / fundo — e.g. "Bergamota, pimenta rosa, lavanda, âmbar, patchouli e cedro."
- **Trust language:** "100% Original", "Perfumes árabes originais", "Garantia de autenticidade".
- **Benefit bullets** lead with the sensation, short and punchy: "Doce cremoso", "Cítrico amadeirado", "Marcante", "Sedutor".
- **Emoji:** used *sparingly and functionally* in the source — 🥇🥈🥉 for the best-seller ranking, 💬 for WhatsApp. **Default to no emoji** in premium surfaces; reserve them for playful ranking/utility moments. Never decorate luxury copy with emoji.
- **CTAs:** action-first and concrete — "Explorar Catálogo", "Comprar agora", "Adicionar à sacola", "Finalizar no Pix", "Chamar no WhatsApp", "Tenho interesse".
- **Microcopy that reduces objection** (use near the buy button): "Entrega para todo o Brasil", "Pague no Pix com desconto", "Troca garantida", "Originais lacrados".

**Example headline set (homepage hero):**
> Eyebrow: `PERFUMES ÁRABES ORIGINAIS`
> H1: *Fragrâncias intensas, elegantes e marcantes.*
> Sub: *Alta fixação, projeção poderosa e a assinatura olfativa que faz você ser lembrado — por uma fração do preço dos importados de grife.*
> CTA: **Explorar Catálogo** · secondary **Falar no WhatsApp**

---

## VISUAL FOUNDATIONS

The look: **"oud and gold"** — a dark, warm, sensorial luxury that feels expensive but approachable.

- **Color vibe:** warm near-black ("ink") backgrounds tinted toward brown/oud rather than blue-black; a single hero accent of **antique gold `#d6b25e`** (the brand gold); champagne/cream for light text and the occasional paper surface. Functional colors: WhatsApp green, **Pix teal** for instant payment, a **red-orange** for discount/urgency, gold stars for reviews. Restraint is key — gold is a *spice*, not a flood. One or two accent colors per screen, max.
- **Imagery:** rich, **warm, moody product photography** — bottles on dark surfaces styled with their olfactive ingredients (spices, citrus, vanilla pods, smoke, florals, gold leaf). Low-key lighting, golden bokeh, dramatic drop shadows. Treat product photos as the hero of every card; never crop out their ambiance. Images skew **warm and slightly contrasty**, never cool or desaturated. Hero banner is **full-bleed** with a left-to-right black gradient scrim so headline text stays legible.
- **Backgrounds:** solid warm-ink fills, occasionally banded (alternating `--surface-page` / `--surface-band`) to separate sections. The signature flourish is a **soft gold radial "aura"** (`.lm-aura`) glowing behind heroes, featured bottles and primary CTAs — like light catching a bottle. No busy patterns; no purple/blue gradients (explicitly avoid). A faint vignette and gold-leaf bokeh in photography carry the texture.
- **Typography:** high-contrast serif **Cormorant Garamond** for editorial headlines and product names (luxe, fashion-magazine); geometric sans **Jost** for UI, body, prices and the **tracked-uppercase eyebrow** labels (`letter-spacing: 0.22em`). Big fluid display type in the hero; generous line-height in body.
- **Spacing & layout:** 8px rhythm, airy section padding (`--section-y`), `1240px` max content width, comfortable gutters. Mobile-first columns that step up to multi-column grids. Fixed/sticky elements: sticky translucent **header** (blurred), sticky **buy bar** on product (mobile), floating **WhatsApp** button bottom-right, **back-to-top** bottom-left.
- **Corner radii:** soft and premium — pills (`999px`) for buttons / chips / badges; `16–22px` for cards and product tiles; `6–10px` for inputs and small chips. Nothing sharp-cornered.
- **Cards:** raised warm-ink surface, **hairline border** that warms to gold on hover, soft large shadow, generous interior padding. Product tiles put the photo on a subtle radial-lit panel with a **gold halo**, the name in serif, price in Jost, and a clear CTA. The "100% Original" gold **selo** badge pins to the top-left.
- **Borders & shadows:** 1px hairlines in warm-ink (`--border-subtle`) or translucent gold (`--border-gold`); shadows are **warm and soft** (`--shadow-md/lg`), plus the signature **gold glow** (`--shadow-gold` / `--glow-gold`) for emphasis. Inner shadows are rare; rely on layered surfaces + glow for depth.
- **Transparency & blur:** the header uses `backdrop-filter: blur` over a near-opaque ink; gold accents often use `color-mix(... transparent)` for soft tints (`--accent-soft`, `--border-gold`). Use blur only for overlays/headers, not decoration.
- **Animation:** subtle and tasteful. Default easing `--ease-out` (`cubic-bezier(.22,1,.36,1)`). **Hover** lifts cards/buttons `translateY(-4px)` and adds gold glow; gold buttons brighten (`--gold-300`) and outline buttons fill. **Press** settles back down (no harsh scale). Fades and short slides for entrances; no bouncy or infinite decorative loops on content. Respect `prefers-reduced-motion`.
- **Hover states:** gold fill brightens; outline/ghost buttons fill with gold; cards lift + border warms to gold + glow; links shift to gold.
- **Press states:** translate back to baseline, slightly darker gold (`--accent-press`); never a jarring shrink.

---

## ICONOGRAPHY

- **The source site uses almost no icon set** — its "icons" are **Unicode glyphs**: the logo mark is **✦** (four-pointed sparkle / star), carousel arrows are **❮ ❯**, back-to-top is **⌃**, WhatsApp is **💬**, and the best-seller ranking uses **🥇🥈🥉**. The brand mark is the **✦ sparkle inside a thin gold circle with a soft gold glow** — recreated in `assets/lm-logo.svg` (text + sparkle, no external dependency).
- **For this system's UI**, standardize on **[Lucide](https://lucide.dev)** (loaded from CDN) — a clean, consistent **1.5–2px stroke** outline set that matches the refined, airy aesthetic. Use it for cart, search, filter, heart/wishlist, chevrons, star (reviews), shield/check (authenticity), truck (shipping), and payment glyphs. *This is a substitution* — the original had no real icon library; Lucide's thin stroke is the closest match to the delicate gold linework. **Flagged for the user.**
- **Stars** (review ratings) use Lucide `star` filled with `--star` gold.
- **Emoji:** keep functional-only (WhatsApp 💬, ranking medals) per Content Fundamentals; never as decorative bullets in premium copy.
- **Never** hand-draw bespoke SVG illustrations or generate imagery — use the real product photography in `assets/products/` and Lucide for UI glyphs.

### Fonts note (substitution — please confirm)
The original site shipped **Arial** only. For a premium feel this system substitutes **Cormorant Garamond + Jost** (Google Fonts CDN). If you need offline/self-hosted rendering or have brand-mandated fonts, **send the font files** and I'll swap `tokens/fonts.css` to self-hosted `@font-face`.
