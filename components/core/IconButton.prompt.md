Circular icon button (≥44px tap target) for header utilities, carousel arrows and back-to-top; supports a count `badge` bubble for the cart.

```jsx
<IconButton label="Sacola" variant="ghost" badge={3}><i data-lucide="shopping-bag" /></IconButton>
<IconButton label="Buscar" variant="outline"><i data-lucide="search" /></IconButton>
```

Variants `ghost | outline | gold | surface`. Pass a Lucide glyph as child; always set `label`.
