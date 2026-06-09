/* LM Importados storefront — shared UI primitives & chrome (self-contained).
   Mirrors components/core/* cosmetically; uses design tokens from styles.css. */
const { useState, useEffect, useRef } = React;

const BRL = window.LM_BRL;
// React-safe icon: builds an inline SVG React fully owns (no DOM mutation / createIcons).
const Icon = ({ n, size = 20, style }) => {
  const pascal = String(n).split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const node = ((window.lucide && window.lucide.icons) || {})[pascal] || [];
  const inner = node.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}></${tag}>`).join('');
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none', ...style }} dangerouslySetInnerHTML={{ __html: inner }} />;
};

/* ---------------------------------------------------------------- Button */
function Btn({ children, variant = 'primary', size = 'md', full, iconLeft, iconRight, onClick, disabled, style = {} }) {
  const [h, setH] = useState(false);
  const sizes = { sm: '9px 18px', md: '13px 26px', lg: '17px 36px' };
  const fs = { sm: '0.8125rem', md: '0.9375rem', lg: '1.0625rem' };
  const V = {
    primary: { background: 'linear-gradient(180deg,var(--gold-300),var(--gold-500))', color: 'var(--text-on-gold)', border: '1.5px solid var(--gold-400)', boxShadow: h ? 'var(--glow-gold),var(--shadow-md)' : 'var(--shadow-gold)' },
    secondary: { background: h ? 'var(--accent-soft)' : 'transparent', color: 'var(--gold-200)', border: '1.5px solid var(--border-gold-strong)' },
    ghost: { background: 'transparent', color: h ? 'var(--gold-300)' : 'var(--text-2)', border: '1.5px solid transparent' },
    dark: { background: 'var(--surface-raised)', color: 'var(--text-1)', border: '1.5px solid var(--border-subtle)' },
    whatsapp: { background: 'linear-gradient(135deg,var(--whatsapp),var(--whatsapp-700))', color: '#fff', border: '1.5px solid transparent', boxShadow: '0 12px 26px color-mix(in srgb,var(--whatsapp) 26%,transparent)' },
    pix: { background: 'linear-gradient(135deg,var(--pix),var(--pix-700))', color: '#04302a', border: '1.5px solid transparent' },
  };
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontFamily: 'var(--font-sans)', fontWeight: 600, letterSpacing: 'var(--ls-button)', lineHeight: 1,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.55em',
        padding: sizes[size], fontSize: fs[size], borderRadius: 'var(--radius-pill)',
        cursor: disabled ? 'not-allowed' : 'pointer', width: full ? '100%' : 'auto', opacity: disabled ? 0.45 : 1,
        transform: h && !disabled ? 'var(--lift)' : 'none',
        transition: 'all var(--dur-base) var(--ease-out)', ...V[variant], ...style,
      }}>
      {iconLeft && <Icon n={iconLeft} size={18} />}{children}{iconRight && <Icon n={iconRight} size={18} />}
    </button>
  );
}

/* ---------------------------------------------------------------- Badge / Tag */
function Badge({ children, variant = 'selo', style = {} }) {
  const V = {
    selo: { background: 'var(--gold-400)', color: 'var(--text-on-gold)' },
    sale: { background: 'var(--sale)', color: '#fff' },
    bestseller: { background: 'linear-gradient(180deg,var(--gold-300),var(--gold-500))', color: 'var(--text-on-gold)' },
    new: { background: 'var(--surface-raised)', color: 'var(--gold-300)', border: '1px solid var(--border-gold)' },
    stock: { background: 'color-mix(in srgb,var(--success) 16%,transparent)', color: 'var(--success)', border: '1px solid color-mix(in srgb,var(--success) 40%,transparent)' },
  };
  return <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.6875rem', letterSpacing: '0.04em', lineHeight: 1, display: 'inline-flex', alignItems: 'center', gap: '0.4em', padding: '7px 12px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap', ...V[variant], ...style }}>{children}</span>;
}
function Tag({ children, tone = 'outline', check, style = {} }) {
  const T = {
    outline: { color: 'var(--gold-300)', border: '1px solid var(--border-gold)', background: 'var(--accent-soft)' },
    plain: { color: 'var(--text-2)', border: '1px solid var(--border-subtle)', background: 'transparent' },
    solid: { color: 'var(--text-on-gold)', border: '1px solid var(--gold-400)', background: 'var(--gold-400)', fontWeight: 600 },
  };
  return <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', lineHeight: 1, display: 'inline-flex', alignItems: 'center', gap: '0.45em', padding: '8px 14px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap', ...T[tone], ...style }}>{check && <span style={{ color: 'var(--gold-400)', fontWeight: 700 }}>✓</span>}{children}</span>;
}

/* ---------------------------------------------------------------- Rating */
function Rating({ value = 5, count, size = 16, showScore, style }) {
  const stars = [0, 1, 2, 3, 4].map((i) => Math.max(0, Math.min(1, value - i)));
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', ...style }}>
      <span style={{ display: 'inline-flex', gap: '2px' }}>
        {stars.map((f, i) => (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block' }}>
            <defs><linearGradient id={`s${i}-${f}`}><stop offset={`${f * 100}%`} stopColor="var(--star)" /><stop offset={`${f * 100}%`} stopColor="var(--ink-500)" /></linearGradient></defs>
            <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3 1.1-6.47L2.6 9.35l6.5-.95L12 2.5z" fill={f >= 1 ? 'var(--star)' : f <= 0 ? 'var(--ink-500)' : `url(#s${i}-${f})`} />
          </svg>
        ))}
      </span>
      {showScore && <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-1)' }}>{value.toFixed(1)}</span>}
      {count != null && <span style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>({count})</span>}
    </div>
  );
}

