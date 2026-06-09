import React from 'react';
import { Badge } from './Badge.jsx';
import { PriceTag } from './PriceTag.jsx';
import { Rating } from './Rating.jsx';
import { Button } from './Button.jsx';

/**
 * ProductCard — the catalog tile. Photo on a gold-aura panel, serif name,
 * brand, olfactive reference, rating, price ladder and an add CTA.
 */
export function ProductCard({
  image,
  name,
  brand,
  gender,
  inspiration,
  price,
  compareAt = null,
  pixPrice = null,
  rating = null,
  reviews = null,
  badge = null,
  onAdd,
  onClick,
  style = {},
}) {
  const [hover, setHover] = React.useState(false);

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: 'column',
        background: 'var(--surface-card)',
        border: `1px solid ${hover ? 'var(--border-gold-strong)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transform: hover ? 'var(--lift)' : 'none',
        boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
        ...style,
      }}
    >
      {/* photo + aura */}
      <div style={{
        position: 'relative', aspectRatio: '1 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '22px',
        background: 'radial-gradient(62% 56% at 50% 40%, color-mix(in srgb, var(--gold-400) 20%, transparent), transparent 70%), var(--ink-850)',
      }}>
        {badge && (
          <span style={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}>
            <Badge variant={badge.variant || 'selo'}>{badge.label}</Badge>
          </span>
        )}
        {gender && (
          <span style={{
            position: 'absolute', top: 14, right: 14, zIndex: 2,
            fontFamily: 'var(--font-sans)', fontSize: '0.625rem', fontWeight: 600,
            letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-3)',
            background: 'color-mix(in srgb, var(--ink-950) 55%, transparent)',
            padding: '5px 9px', borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--border-subtle)',
          }}>{gender}</span>
        )}
        <img src={image} alt={name} style={{
          maxHeight: '100%', maxWidth: '78%', objectFit: 'contain',
          filter: 'drop-shadow(var(--shadow-product))',
          transform: hover ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform var(--dur-slow) var(--ease-out)',
        }} />
      </div>

      {/* body */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '18px 18px 20px' }}>
        {brand && (
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-gold)' }}>{brand}</span>
        )}
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.1, color: 'var(--text-1)', margin: 0 }}>{name}</h3>
        {inspiration && (
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
            Inspiração olfativa: <span style={{ color: 'var(--text-2)' }}>{inspiration}</span>
          </span>
        )}
        {rating != null && <Rating value={rating} count={reviews} size={14} />}
        <div style={{ marginTop: '2px' }}>
          <PriceTag price={price} compareAt={compareAt} pixPrice={pixPrice} size="sm" />
        </div>
        <Button
          variant="primary"
          size="sm"
          fullWidth
          style={{ marginTop: '6px' }}
          onClick={(e) => { e.stopPropagation(); onAdd && onAdd(); }}
        >
          Adicionar à sacola
        </Button>
      </div>
    </article>
  );
}
