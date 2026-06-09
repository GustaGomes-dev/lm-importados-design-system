BRL price lockup implementing the brand's pricing ladder — regular anchor (struck), promo price, Pix price (teal), and installments. pt-BR formatting is automatic.

```jsx
<PriceTag price={189.9} compareAt={279.9} pixPrice={171.0} installments={6} size="lg" />
```

Sizes `sm | md | lg`. Omit `compareAt` to hide the anchor/% off; omit `pixPrice` / `installments` to hide those lines. Pass numbers, not strings.
