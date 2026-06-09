import React from 'react';

/**
 * Accordion — FAQ / objection-handling disclosure list.
 * `items` is [{ q, a }]. First item can default open via `defaultOpen`.
 */
export function Accordion({ items = [], defaultOpen = -1, style = {} }) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold-200)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = isOpen ? 'var(--gold-300)' : 'var(--text-1)')}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
                padding: '20px 4px', background: 'transparent', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 600,
                color: isOpen ? 'var(--gold-300)' : 'var(--text-1)', textAlign: 'left',
                transition: 'color var(--dur-fast) var(--ease-out)',
              }}
            >
              <span>{item.q}</span>
              <span style={{
                flex: 'none', fontSize: '1.4rem', color: 'var(--gold-400)',
                transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                transition: 'transform var(--dur-base) var(--ease-out)', lineHeight: 1,
              }}>+</span>
            </button>
            <div style={{
              display: 'grid',
              gridTemplateRows: isOpen ? '1fr' : '0fr',
              transition: 'grid-template-rows var(--dur-base) var(--ease-out)',
            }}>
              <div style={{ overflow: 'hidden' }}>
                <p style={{
                  fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', lineHeight: 1.65,
                  color: 'var(--text-2)', margin: 0, padding: '0 4px 22px',
                }}>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
