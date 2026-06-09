The gold-forward primary action button — pill-shaped with the brand hover-lift and glow; use it for buy CTAs and channel actions (WhatsApp, Pix).

```jsx
<Button variant="primary" size="lg" fullWidth>Comprar agora</Button>
<Button variant="whatsapp" iconLeft={<i data-lucide="message-circle" />}>Falar no WhatsApp</Button>
<Button variant="secondary">Adicionar à sacola</Button>
<Button variant="pix">Finalizar no Pix</Button>
```

Variants: `primary` (gold gradient), `secondary` (gold outline → fills on hover), `ghost`, `dark`, `whatsapp` (green), `pix` (teal). Sizes `sm | md | lg`. Pass `fullWidth` for sticky mobile buy bars; `iconLeft` / `iconRight` accept Lucide `<i data-lucide>` glyphs.
