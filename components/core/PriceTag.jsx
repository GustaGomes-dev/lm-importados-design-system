import React from 'react';

/**
 * PriceTag — BRL price lockup with promo anchoring + Pix line.
 * Mirrors the brand pricing logic: regular (struck) → promo (now) → Pix → installments.
 */
export function PriceTag({
  price,
  compareAt = null,
  pixPrice = null,
  installments = null,
  size = 'md',
  style = {},
}) {
  const fmt = (n) =>
    n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const sizes = {
    sm: { now: '1.25rem', sub: '0.75rem' },
    md: { now: '1.75rem', sub: '0.8125rem' },
    lg: { now: 'clamp(2rem, 3vw, 2.75rem)', sub: '0.9375rem' },
  };
  const s = sizes[size];

  return (
    <div style={{ fontFamily: 'var(--font-sans)', display: 'flex', flexDirection: 'column', gap: '4px', ...style }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: s.now, fontWeight: 600, color: 'var(--text-1)', letterSpacing: '-0.01em' }}>
          R$ {fmt(price)}
        </span>
        {compareAt != null && (
          <span style={{ fontSize: s.sub, color: 'var(--text-4)', textDecoration: 'line-through' }}>
            R$ {fmt(compareAt)}
          </span>
        )}
        {compareAt != null && (
          <span style={{ fontSize: s.sub, color: 'var(--sale)', fontWeight: 700 }}>
            −{Math.round((1 - price / compareAt) * 100)}%
          </span>
        )}
      </div>
      {pixPrice != null && (
        <span style={{ fontSize: s.sub, color: 'var(--pix)', fontWeight: 600 }}>
          R$ {fmt(pixPrice)} no Pix
        </span>
      )}
      {installments != null && (
        <span style={{ fontSize: s.sub, color: 'var(--text-3)' }}>
          ou {installments}x de R$ {fmt(price / installments)} sem juros
        </span>
      )}
    </div>
  );
}
