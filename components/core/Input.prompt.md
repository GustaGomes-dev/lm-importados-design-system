Dark form field with a gold focus ring; `pill` + `iconLeft` produces the catalog search box, default produces a checkout field.

```jsx
<Input label="Seu e-mail" placeholder="voce@email.com" type="email" />
<Input pill iconLeft={<i data-lucide="search" />} placeholder="Buscar perfume, marca ou inspiração..." />
```

Accepts all native `<input>` props plus `label`, `hint`, `iconLeft`, `pill`.
