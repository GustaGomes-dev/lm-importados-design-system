import React from 'react';

/**
 * Badge — small status/marketing pill.
 * `selo` is the signature gold "100% Original" authenticity badge.
 */
export function Badge({ children, variant = 'selo', style = {}, ...rest }) {
  const base = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    fontSize: '0.6875rem',
    letterSpacing: '0.04em',
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4em',
    padding: '7px 12px',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid transparent',
    whiteSpace: 'nowrap',
  };

  const variants = {
    selo: { background: 'var(--gold-400)', color: 'var(--text-on-gold)' },
    sale: { background: 'var(--sale)', color: '#fff' },
    new: { background: 'var(--surface-raised)', color: 'var(--gold-300)', borderColor: 'var(--border-gold)' },
    soft: { background: 'var(--accent-soft)', color: 'var(--gold-300)', borderColor: 'var(--border-gold)' },
    bestseller: { background: 'linear-gradient(180deg, var(--gold-300), var(--gold-500))', color: 'var(--text-on-gold)' },
    stock: { background: 'color-mix(in srgb, var(--success) 16%, transparent)', color: 'var(--success)', borderColor: 'color-mix(in srgb, var(--success) 40%, transparent)' },
  };

  return (
    <span style={{ ...base, ...variants[variant], ...style }} {...rest}>
      {children}
    </span>
  );
}
