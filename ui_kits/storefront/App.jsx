/* LM Importados storefront — App shell: routing, cart state, toast */
const { useState, useEffect, useRef } = React;

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{ position: 'fixed', top: 84, left: '50%', transform: 'translateX(-50%)', zIndex: 1100, display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 18px', borderRadius: 'var(--radius-pill)', background: 'var(--surface-raised)', border: '1px solid var(--border-gold-strong)', boxShadow: 'var(--shadow-lg)', animation: 'lmToast .3s var(--ease-out)' }}>
      <span style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--success)', color: '#06301d', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon n="check" size={16} /></span>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--text-1)', fontWeight: 500 }}>{toast}</span>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo" style={{ position: 'fixed', left: 22, bottom: 22, zIndex: 300, width: 48, height: 48, borderRadius: '50%', background: 'var(--gold-400)', color: 'var(--text-on-gold)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
      <Icon n="chevron-up" size={24} />
    </button>
  );
}

function App() {
  const [route, setRoute] = useState('home');
  const [product, setProduct] = useState(null);
  const [filter, setFilter] = useState('Todos');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const [conf, setConf] = useState(null);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [route, product]);

  const toastT = useRef(null);
  const flash = (msg) => { setToast(msg); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToast(null), 2200); };

  const nav = (r, f) => { if (f) setFilter(f); if (r !== 'catalog') setQuery(''); setRoute(r); };
  const openProduct = (p) => { setProduct(p); setRoute('product'); };
  const addToCart = (p, qty = 1) => {
    setCart((c) => { const ex = c.find((x) => x.id === p.id); return ex ? c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + qty } : x)) : [...c, { id: p.id, qty }]; });
    flash(`${p.name} adicionado à sacola`);
  };
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const finishOrder = (total, pay) => { setConf({ total, pay }); setRoute('confirm'); setCart([]); };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AnnouncementBar />
      <Header cartCount={cartCount} onNav={nav} onCart={() => setRoute('cart')} query={query} setQuery={setQuery} />
      <div style={{ flex: 1 }}>
        {route === 'home' && <Home onOpen={openProduct} onAdd={(p) => addToCart(p, 1)} onNav={nav} />}
        {route === 'catalog' && <Catalog onOpen={openProduct} onAdd={(p) => addToCart(p, 1)} filter={filter} setFilter={setFilter} query={query} />}
        {route === 'product' && product && <Product p={product} onAdd={addToCart} onOpen={openProduct} onNav={nav} />}
        {route === 'cart' && <Cart cart={cart} setCart={setCart} onNav={nav} onDone={finishOrder} />}
        {route === 'confirm' && conf && <Confirmation total={conf.total} pay={conf.pay} onNav={nav} />}
      </div>
      <Footer onNav={nav} />
      <FloatingWhatsApp />
      <BackToTop />
      <Toast toast={toast} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