/* ---------------------------------------------------------------- Price */
function Price({ p, size = 'md', showInstallments, style }) {
  const S = { sm: { now: '1.25rem', sub: '0.75rem' }, md: { now: '1.75rem', sub: '0.8125rem' }, lg: { now: 'clamp(2rem,3vw,2.6rem)', sub: '0.9375rem' } }[size];
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  return (
    <div style={{ fontFamily: 'var(--font-sans)', display: 'flex', flexDirection: 'column', gap: '4px', ...style }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: S.now, fontWeight: 600, color: 'var(--text-1)', letterSpacing: '-0.01em' }}>{BRL(p.price)}</span>
        {p.compareAt && <span style={{ fontSize: S.sub, color: 'var(--text-4)', textDecoration: 'line-through' }}>{BRL(p.compareAt)}</span>}
        {off > 0 && <span style={{ fontSize: S.sub, color: 'var(--sale)', fontWeight: 700 }}>−{off}%</span>}
      </div>
      <span style={{ fontSize: S.sub, color: 'var(--pix)', fontWeight: 600 }}>{BRL(p.pix)} no Pix</span>
      {showInstallments && <span style={{ fontSize: S.sub, color: 'var(--text-3)' }}>ou {p.installments}x de {BRL(p.price / p.installments)} sem juros</span>}
    </div>
  );
}

