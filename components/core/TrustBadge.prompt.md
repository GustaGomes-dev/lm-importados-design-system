Reassurance unit (icon + title + subtitle) for the trust bar under the buy button and in the footer — directly answers "is it original / safe to buy?".

```jsx
<TrustBadge icon={<i data-lucide="shield-check" />} title="100% Original" subtitle="Produtos lacrados e autênticos" />
<TrustBadge layout="col" icon={<i data-lucide="truck" />} title="Frete para todo o Brasil" />
```

`layout` `row` (default) or `col` (stacked, centered). Pass a Lucide glyph as `icon`.
