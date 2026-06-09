/* LM Importados storefront — chrome: announcement bar, header, footer, floats */
const { useState, useEffect } = React;

function AnnouncementBar() {
  const msgs = [
    'FRETE GRÁTIS acima de R$199 · Brasil inteiro',
    'PIX com 10% OFF · aprovação na hora',
    'Cupom BEMVINDO10 na primeira compra',
  ];
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % msgs.length), 3500); return () => clearInterval(t); }, []);
  return (
    <div style={{ background: 'linear-gradient(90deg,var(--gold-600),var(--gold-400),var(--gold-600))', color: 'var(--text-on-gold)', textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', padding: '8px 16px', textTransform: 'uppercase' }}>
      {msgs[i]}
    </div>
  );
}

function Header({ cartCount, onNav, onCart, query, setQuery }) {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 200, background: 'color-mix(in srgb,var(--ink-950) 88%,transparent)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-gold)' }}>
      <div className="lm-container" style={{ display: 'flex', alignItems: 'center', gap: '20px', height: 72 }}>
        <a onClick={() => onNav('home')} style={{ display: 'flex', alignItems: 'center', gap: '11px', cursor: 'pointer', flex: 'none' }}>
          <img src="../../assets/lm-mark.svg" alt="LM" style={{ width: 38, height: 38, filter: 'drop-shadow(var(--glow-gold))' }} />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <b style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.4rem', color: 'var(--gold-400)' }}>LM Importados</b>
            <small style={{ fontFamily: 'var(--font-sans)', fontSize: '0.5rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--text-3)', marginTop: 3 }}>Perfumes Árabes</small>
          </span>
        </a>
        <nav className="lm-desktop-nav" style={{ display: 'flex', gap: '26px', marginLeft: '12px' }}>
          {['Masculino', 'Feminino', 'Unissex', 'Mais vendidos'].map((x) => (
            <a key={x} onClick={() => onNav('catalog', x)} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-2)', cursor: 'pointer', letterSpacing: '0.01em' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold-300)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-2)')}>{x}</a>
          ))}
        </nav>
        <div style={{ flex: 1 }} />
        <div className="lm-search" style={{ display: 'flex', alignItems: 'center', gap: '9px', height: 42, padding: '0 16px', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-pill)', width: 260 }}>
          <Icon n="search" size={17} style={{ color: 'var(--text-3)' }} />
          <input value={query} onChange={(e) => { setQuery(e.target.value); onNav('catalog'); }} placeholder="Buscar fragrância..." style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', color: 'var(--text-1)', fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }} />
        </div>
        <button onClick={onCart} aria-label="Sacola" style={{ position: 'relative', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-pill)', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-1)' }}>
          <Icon n="shopping-bag" size={22} />
          {cartCount > 0 && <span style={{ position: 'absolute', top: 2, right: 2, minWidth: 18, height: 18, padding: '0 5px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gold-400)', color: 'var(--text-on-gold)', fontFamily: 'var(--font-sans)', fontSize: '0.625rem', fontWeight: 700, borderRadius: 'var(--radius-pill)', border: '2px solid var(--surface-page)' }}>{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

function Footer({ onNav }) {
  const col = (title, links) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-gold)' }}>{title}</span>
      {links.map((l) => <a key={l} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--text-3)', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold-300)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-3)')}>{l}</a>)}
    </div>
  );
  return (
    <footer style={{ background: 'var(--ink-950)', borderTop: '1px solid var(--border-gold)', paddingTop: 'var(--space-8)' }}>
      <div className="lm-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px', marginBottom: 'var(--space-7)' }}>
          {[
            ['shield-check', '100% Original', 'Lacrado e autêntico'],
            ['truck', 'Frete para todo o Brasil', 'Grátis acima de R$199'],
            ['lock', 'Pagamento seguro', 'Pix & cartão via AbacatePay'],
            ['refresh-ccw', 'Troca facilitada', '7 dias de garantia'],
          ].map(([ic, t, s]) => <TrustBadge key={t} icon={ic} title={t} subtitle={s} />)}
        </div>
        <div style={{ height: 1, background: 'var(--border-subtle)', margin: '0 0 var(--space-7)' }} />
        <div className="lm-foot-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '30px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: 280 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img src="../../assets/lm-mark.svg" alt="LM" style={{ width: 34, height: 34 }} />
              <b style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.3rem', color: 'var(--gold-400)' }}>LM Importados</b>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--text-3)', lineHeight: 1.6, margin: 0 }}>Perfumes árabes originais, com alta fixação e projeção poderosa. Sua assinatura olfativa por uma fração do preço dos importados de grife.</p>
            <Btn variant="whatsapp" size="sm" iconLeft="message-circle" style={{ alignSelf: 'flex-start' }}>Falar no WhatsApp</Btn>
          </div>
          {col('Catálogo', ['Masculino', 'Feminino', 'Unissex', 'Mais vendidos', 'Lançamentos'])}
          {col('Ajuda', ['Como escolher', 'Rastrear pedido', 'Trocas e devoluções', 'Autenticidade', 'Fale conosco'])}
          {col('Institucional', ['Sobre nós', 'Política de privacidade', 'Termos de uso', 'Política de entrega'])}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-7) 0 var(--space-6)', marginTop: 'var(--space-7)', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-4)' }}>© 2026 LM Importados · Perfumes Árabes Originais · CNPJ 00.000.000/0001-00</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {['Pix', 'Visa', 'Master', 'Elo', 'Boleto'].map((m) => <span key={m} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-3)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: '5px 9px' }}>{m}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a href="#" onClick={(e) => e.preventDefault()} aria-label="WhatsApp" style={{ position: 'fixed', right: 22, bottom: 22, zIndex: 300, width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg,var(--whatsapp),var(--whatsapp-700))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 12px 30px color-mix(in srgb,var(--whatsapp) 40%,transparent)' }}>
      <Icon n="message-circle" size={28} />
    </a>
  );
}

Object.assign(window, { AnnouncementBar, Header, Footer, FloatingWhatsApp });
