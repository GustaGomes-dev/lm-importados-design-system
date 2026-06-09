/* LM Importados storefront — Cart, Checkout (AbacatePay/Pix) & Confirmation */
const { useState } = React;
const BRL = window.LM_BRL;

const FREE_SHIP = 199;
const SHIP_COST = 24.9;

function PixQR() {
  // Deterministic pseudo-QR placeholder (mock only — not a real code)
  const cells = [];
  let seed = 7;
  for (let i = 0; i < 441; i++) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; cells.push(seed % 100 < 48); }
  return (
    <div style={{ width: 168, height: 168, background: '#fff', borderRadius: 10, padding: 10, flex: 'none' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(21,1fr)', gridTemplateRows: 'repeat(21,1fr)', width: '100%', height: '100%' }}>
        {cells.map((on, i) => <div key={i} style={{ background: on ? '#0a0a0a' : 'transparent' }} />)}
      </div>
    </div>
  );
}

function Stepper({ step }) {
  const steps = ['Sacola', 'Identificação', 'Pagamento'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, background: i <= step ? 'var(--gold-400)' : 'var(--surface-raised)', color: i <= step ? 'var(--text-on-gold)' : 'var(--text-3)', border: '1px solid', borderColor: i <= step ? 'var(--gold-400)' : 'var(--border-subtle)' }}>{i < step ? '✓' : i + 1}</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', fontWeight: 600, color: i <= step ? 'var(--text-1)' : 'var(--text-3)' }}>{s}</span>
          </div>
          {i < steps.length - 1 && <span style={{ width: 30, height: 1, background: 'var(--border-subtle)' }} />}
        </React.Fragment>
      ))}
    </div>
  );
}

