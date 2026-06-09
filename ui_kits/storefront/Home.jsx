/* LM Importados storefront — Home page */
const { useState, useEffect } = React;

function Hero({ onNav }) {
  return (
    <section className="lm-aura" style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src="../../assets/hero-banner.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,var(--ink-950) 8%,color-mix(in srgb,var(--ink-950) 78%,transparent) 42%,color-mix(in srgb,var(--ink-950) 18%,transparent) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 60%,var(--ink-900) 100%)' }} />
      </div>
      <div className="lm-container" style={{ position: 'relative', zIndex: 2, padding: 'clamp(3.5rem,8vw,6.5rem) var(--gutter)' }}>
        <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <span className="lm-eyebrow"><span className="lm-rule" />Perfumes Árabes Originais</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--t-display)', lineHeight: 1.02, letterSpacing: '-0.01em', color: 'var(--text-1)', margin: 0 }}>
            A assinatura olfativa que faz você ser <em style={{ fontStyle: 'italic', color: 'var(--gold-300)' }}>lembrado</em>.
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--t-lead)', color: 'var(--cream-200)', lineHeight: 1.5, margin: 0, maxWidth: 560 }}>
            Fragrâncias árabes com alta fixação e projeção poderosa — o luxo, a presença e os elogios dos importados de grife, por uma fração do preço.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '6px' }}>
            <Btn variant="primary" size="lg" iconRight="arrow-right" onClick={() => onNav('catalog')}>Explorar Catálogo</Btn>
            <Btn variant="secondary" size="lg" iconLeft="message-circle">Falar no WhatsApp</Btn>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px', marginTop: '14px' }}>
            {[['shield-check', '100% Originais'], ['flame', 'Fixação 8h+'], ['truck', 'Frete Brasil']].map(([ic, t]) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--cream-200)' }}>
                <Icon n={ic} size={18} style={{ color: 'var(--gold-400)' }} />{t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CountdownStrip() {
  const [t, setT] = useState(3 * 3600 + 42 * 60 + 18);
  useEffect(() => { const id = setInterval(() => setT((v) => (v > 0 ? v - 1 : 0)), 1000); return () => clearInterval(id); }, []);
  const h = String(Math.floor(t / 3600)).padStart(2, '0');
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  const s = String(t % 60).padStart(2, '0');
  const cell = (v) => <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-on-gold)', background: 'var(--ink-950)', borderRadius: 8, padding: '6px 10px', minWidth: 40, textAlign: 'center', display: 'inline-block' }}>{v}</span>;
  return (
    <div style={{ background: 'linear-gradient(90deg,var(--gold-500),var(--gold-300))', }}>
      <div className="lm-container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '16px', padding: '14px var(--gutter)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-on-gold)', letterSpacing: '0.02em' }}>
          <Icon n="zap" size={18} />OFERTA RELÂMPAGO — 10% OFF extra no Pix termina em
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>{cell(h)}<b style={{ color: 'var(--text-on-gold)' }}>:</b>{cell(m)}<b style={{ color: 'var(--text-on-gold)' }}>:</b>{cell(s)}</span>
      </div>
    </div>
  );
}

function BandRow({ children, band, style }) {
  return <section style={{ background: band ? 'var(--surface-band)' : 'var(--surface-page)', padding: 'var(--section-y) 0', ...style }}><div className="lm-container">{children}</div></section>;
}

function ScentProfiles({ onNav }) {
  const profiles = [
    ['Amadeirado', 'flame', 'Cedro, sândalo, oud — presença marcante'],
    ['Doce / Gourmand', 'candy', 'Baunilha, caramelo — envolvente e elogiado'],
    ['Cítrico Fresco', 'citrus', 'Bergamota, limão — leve e versátil'],
    ['Oriental Ambarado', 'sparkles', 'Âmbar, resinas — sofisticado e quente'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Encontre seu estilo" title="Por perfil olfativo" />
      <div className="lm-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px' }}>
        {profiles.map(([t, ic, d]) => (
          <div key={t} onClick={() => onNav('catalog')} style={{ cursor: 'pointer', padding: '26px 22px', borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '12px', transition: 'all var(--dur-base) var(--ease-out)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-gold-strong)'; e.currentTarget.style.transform = 'var(--lift)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.transform = 'none'; }}>
            <span style={{ width: 48, height: 48, borderRadius: 'var(--radius-pill)', background: 'var(--accent-soft)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-300)' }}><Icon n={ic} size={22} /></span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.4rem', color: 'var(--text-1)', margin: 0 }}>{t}</h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--text-3)', lineHeight: 1.5, margin: 0 }}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function GenderTiles({ onNav }) {
  const tiles = [
    ['Masculino', 'Intenso, especiado, marcante', 'asad.jpg'],
    ['Feminino', 'Doce, cremoso, envolvente', 'yara.jpg'],
    ['Unissex', 'Sofisticado e compartilhável', 'club-de-nuit-untold.jpg'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Para cada presença" title="Compre por gênero" />
      <div className="lm-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '18px' }}>
        {tiles.map(([g, d, img]) => (
          <div key={g} onClick={() => onNav('catalog', g)} style={{ position: 'relative', cursor: 'pointer', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', aspectRatio: '3/2.1', display: 'flex' }}>
            <img src={`../../assets/products/${img}`} alt={g} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.62)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 30%,var(--ink-950) 100%)' }} />
            <div style={{ position: 'relative', zIndex: 2, alignSelf: 'flex-end', padding: '24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.8rem', color: 'var(--text-1)', margin: 0 }}>{g}</h3>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--cream-200)' }}>{d}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-300)', marginTop: '4px' }}>Ver coleção <Icon n="arrow-right" size={15} /></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ValueCompare() {
  const rows = [
    ['Preço médio', 'R$ 180 – 220', 'R$ 600 – 1.200'],
    ['Fixação', 'Alta a Muito Alta (8h+)', 'Alta'],
    ['Projeção', 'Poderosa', 'Variável'],
    ['Originalidade', '100% original lacrado', 'Original'],
    ['Custo-benefício', 'Excelente', 'Baixo'],
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-6)' }}>
      <SectionHeader align="center" eyebrow="Vale cada real" title="Mesma presença. Uma fração do preço." subtitle="Performance de importado de grife, sem o preço de grife. Veja a diferença honesta." />
      <div style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-gold)', maxWidth: 760, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr' }}>
          {['', 'Árabe (LM)', 'Designer de grife'].map((h, i) => (
            <div key={i} style={{ padding: '16px 18px', background: i === 1 ? 'linear-gradient(180deg,var(--gold-500),var(--gold-600))' : 'var(--surface-raised)', color: i === 1 ? 'var(--text-on-gold)' : 'var(--text-3)', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.875rem', textAlign: i === 0 ? 'left' : 'center' }}>{h}</div>
          ))}
          {rows.map((r, ri) => r.map((c, ci) => (
            <div key={`${ri}-${ci}`} style={{ padding: '15px 18px', borderTop: '1px solid var(--border-subtle)', background: ci === 1 ? 'var(--accent-soft)' : 'var(--surface-card)', fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: ci === 0 ? 600 : 400, color: ci === 0 ? 'var(--text-2)' : ci === 1 ? 'var(--gold-200)' : 'var(--text-3)', textAlign: ci === 0 ? 'left' : 'center' }}>{c}</div>
          )))}
        </div>
      </div>
    </div>
  );
}

function WhyArabic() {
  const items = [
    ['flame', 'Performance brutal', 'Fixação de 8h+ e rastro que entra no ambiente antes de você. Projeção que designer nenhum entrega por esse preço.'],
    ['gem', 'Matéria-prima nobre', 'Oud, âmbar, baunilha e resinas de verdade. Concentração de extrait que dura o dia inteiro na pele.'],
    ['heart-handshake', 'Elogios garantidos', '"Que perfume é esse?" — a pergunta que você vai ouvir. Assinaturas marcantes que ninguém esquece.'],
    ['wallet', 'Custo-benefício real', 'A mesma presença dos importados de R$800+ por menos de R$220. Luxo acessível, sem abrir mão de nada.'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Por que árabes" title="O que faz um árabe valer a pena" />
      <div className="lm-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px' }}>
        {items.map(([ic, t, d]) => (
          <div key={t} style={{ padding: '26px 22px', borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ width: 48, height: 48, borderRadius: 'var(--radius-pill)', background: 'var(--accent-soft)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-300)' }}><Icon n={ic} size={22} /></span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.35rem', color: 'var(--text-1)', margin: 0 }}>{t}</h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-3)', lineHeight: 1.55, margin: 0 }}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  const revs = [
    ['Rafael M.', 'Asad — Lattafa', 5, 'Comprei desconfiado e me surpreendi. Fixou o dia inteiro e recebi 3 elogios no primeiro uso. Vale muito.'],
    ['Juliana S.', 'Yara — Lattafa', 5, 'Meu queridinho. Doce na medida, não enjoa e dura horas. Já é o terceiro que compro aqui.'],
    ['Diego A.', 'Club de Nuit Intense', 5, 'Chegou rápido, lacrado e original. Projeção absurda pelo preço. Recomendo de olhos fechados.'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Prova social" title="Quem comprou, recomenda" subtitle="Mais de 12.000 frascos entregues no Brasil — nota média 4,8/5." />
      <div className="lm-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '18px' }}>
        {revs.map(([n, p, r, txt]) => (
          <div key={n} style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Rating value={r} size={16} />
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem', color: 'var(--text-1)', lineHeight: 1.45, margin: 0 }}>“{txt}”</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
              <span style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--gold-600)', color: 'var(--text-on-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.85rem' }}>{n[0]}</span>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-1)' }}>{n} <span style={{ color: 'var(--success)', fontSize: '0.7rem', fontWeight: 600 }}>✓ Compra verificada</span></span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-3)' }}>{p}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'var(--space-7)', alignItems: 'start' }} className="lm-faq">
      <SectionHeader eyebrow="Tirando dúvidas" title="Perguntas frequentes" subtitle="Tudo que você precisa saber antes de garantir sua fragrância." />
      <Accordion defaultOpen={0} items={[
        { q: 'Os perfumes são realmente originais?', a: 'Sim — trabalhamos exclusivamente com perfumes árabes 100% originais e lacrados, das casas Lattafa, Armaf e French Avenue. As comparações com grifes são apenas referência olfativa para você entender o estilo.' },
        { q: 'Não conheço perfumes árabes. Vale a pena?', a: 'Os árabes são hoje referência mundial em fixação e projeção. Entregam a presença dos importados de grife por uma fração do preço — por isso viraram febre no Brasil.' },
        { q: 'Tenho medo de não durar na pele.', a: 'Nossas fragrâncias têm fixação Alta a Muito Alta; muitas passam de 8h e deixam rastro perceptível. Cada produto traz a fixação e a projeção informadas com honestidade.' },
        { q: 'Não sei qual escolher.', a: 'Use os filtros por gênero, ocasião e perfil olfativo, ou chame no WhatsApp: indicamos a fragrância ideal para o seu gosto em minutos.' },
        { q: 'É seguro comprar online?', a: 'Pagamento protegido via AbacatePay (Pix e cartão), produto lacrado, nota fiscal e 7 dias de garantia de troca. Mais de 12.000 pedidos entregues.' },
      ]} />
    </div>
  );
}

function Home({ onOpen, onAdd, onNav }) {
  const featured = window.LM_PRODUCTS.filter((p) => p.bestseller);
  return (
    <div>
      <Hero onNav={onNav} />
      <CountdownStrip />
      <BandRow>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', marginBottom: 'var(--space-6)' }}>
          <SectionHeader eyebrow="Ranking" title="Os mais vendidos" />
          <Btn variant="ghost" size="sm" iconRight="arrow-right" onClick={() => onNav('catalog')}>Ver catálogo completo</Btn>
        </div>
        <div className="lm-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>
          {featured.map((p) => <ProductTile key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} />)}
        </div>
      </BandRow>
      <BandRow band><ScentProfiles onNav={onNav} /></BandRow>
      <BandRow><GenderTiles onNav={onNav} /></BandRow>
      <BandRow band><ValueCompare /></BandRow>
      <BandRow><WhyArabic /></BandRow>
      <BandRow band><Testimonials /></BandRow>
      <BandRow><FAQ /></BandRow>
    </div>
  );
}

Object.assign(window, { Home, BandRow });
