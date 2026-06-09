import React from 'react';

/**
 * IconButton — circular ghost/gold button for header utilities
 * (search, cart, wishlist, back-to-top) and carousel arrows.
 */
export function IconButton({ children, variant = 'ghost', size = 44, label, badge = null, onClick, style = {}, ...rest }) {
  const variants = {
    ghost: { background: 'transparent', color: 'var(--text-1)', border: '1px solid transparent' },
    outline: { background: 'transparent', color: 'var(--gold-300)', border: '1px solid var(--border-gold)' },
    gold: { background: 'var(--gold-400)', color: 'var(--text-on-gold)', border: '1px solid var(--gold-400)' },
    surface: { background: 'var(--surface-raised)', color: 'var(--text-1)', border: '1px solid var(--border-subtle)' },
  };

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onMouseEnter={(e) => { e.currentTarget.style.color = variant === 'gold' ? 'var(--text-on-gold)' : 'var(--gold-300)'; if (variant === 'ghost') e.currentTarget.style.background = 'var(--surface-hover)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = variants[variant].color; if (variant === 'ghost') e.currentTarget.style.background = 'transparent'; }}
      style={{
        position: 'relative',
        width: size, height: size,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-pill)',
        cursor: 'pointer',
        transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
        ...variants[variant], ...style,
      }}
      {...rest}
    >
      {children}
      {badge != null && (
        <span style={{
          position: 'absolute', top: -2, right: -2,
          minWidth: 18, height: 18, padding: '0 5px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--gold-400)', color: 'var(--text-on-gold)',
          fontFamily: 'var(--font-sans)', fontSize: '0.625rem', fontWeight: 700,
          borderRadius: 'var(--radius-pill)', border: '2px solid var(--surface-page)',
        }}>{badge}</span>
      )}
    </button>
  );
}
