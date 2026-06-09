# LM Importados — Storefront UI Kit

A high-fidelity, clickable recreation of the **LM Importados** e-commerce storefront — a mobile-first, conversion-oriented experience for selling original Arabic perfumes in Brazil. Built on the design-system tokens (`styles.css`) and mirroring the `components/core/*` primitives.

Open **`index.html`** for the full interactive flow:
**Home → Catálogo (filtros/busca) → Produto → Sacola → Checkout (Identificação → Pagamento Pix/Cartão) → Confirmação.**

## Screens & files
| File | Surface |
| --- | --- |
| `index.html` | App shell — loads React + tokens + all modules, responsive CSS. |
| `data.js` | Demo catalog (19 products) + BRL formatter. **All prices editable here.** |
| `ui.jsx` | Presentational primitives (Btn, Badge, Tag, Rating, Price, ProductTile, SectionHeader, TrustBadge, QtyStepper, Accordion, **React-safe Icon**). |
| `chrome.jsx` | AnnouncementBar, Header (sticky, search, cart), Footer (trust + links), FloatingWhatsApp. |
| `Home.jsx` | Hero, countdown, best-sellers, scent profiles, gender tiles, value comparison, "why Arabic", testimonials, FAQ. |
| `Catalog.jsx` | Listing with gender filters, search, sort, empty state. |
| `Product.jsx` | PDP — gallery aura, price ladder, bundle upsell, buy + WhatsApp, trust grid, notes, cross-sell, FAQ, **sticky buy bar**. |
| `Cart.jsx` | Cart lines, free-shipping progress, 3-step checkout, **Pix QR (AbacatePay)**, confirmation. |
| `App.jsx` | Routing, cart state, add-to-cart toast, back-to-top. |

## Conversion architecture (homepage order)
Hero (headline + dual CTA + trust strip) → urgency countdown → **best-sellers** → scent-profile finder → gender tiles → **value-for-money comparison** → "why Arabic" benefits → **testimonials / social proof** → FAQ (objection handling) → trust-rich footer. Every section opens with the gold eyebrow + serif `SectionHeader`.

## Pricing model (BRL — demo, editable in `data.js`)
Ladder per product: `compareAt` (anchor, struck) → `price` (promo) → `pix` (auto −10%) → `installments` (6×). Entry tier ≈ **R$164–189**, mid-premium ≈ **R$199–219**. Anchors set a ~30% perceived saving.
- **Free shipping** above **R$199** (progress bar nudges AOV).
- **Bundle**: 2+ items → **15% off** (the "Leve 2" upsell on the PDP + cart).
- **Pix**: extra **10% off**, framed as instant approval.
- Price anchoring: always show the designer-price comparison and the struck `compareAt` to dramatize value.

## AbacatePay integration logic (model)
Keep it simple and adaptable; AbacatePay handles Pix + card.
1. **Create order** server-side from the cart (items, totals, customer). Never trust client totals — recompute on the server.
2. **Pix**: call AbacatePay *create charge* → receive `qrCode` (copia-e-cola) + `qrCodeImage` + `txid`. Render them on the payment step (the demo shows a placeholder QR + copy field).
3. **Confirmation**: subscribe to the AbacatePay **webhook** (`charge.paid`) → mark order paid → redirect to the **thank-you** page (`Confirmation`). Poll status as a fallback if the webhook is delayed.
4. **Card**: tokenize via AbacatePay's hosted fields / redirect; on approval, same paid-state flow.
5. **Conversion events**: fire `begin_checkout`, `add_payment_info`, and `purchase` (GA4 + Meta Pixel) at the matching steps; pass `value`, `currency: 'BRL'`, `transaction_id`.
6. **Error contingencies**: expired Pix → regenerate charge; declined card → inline retry + offer Pix; network error → preserve cart, show toast, allow retry. Recover abandoned carts via the captured WhatsApp/e-mail.
7. **Secrets**: API keys server-side only; the front-end calls your own `/api/checkout` proxy.

## Mobile-first notes
Thumb-zone CTAs, ≥44px targets, sticky buy bar on PDP, sticky header with cart badge, single-column reflow < 880px, 2-up product grid < 640px, hidden desktop search/nav on mobile (move to header bag + future hamburger), lightweight inline-SVG icons (no icon-font request), social proof beside the buy button.

## Implementation backlog
**MVP** — catalog + filters/search, PDP with price ladder & trust, cart, AbacatePay Pix checkout, thank-you page, WhatsApp button, GA4 + Meta Pixel base, responsive.
**V2** — card payments + installments UI, account/order tracking, reviews with photos, wishlist, coupon engine, abandoned-cart WhatsApp/e-mail automation, blog/SEO landing pages per scent family.
**Conversion optimizations** — bundle builder ("monte seu combo"), progressive free-shipping & gift tiers, exit-intent first-purchase coupon, smart "compre junto", scarcity stock counters (honest), A/B on hero headline & CTA, UTM attribution + remarketing audiences.

> **Note:** This kit re-declares lightweight presentational components inline (instead of importing the compiled `_ds_bundle.js`) so it renders standalone in any context. They are 1:1 cosmetic mirrors of `components/core/*` — treat that directory as the source of truth for production.
