import React from 'react';

/**
 * Tag — gold-outline chip for fragrance attributes (fixação, projeção, ocasião)
 * and olfactive notes. `check` style prefixes a gold ✓ (used in note lists).
 */
export function Tag({ children, tone = 'outline', check = false, style = {}, ...rest }) {
  const base = {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.8125rem',
    fontWeight: 400,
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45em',
    padding: '8px 14px',
    borderRadius: 'var(--radius-pill)',
    whiteSpace: 'nowrap',
  };

  const tones = {
    outline: { color: 'var(--gold-300)', border: '1px solid var(--border-gold)', background: 'var(--accent-soft)' },
    plain: { color: 'var(--text-2)', border: '1px solid var(--border-subtle)', background: 'transparent' },
    solid: { color: 'var(--text-on-gold)', border: '1px solid var(--gold-400)', background: 'var(--gold-400)', fontWeight: 600 },
  };

  return (
    <span style={{ ...base, ...tones[tone], ...style }} {...rest}>
      {check && <span style={{ color: 'var(--gold-400)', fontWeight: 700 }}>✓</span>}
      {children}
    </span>
  );
}