function Field({ label, ...rest }) {
  const [f, setF] = useState(false);
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-sans)' }}>
      <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-2)' }}>{label}</span>
      <input onFocus={() => setF(true)} onBlur={() => setF(false)} {...rest} style={{ height: 48, padding: '0 14px', background: 'var(--surface-card)', border: `1.5px solid ${f ? 'var(--gold-400)' : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-sm)', color: 'var(--text-1)', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', outline: 'none', boxShadow: f ? 'var(--ring-gold)' : 'none' }} />
    </label>
  );
}

function SummaryRow({ label, value, accent, strong }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-sans)', fontSize: strong ? '1.05rem' : '0.875rem', fontWeight: strong ? 700 : 400, color: accent ? 'var(--pix)' : strong ? 'var(--text-1)' : 'var(--text-2)' }}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}

function Cart({ cart, setCart, onNav, onDone }) {
  const [step, setStep] = useState(0);
  const [pay, setPay] = useState('pix');
  const lines = cart.map((c) => ({ ...window.LM_BY_ID[c.id], qty: c.qty }));
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const totalQty = lines.reduce((s, l) => s + l.qty, 0);
  const bundle = totalQty >= 2 ? subtotal * 0.15 : 0;
  const afterBundle = subtotal - bundle;
  const shipping = afterBundle >= FREE_SHIP ? 0 : (lines.length ? SHIP_COST : 0);
  const pixDisc = pay === 'pix' ? afterBundle * 0.10 : 0;
  const total = afterBundle + shipping - pixDisc;
  const freeGap = Math.max(0, FREE_SHIP - afterBundle);
  const pct = Math.min(100, (afterBundle / FREE_SHIP) * 100);

  const setQty = (id, q) => setCart(cart.map((c) => (c.id === id ? { ...c, qty: q } : c)));
  const remove = (id) => setCart(cart.filter((c) => c.id !== id));

  if (lines.length === 0) {
    return (
      <div className="lm-container" style={{ padding: 'var(--space-9) var(--gutter)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
        <span style={{ width: 70, height: 70, borderRadius: '50%', background: 'var(--surface-card)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-300)' }}><Icon n="shopping-bag" size={30} /></span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '2rem', color: 'var(--text-1)', margin: 0 }}>Sua sacola está vazia</h2>
        <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-3)', margin: 0 }}>Que tal garantir sua próxima assinatura olfativa?</p>
        <Btn variant="primary" size="lg" iconRight="arrow-right" onClick={() => onNav('catalog')}>Explorar catálogo</Btn>
      </div>
    );
  }

  return (
    <div className="lm-container" style={{ padding: 'var(--space-7) var(--gutter) var(--section-y)' }}>
      <Stepper step={step} />
      <div className="lm-checkout" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-7)', alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* free shipping progress */}
          <div style={{ padding: '14px 16px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-2)', marginBottom: '10px' }}>
              {freeGap > 0 ? <span>Faltam <b style={{ color: 'var(--gold-300)' }}>{BRL(freeGap)}</b> para o <b>frete grátis</b> 🚚</span> : <span style={{ color: 'var(--success)', fontWeight: 600 }}>✓ Você ganhou frete grátis!</span>}
            </div>
            <div style={{ height: 7, borderRadius: 99, background: 'var(--ink-700)', overflow: 'hidden' }}><div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg,var(--gold-500),var(--gold-300))', transition: 'width var(--dur-slow) var(--ease-out)' }} /></div>
          </div>

          {step === 0 && lines.map((l) => (
            <div key={l.id} style={{ display: 'flex', gap: '16px', padding: '16px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ width: 92, height: 92, flex: 'none', borderRadius: 'var(--radius-sm)', background: 'var(--ink-850)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px' }}>
                <img src={`../../assets/products/${l.img}`} alt={l.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-gold)' }}>{l.brand}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.3rem', color: 'var(--text-1)' }}>{l.name}</div>
                  </div>
                  <button onClick={() => remove(l.id)} aria-label="Remover" style={{ background: 'transparent', border: 'none', color: 'var(--text-4)', cursor: 'pointer', height: 'fit-content' }}><Icon n="trash-2" size={18} /></button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                  <QtyStepper value={l.qty} onChange={(q) => setQty(l.id, q)} size="sm" />
                  <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1.1rem', color: 'var(--text-1)' }}>{BRL(l.price * l.qty)}</span>
                </div>
              </div>
            </div>
          ))}

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '22px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.5rem', color: 'var(--text-1)', margin: 0 }}>Seus dados e entrega</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <Field label="Nome completo" placeholder="Seu nome" /><Field label="WhatsApp / Telefone" placeholder="(11) 99999-9999" />
                <Field label="E-mail" placeholder="voce@email.com" /><Field label="CPF" placeholder="000.000.000-00" />
                <Field label="CEP" placeholder="00000-000" /><Field label="Número" placeholder="123" />
                <div style={{ gridColumn: '1 / -1' }}><Field label="Endereço" placeholder="Rua, bairro, cidade — UF" /></div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[['pix', 'Pix', 'zap', '10% OFF'], ['card', 'Cartão', 'credit-card', 'até 6x']].map(([id, t, ic, tag]) => (
                  <button key={id} onClick={() => setPay(id)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderRadius: 'var(--radius-md)', cursor: 'pointer', background: pay === id ? 'var(--accent-soft)' : 'var(--surface-card)', border: `1.5px solid ${pay === id ? 'var(--gold-400)' : 'var(--border-subtle)'}` }}>
                    <Icon n={ic} size={22} style={{ color: 'var(--gold-300)' }} />
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <b style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: 'var(--text-1)' }}>{t}</b>
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'var(--pix)' }}>{tag}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div style={{ padding: '22px', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
                {pay === 'pix' ? (
                  <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <PixQR />
                    <div style={{ flex: 1, minWidth: 200, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <b style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text-1)' }}>Pague com Pix e ganhe 10%</b>
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-3)' }}>Escaneie o QR Code ou copie o código. A confirmação é <b style={{ color: 'var(--success)' }}>imediata</b> via AbacatePay.</span>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'var(--ink-900)', border: '1px solid var(--border-subtle)', borderRadius: 8, padding: '10px 12px' }}>
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>00020126…AbacatePay…5204000053039865802BR</span>
                        <Btn variant="secondary" size="sm">Copiar</Btn>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div style={{ gridColumn: '1 / -1' }}><Field label="Número do cartão" placeholder="0000 0000 0000 0000" /></div>
                    <Field label="Validade" placeholder="MM/AA" /><Field label="CVV" placeholder="123" />
                    <div style={{ gridColumn: '1 / -1' }}><Field label="Nome no cartão" placeholder="Como impresso" /></div>
                  </div>
                )}
              </div>
            </div>
          )}

          <button onClick={() => (step === 0 ? onNav('catalog') : setStep(step - 1))} style={{ alignSelf: 'flex-start', background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Icon n="chevron-left" size={16} />{step === 0 ? 'Continuar comprando' : 'Voltar'}</button>
        </div>

        {/* RIGHT summary */}
        <div style={{ position: 'sticky', top: 92, display: 'flex', flexDirection: 'column', gap: '14px', padding: '24px', borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-gold)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.5rem', color: 'var(--text-1)', margin: 0 }}>Resumo do pedido</h3>
          <SummaryRow label={`Subtotal (${totalQty} ${totalQty > 1 ? 'itens' : 'item'})`} value={BRL(subtotal)} />
          {bundle > 0 && <SummaryRow label="Desconto Leve 2 (15%)" value={`− ${BRL(bundle)}`} accent />}
          <SummaryRow label="Frete" value={shipping === 0 ? 'Grátis' : BRL(shipping)} />
          {pixDisc > 0 && <SummaryRow label="Desconto Pix (10%)" value={`− ${BRL(pixDisc)}`} accent />}
          <div style={{ height: 1, background: 'var(--border-subtle)', margin: '4px 0' }} />
          <SummaryRow label="Total" value={BRL(total)} strong />
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-3)' }}>ou {6}x de {BRL(total / 6)} sem juros no cartão</span>

          {step < 2 ? (
            <Btn variant="primary" size="lg" full iconRight="arrow-right" onClick={() => setStep(step + 1)}>{step === 0 ? 'Finalizar compra' : 'Ir para pagamento'}</Btn>
          ) : (
            <Btn variant={pay === 'pix' ? 'pix' : 'primary'} size="lg" full iconLeft={pay === 'pix' ? 'zap' : 'lock'} onClick={() => onDone(total, pay)}>{pay === 'pix' ? 'Confirmar pagamento Pix' : 'Pagar com cartão'}</Btn>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'var(--text-3)' }}>
            <Icon n="lock" size={14} />Pagamento criptografado · AbacatePay
          </div>
        </div>
      </div>
    </div>
  );
}

function Confirmation({ total, pay, onNav }) {
  return (
    <div className="lm-container lm-aura" style={{ padding: 'var(--space-9) var(--gutter)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
      <span style={{ width: 86, height: 86, borderRadius: '50%', background: 'color-mix(in srgb,var(--success) 18%,transparent)', border: '1px solid var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}><Icon n="check" size={42} /></span>
      <span className="lm-eyebrow"><span className="lm-rule" />Pedido confirmado</span>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(2.2rem,4vw,3.2rem)', color: 'var(--text-1)', margin: 0 }}>Obrigado! Sua assinatura está a caminho.</h1>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: 'var(--text-2)', maxWidth: 560, margin: 0, lineHeight: 1.6 }}>
        Recebemos seu pagamento {pay === 'pix' ? 'via Pix' : 'no cartão'} de <b style={{ color: 'var(--gold-200)' }}>{BRL(total)}</b>. Você receberá a confirmação e o código de rastreio no WhatsApp e no e-mail. Pedido <b>#LM-20473</b>.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '6px' }}>
        <Btn variant="whatsapp" size="md" iconLeft="message-circle">Acompanhar no WhatsApp</Btn>
        <Btn variant="secondary" size="md" onClick={() => onNav('home')}>Voltar à loja</Btn>
      </div>
    </div>
  );
}

Object.assign(window, { Cart, Confirmation });
