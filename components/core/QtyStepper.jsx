import React from 'react';

/**
 * QtyStepper — quantity control for cart lines & product page.
 * Controlled: pass `value` + `onChange`. Falls back to internal state if omitted.
 */
export function QtyStepper({ value, onChange, min = 1, max = 99, size = 'md', style = {} }) {
  const [internal, setInternal] = React.useState(value ?? 1);
  const v = value ?? internal;
  const set = (n) => {
    const clamped = Math.max(min, Math.min(max, n));
    if (onChange) onChange(clamped);
    else setInternal(clamped);
  };

  const dims = size === 'sm'
    ? { btn: 30, font: '0.875rem', w: 34 }
    : { btn: 40, font: '1rem', w: 44 };

  const btnStyle = {
    width: dims.btn,
    height: dims.btn,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    border: 'none',
    color: 'var(--gold-300)',
    fontSize: '1.25rem',
    fontFamily: 'var(--font-sans)',
    cursor: 'pointer',
    lineHeight: 1,
    userSelect: 'none',
    transition: 'color var(--dur-fast) var(--ease-out)',
  };

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-card)',
      ...style,
    }}>
      <button type="button" aria-label="Diminuir" style={btnStyle}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold-200)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--gold-300)')}
        onClick={() => set(v - 1)} disabled={v <= min}>−</button>
      <span style={{
        minWidth: dims.w, textAlign: 'center', fontFamily: 'var(--font-sans)',
        fontWeight: 600, fontSize: dims.font, color: 'var(--text-1)',
      }}>{v}</span>
      <button type="button" aria-label="Aumentar" style={btnStyle}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold-200)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--gold-300)')}
        onClick={() => set(v + 1)} disabled={v >= max}>+</button>
    </div>
  );
}
