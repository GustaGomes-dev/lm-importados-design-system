FAQ / objection-handling disclosure list with smooth open/close and a rotating gold "+". Built for the homepage and product-page FAQ that defuse buyer objections.

```jsx
<Accordion
  defaultOpen={0}
  items={[
    { q: 'Os perfumes são originais?', a: 'Sim — trabalhamos com perfumes árabes 100% originais e lacrados...' },
    { q: 'A fixação dura mesmo?', a: 'Nossas fragrâncias têm fixação Alta a Muito Alta...' },
  ]}
/>
```

`items` is `[{ q, a }]`; `defaultOpen` sets the initially expanded index.
