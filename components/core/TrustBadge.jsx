import React from 'react';

/**
 * TrustBadge — icon + label reassurance unit (authenticity, shipping, Pix,
 * returns). Use in a row beneath the buy button or in the footer trust bar.
 */
export function TrustBadge({ icon, title, subtitle, layout = 'row', style = {} }) {
  const isCol = layout === 'col';
  return (
    <div style={{
      display: 'flex',
      flexDirection: isCol ? 'column' : 'row',
      alignItems: isCol ? 'center' : 'flex-start',
      textAlign: isCol ? 'center' : 'left',
      gap: isCol ? '10px' : '12px',
      ...style,
    }}>
      <span style={{
        flex: 'none',
        width: 42, height: 42,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-pill)',
        background: 'var(--accent-soft)',
        border: '1px solid var(--border-gold)',
        color: 'var(--gold-300)',
      }}>{icon}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-1)' }}>{title}</span>
        {subtitle && <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-3)', lineHeight: 1.4 }}>{subtitle}</span>}
      </div>
    </div>
  );
}
