import React from 'react';

/**
 * Input — dark field with gold focus ring. Supports leading icon + search style.
 */
export function Input({
  label,
  hint,
  iconLeft = null,
  type = 'text',
  pill = false,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);

  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontFamily: 'var(--font-sans)', ...containerStyle }}>
      {label && (
        <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-2)', letterSpacing: '0.01em' }}>{label}</span>
      )}
      <span style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: pill ? '0 18px' : '0 14px',
        height: 50,
        background: 'var(--surface-card)',
        border: `1.5px solid ${focused ? 'var(--gold-400)' : 'var(--border-subtle)'}`,
        borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-sm)',
        boxShadow: focused ? 'var(--ring-gold)' : 'none',
        transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
      }}>
        {iconLeft && <span style={{ color: focused ? 'var(--gold-300)' : 'var(--text-3)', display: 'flex' }}>{iconLeft}</span>}
        <input
          type={type}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
            color: 'var(--text-1)', fontFamily: 'var(--font-sans)', fontSize: '0.9375rem',
            ...style,
          }}
          {...rest}
        />
      </span>
      {hint && <span style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{hint}</span>}
    </label>
  );
}
