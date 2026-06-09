/* LM Importados storefront — Product detail page */
const { useState } = React;
const BRL = window.LM_BRL;

function StickyBuyBar({ p, qty, setQty, onAdd }) {
  return (
    <div style={{ position: 'sticky', bottom: 0, zIndex: 120, background: 'color-mix(in srgb,var(--ink-950) 92%,transparent)', backdropFilter: 'blur(12px)', borderTop: '1px solid var(--border-gold)' }}>
      <div className="lm-container" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px var(--gutter)' }}>
        <img src={`../../assets/products/${p.img}`} alt="" className="lm-hide-mobile" style={{ width: 44, height: 44, objectFit: 'contain' }} />
        <div className="lm-hide-mobile" style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem', color: 'var(--text-1)' }}>{p.name}</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--pix)' }}>{BRL(p.pix)} no Pix</span>
        </div>
        <div style={{ flex: 1 }} />
        <QtyStepper value={qty} onChange={setQty} size="sm" />
        <Btn variant="primary" size="md" iconLeft="shopping-bag" onClick={() => onAdd(p, qty)}>Adicionar à sacola</Btn>
      </div>
    </div>
  );
}

function Product({ p, onAdd, onOpen, onNav }) {
  const [qty, setQty] = useState(1);
  const also = window.LM_PRODUCTS.filter((x) => x.gender === p.gender && x.id !== p.id).slice(0, 4);

  return (
    <div>
      {/* breadcrumb */}
      <div className="lm-container" style={{ padding: 'var(--space-5) var(--gutter) 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => onNav('home')}>Início</span><Icon n="chevron-right" size={14} />
          <span style={{ cursor: 'pointer' }} onClick={() => onNav('catalog', p.gender)}>{p.gender}</span><Icon n="chevron-right" size={14} />
          <span style={{ color: 'var(--text-2)' }}>{p.name}</span>
        </div>
      </div>

      <div className="lm-container lm-pdp" style={{ padding: 'var(--space-6) var(--gutter) var(--section-y)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'start' }}>
        {/* gallery */}
        <div style={{ position: 'sticky', top: 92 }}>
          <div className="lm-aura" style={{ position: 'relative', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-gold)', background: 'radial-gradient(60% 55% at 50% 40%,color-mix(in srgb,var(--gold-400) 22%,transparent),transparent 70%),var(--ink-850)', aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '34px' }}>
            <span style={{ position: 'absolute', top: 18, left: 18 }}><Badge variant={p.badge.variant}>{p.badge.label}</Badge></span>
            {p.compareAt && <span style={{ position: 'absolute', top: 18, right: 18 }}><Badge variant="sale">−{Math.round((1 - p.price / p.compareAt) * 100)}%</Badge></span>}
            <img src={`../../assets/products/${p.img}`} alt={p.name} style={{ maxHeight: '100%', maxWidth: '72%', objectFit: 'contain', filter: 'drop-shadow(var(--shadow-product))' }} />
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
            {[p.img, also[0]?.img, also[1]?.img].filter(Boolean).map((im, i) => (
              <div key={i} style={{ width: 76, height: 76, borderRadius: 'var(--radius-sm)', border: `1px solid ${i === 0 ? 'var(--border-gold-strong)' : 'var(--border-subtle)'}`, background: 'var(--ink-850)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px' }}>
                <img src={`../../assets/products/${im}`} alt="" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
            ))}
          </div>
        </div>

        {/* info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-gold)' }}>{p.brand} · {p.gender}</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(2.4rem,4vw,3.4rem)', lineHeight: 1.04, color: 'var(--text-1)', margin: 0 }}>{p.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Rating value={p.rating} count={p.reviews} size={17} showScore />
              <Badge variant="stock">Em estoque</Badge>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--text-3)' }}>
            Inspiração olfativa: <span style={{ color: 'var(--text-1)', fontWeight: 600 }}>{p.inspiration}</span>
          </div>

          <Price p={p} size="lg" showInstallments />

          {/* bundle / upsell */}
          <div style={{ borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-gold-strong)', background: 'var(--accent-soft)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Icon n="gift" size={22} style={{ color: 'var(--gold-300)', flex: 'none' }} />
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-2)' }}>
              <b style={{ color: 'var(--gold-200)' }}>Leve 2, ganhe 15% OFF</b> no carrinho. Combine com um feminino ou unissex e economize ainda mais.
            </span>
          </div>

          {/* actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <QtyStepper value={qty} onChange={setQty} />
            <Btn variant="primary" size="lg" iconLeft="shopping-bag" onClick={() => onAdd(p, qty)} style={{ flex: 1, minWidth: 220 }}>Adicionar à sacola</Btn>
          </div>
          <Btn variant="whatsapp" size="md" iconLeft="message-circle" full>Tirar dúvida no WhatsApp</Btn>

          {/* delivery / trust */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', padding: '16px 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
            <TrustBadge icon="shield-check" title="100% Original" subtitle="Lacrado, com nota fiscal" />
            <TrustBadge icon="truck" title="Envio em 24h" subtitle="Receba em 3–7 dias úteis" />
            <TrustBadge icon="badge-percent" title="10% OFF no Pix" subtitle="Aprovação imediata" />
            <TrustBadge icon="refresh-ccw" title="Troca garantida" subtitle="7 dias para trocar" />
          </div>

          {/* attributes */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Tag>Fixação: {p.fixacao}</Tag><Tag>Projeção: {p.projecao}</Tag><Tag>Ocasião: {p.ocasiao}</Tag><Tag>{p.profile}</Tag>
          </div>

          {/* description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.5rem', color: 'var(--text-1)', margin: 0 }}>Sobre a fragrância</h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: 'var(--text-2)', lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
            <div style={{ marginTop: '6px' }}>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-gold)' }}>Notas olfativas</span>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: 'var(--text-2)', lineHeight: 1.6, margin: '8px 0 0' }}>{p.notas}</p>
            </div>
          </div>
        </div>
      </div>

      {/* cross-sell */}
      <BandRow band>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', marginBottom: 'var(--space-6)' }}>
          <SectionHeader eyebrow="Combina com você" title="Você também vai amar" />
          <Btn variant="ghost" size="sm" iconRight="arrow-right" onClick={() => onNav('catalog', p.gender)}>Ver mais {p.gender.toLowerCase()}s</Btn>
        </div>
        <div className="lm-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>
          {also.map((x) => <ProductTile key={x.id} p={x} onOpen={onOpen} onAdd={onAdd} />)}
        </div>
      </BandRow>

      {/* product faq */}
      <BandRow>
        <div className="lm-faq" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'var(--space-7)', alignItems: 'start' }}>
          <SectionHeader eyebrow="Antes de comprar" title="Perguntas sobre este perfume" />
          <Accordion defaultOpen={0} items={[
            { q: 'Este perfume é original?', a: `Sim. O ${p.name} da ${p.brand} é 100% original, lacrado e enviado com nota fiscal.` },
            { q: 'Quanto tempo dura na pele?', a: `Fixação ${p.fixacao} e projeção ${p.projecao} — ideal para ${p.ocasiao.toLowerCase()}. A maioria dos clientes relata 8h+ de duração.` },
            { q: 'Qual o prazo de entrega?', a: 'Despachamos em até 24h úteis. A entrega leva de 3 a 7 dias úteis para a maior parte do Brasil, com código de rastreio.' },
          ]} />
        </div>
      </BandRow>

      <StickyBuyBar p={p} qty={qty} setQty={setQty} onAdd={onAdd} />
    </div>
  );
}

Object.assign(window, { Product });
