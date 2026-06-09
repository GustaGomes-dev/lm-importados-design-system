Pill quantity stepper for cart lines and the product page; controlled via `value`/`onChange` or self-managed.

```jsx
<QtyStepper value={qty} onChange={setQty} />
<QtyStepper size="sm" min={1} max={10} />
```

Clamps between `min` and `max`. Sizes `sm | md`.
