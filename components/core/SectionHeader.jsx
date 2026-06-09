import React from 'react';

/**
 * SectionHeader — the brand's eyebrow + serif title lockup.
 * Eyebrow is tracked-uppercase gold, flanked by an optional rule.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  rule = true,
  style = {},
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: '12px',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      maxWidth: align === 'center' ? '640px' : 'none',
      marginInline: align === 'center' ? 'auto' : '0',
      ...style,
    }}>
      {eyebrow && (
        <span style={{
          fontFamily: 'var(--font-sans)', fontSize: 'var(--t-eyebrow)', fontWeight: 500,
          letterSpacing: 'var(--ls-eyebrow)', textTransform: 'uppercase', color: 'var(--text-gold)',
          display: 'inline-flex', alignItems: 'center', gap: '12px',
        }}>
          {rule && <span style={{ height: 1, width: 32, background: 'linear-gradient(90deg, var(--gold-500), transparent)' }} />}
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-1)',
          fontSize: 'var(--t-h2)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)', margin: 0,
        }}>{title}</h2>
      )}
      {subtitle && (
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: '1.0625rem', color: 'var(--text-3)',
          lineHeight: 'var(--lh-normal)', margin: 0,
        }}>{subtitle}</p>
      )}
    </div>
  );
}
