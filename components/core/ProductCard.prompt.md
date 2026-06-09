The catalog product tile — bottle on a gold-aura panel, serif name, brand, olfactive reference, rating, BRL price ladder and an add-to-bag CTA. Composes Badge, PriceTag, Rating, Button.

```jsx
<ProductCard
  image="assets/products/asad.jpg"
  brand="Lattafa" name="Asad" gender="Masculino"
  inspiration="Sauvage Elixir — Dior"
  price={189.9} compareAt={279.9} pixPrice={171.0}
  rating={4.8} reviews={213}
  badge={{ label: '100% Original', variant: 'selo' }}
  onAdd={() => addToCart('asad')}
/>
```

Drop into a responsive grid (`minmax(260px, 1fr)`). Omit `compareAt`/`pixPrice` to simplify the price; omit `onClick` for a static tile.
