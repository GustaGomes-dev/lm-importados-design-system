import React from 'react';

/**
 * Rating — gold star row with optional numeric score + review count.
 * Stars are inline SVG (no icon dependency) so the card renders standalone.
 */
export function Rating({ value = 5, count = null, size = 16, showScore = false, style = {} }) {
  const Star = ({ fill }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      style={{ display: 'block', flex: 'none' }}>
      <defs>
        <linearGradient id={`g${fill}`}>
          <stop offset={`${fill * 100}%`} stopColor="var(--star)" />
          <stop offset={`${fill * 100}%`} stopColor="var(--ink-500)" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3 1.1-6.47L2.6 9.35l6.5-.95L12 2.5z"
        fill={fill >= 1 ? 'var(--star)' : fill <= 0 ? 'var(--ink-500)' : `url(#g${fill})`}
      />
    </svg>
  );

  const stars = [0, 1, 2, 3, 4].map((i) => Math.max(0, Math.min(1, value - i)));

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', ...style }}>
      <span style={{ display: 'inline-flex', gap: '2px' }}>
        {stars.map((f, i) => <Star key={i} fill={f} />)}
      </span>
      {showScore && (
        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-1)' }}>
          {value.toFixed(1)}
        </span>
      )}
      {count != null && (
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>
          ({count})
        </span>
      )}
    </div>
  );
}