/* ---------------------------------------------------------------- SectionHeader */
function SectionHeader({ eyebrow, title, subtitle, align = 'left', style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: align === 'center' ? 'center' : 'flex-start', textAlign: align, maxWidth: align === 'center' ? '640px' : 'none', marginInline: align === 'center' ? 'auto' : 0, ...style }}>
      {eyebrow && <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--t-eyebrow)', fontWeight: 500, letterSpacing: 'var(--ls-eyebrow)', textTransform: 'uppercase', color: 'var(--text-gold)', display: 'inline-flex', alignItems: 'center', gap: '12px' }}><span style={{ height: 1, width: 32, background: 'linear-gradient(90deg,var(--gold-500),transparent)' }} />{eyebrow}</span>}
      {title && <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-1)', fontSize: 'var(--t-h2)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)', margin: 0 }}>{title}</h2>}
      {subtitle && <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.0625rem', color: 'var(--text-3)', lineHeight: 'var(--lh-normal)', margin: 0 }}>{subtitle}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- TrustBadge */
function TrustBadge({ icon, title, subtitle, layout = 'row', style }) {
  const col = layout === 'col';
  return (
    <div style={{ display: 'flex', flexDirection: col ? 'column' : 'row', alignItems: col ? 'center' : 'flex-start', textAlign: col ? 'center' : 'left', gap: col ? '10px' : '12px', ...style }}>
      <span style={{ flex: 'none', width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-pill)', background: 'var(--accent-soft)', border: '1px solid var(--border-gold)', color: 'var(--gold-300)' }}><Icon n={icon} size={20} /></span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-1)' }}>{title}</span>
        {subtitle && <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-3)', lineHeight: 1.4 }}>{subtitle}</span>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- QtyStepper */
function QtyStepper({ value, onChange, min = 1, max = 99, size = 'md' }) {
  const d = size === 'sm' ? { b: 30, w: 34 } : { b: 40, w: 44 };
  const bs = { width: d.b, height: d.b, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', color: 'var(--gold-300)', fontSize: '1.25rem', cursor: 'pointer', lineHeight: 1 };
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-pill)', background: 'var(--surface-card)' }}>
      <button style={bs} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <span style={{ minWidth: d.w, textAlign: 'center', fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--text-1)' }}>{value}</span>
      <button style={bs} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}

/* ---------------------------------------------------------------- Accordion */
function Accordion({ items, defaultOpen = -1 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      {items.map((it, i) => {
        const isO = open === i;
        return (
          <div key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <button onClick={() => setOpen(isO ? -1 : i)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '20px 4px', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 600, color: isO ? 'var(--gold-300)' : 'var(--text-1)', textAlign: 'left' }}>
              <span>{it.q}</span>
              <span style={{ flex: 'none', fontSize: '1.4rem', color: 'var(--gold-400)', transform: isO ? 'rotate(45deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-out)', lineHeight: 1 }}>+</span>
            </button>
            <div style={{ display: 'grid', gridTemplateRows: isO ? '1fr' : '0fr', transition: 'grid-template-rows var(--dur-base) var(--ease-out)' }}>
              <div style={{ overflow: 'hidden' }}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', lineHeight: 1.65, color: 'var(--text-2)', margin: 0, padding: '0 4px 22px' }}>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- ProductTile */
function ProductTile({ p, onOpen, onAdd }) {
  const [h, setH] = useState(false);
  return (
    <article onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onClick={() => onOpen(p)}
      style={{ display: 'flex', flexDirection: 'column', background: 'var(--surface-card)', border: `1px solid ${h ? 'var(--border-gold-strong)' : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-lg)', overflow: 'hidden', cursor: 'pointer', transform: h ? 'var(--lift)' : 'none', boxShadow: h ? 'var(--shadow-lg)' : 'var(--shadow-sm)', transition: 'all var(--dur-base) var(--ease-out)' }}>
      <div style={{ position: 'relative', aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '22px', background: 'radial-gradient(62% 56% at 50% 40%,color-mix(in srgb,var(--gold-400) 20%,transparent),transparent 70%),var(--ink-850)' }}>
        {p.badge && <span style={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}><Badge variant={p.badge.variant}>{p.badge.label}</Badge></span>}
        <span style={{ position: 'absolute', top: 14, right: 14, zIndex: 2, fontFamily: 'var(--font-sans)', fontSize: '0.625rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-3)', background: 'color-mix(in srgb,var(--ink-950) 55%,transparent)', padding: '5px 9px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border-subtle)' }}>{p.gender}</span>
        <img src={`../../assets/products/${p.img}`} alt={p.name} style={{ maxHeight: '100%', maxWidth: '78%', objectFit: 'contain', filter: 'drop-shadow(var(--shadow-product))', transform: h ? 'scale(1.04)' : 'scale(1)', transition: 'transform var(--dur-slow) var(--ease-out)' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', padding: '18px 18px 20px' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-gold)' }}>{p.brand}</span>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.1, color: 'var(--text-1)', margin: 0 }}>{p.name}</h3>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--text-3)' }}>Inspiração: <span style={{ color: 'var(--text-2)' }}>{p.inspiration}</span></span>
        <Rating value={p.rating} count={p.reviews} size={14} />
        <Price p={p} size="sm" />
        <Btn variant="primary" size="sm" full style={{ marginTop: '6px' }} onClick={(e) => { e.stopPropagation(); onAdd(p); }}>Adicionar à sacola</Btn>
      </div>
    </article>
  );
}

Object.assign(window, { Icon, Btn, Badge, Tag, Rating, Price, SectionHeader, TrustBadge, QtyStepper, Accordion, ProductTile });
