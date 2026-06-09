/* LM Importados storefront — Catalog / listing page */
const { useState } = React;

function Catalog({ onOpen, onAdd, filter, query, setFilter }) {
  const [sort, setSort] = useState('relevancia');
  let items = window.LM_PRODUCTS.slice();

  const genders = ['Todos', 'Masculino', 'Feminino', 'Unissex'];
  const activeGender = ['Masculino', 'Feminino', 'Unissex'].includes(filter) ? filter : 'Todos';
  const bestOnly = filter === 'Mais vendidos';

  if (bestOnly) items = items.filter((p) => p.bestseller);
  else if (activeGender !== 'Todos') items = items.filter((p) => p.gender === activeGender);

  if (query) {
    const q = query.toLowerCase();
    items = items.filter((p) => (p.name + p.brand + p.inspiration + p.gender + p.profile).toLowerCase().includes(q));
  }
  if (sort === 'menor') items.sort((a, b) => a.price - b.price);
  if (sort === 'maior') items.sort((a, b) => b.price - a.price);
  if (sort === 'avaliados') items.sort((a, b) => b.rating - a.rating);

  return (
    <div>
      <div style={{ background: 'var(--surface-band)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="lm-container" style={{ padding: 'var(--space-7) var(--gutter) var(--space-6)' }}>
          <SectionHeader eyebrow="Catálogo completo" title={bestOnly ? 'Mais vendidos' : activeGender === 'Todos' ? 'Todas as fragrâncias' : `Perfumes ${activeGender.toLowerCase()}s`} subtitle="Perfumes árabes 100% originais, com fixação e projeção informadas com honestidade." />
        </div>
      </div>
      <div className="lm-container" style={{ padding: 'var(--space-6) var(--gutter) var(--section-y)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {genders.map((g) => (
              <button key={g} onClick={() => setFilter(g === 'Todos' ? 'Todos' : g)} style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', fontWeight: 600, padding: '9px 18px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border-gold)', background: (activeGender === g && !bestOnly) ? 'var(--gold-400)' : 'transparent', color: (activeGender === g && !bestOnly) ? 'var(--text-on-gold)' : 'var(--gold-300)', transition: 'all var(--dur-fast) var(--ease-out)' }}>{g}</button>
            ))}
            <button onClick={() => setFilter('Mais vendidos')} style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', fontWeight: 600, padding: '9px 18px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border-gold)', background: bestOnly ? 'var(--gold-400)' : 'transparent', color: bestOnly ? 'var(--text-on-gold)' : 'var(--gold-300)' }}>★ Mais vendidos</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--text-3)' }}>{items.length} produtos</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--text-1)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-pill)', padding: '9px 14px', cursor: 'pointer' }}>
              <option value="relevancia">Relevância</option>
              <option value="avaliados">Mais avaliados</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>
        </div>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-8) 0', fontFamily: 'var(--font-sans)', color: 'var(--text-3)' }}>Nenhum perfume encontrado. Tente outro filtro ou fale no WhatsApp.</div>
        ) : (
          <div className="lm-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>
            {items.map((p) => <ProductTile key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} />)}
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { Catalog });
