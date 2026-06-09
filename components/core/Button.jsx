import React from 'react';

/**
 * Button — LM Importados primary action primitive.
 * Gold-forward, pill-shaped, with brand hover-lift + glow.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  disabled = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '9px 18px', fontSize: '0.8125rem' },
    md: { padding: '13px 26px', fontSize: '0.9375rem' },
    lg: { padding: '17px 36px', fontSize: '1.0625rem' },
  };

  const base = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    letterSpacing: 'var(--ls-button)',
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.55em',
    border: '1.5px solid transparent',
    borderRadius: 'var(--radius-pill)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out), color var(--dur-base) var(--ease-out)',
    WebkitTapHighlightColor: 'transparent',
    ...sizes[size],
  };

  const variants = {
    primary: {
      background: 'linear-gradient(180deg, var(--gold-300), var(--gold-500))',
      color: 'var(--text-on-gold)',
      borderColor: 'var(--gold-400)',
      boxShadow: 'var(--shadow-gold)',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--gold-300)',
      borderColor: 'var(--border-gold-strong)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-2)',
      borderColor: 'transparent',
    },
    dark: {
      background: 'var(--surface-raised)',
      color: 'var(--text-1)',
      borderColor: 'var(--border-subtle)',
    },
    whatsapp: {
      background: 'linear-gradient(135deg, var(--whatsapp), var(--whatsapp-700))',
      color: '#fff',
      borderColor: 'transparent',
      boxShadow: '0 12px 26px color-mix(in srgb, var(--whatsapp) 26%, transparent)',
    },
    pix: {
      background: 'linear-gradient(135deg, var(--pix), var(--pix-700))',
      color: '#04302a',
      borderColor: 'transparent',
    },
  };

  const hoverIn = (e) => {
    if (disabled) return;
    e.currentTarget.style.transform = 'var(--lift)';
    if (variant === 'primary') e.currentTarget.style.boxShadow = 'var(--glow-gold), var(--shadow-md)';
    if (variant === 'secondary') { e.currentTarget.style.background = 'var(--accent-soft)'; e.currentTarget.style.color = 'var(--gold-200)'; }
    if (variant === 'ghost') e.currentTarget.style.color = 'var(--gold-300)';
  };
  const hoverOut = (e) => {
    if (disabled) return;
    e.currentTarget.style.transform = 'none';
    e.currentTarget.style.boxShadow = variants[variant].boxShadow || 'none';
    if (variant === 'secondary') { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gold-300)'; }
    if (variant === 'ghost') e.currentTarget.style.color = 'var(--text-2)';
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={hoverIn}
      onMouseLeave={hoverOut}
      style={{ ...base, ...variants[variant], ...style }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
