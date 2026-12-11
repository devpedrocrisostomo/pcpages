'use client';

import { useMemo, useState } from 'react';
import { Beef, CupSoda, Drumstick, IceCreamCone, Salad, Sandwich, type LucideIcon } from 'lucide-react';

type Item = { id: string; cat: string; name: string; desc: string; price: number; old?: number; tag?: string; icon: LucideIcon; tone: string };

const cats = ['Mais pedidos', 'Burgers', 'Porções', 'Bebidas', 'Sobremesas'];

const items: Item[] = [
  { id: 'b1', cat: 'Mais pedidos', name: 'Brasa Clássico', desc: 'Pão brioche, blend 160 g, queijo prato, alface, tomate e molho da casa.', price: 29.9, tag: 'Mais vendido', icon: Sandwich, tone: '#FFE7A3' },
  { id: 'b2', cat: 'Mais pedidos', name: 'Combo Casal', desc: '2 Brasa Clássico, batata média e 2 refrigerantes lata.', price: 74.9, old: 84.8, tag: 'Economize R$9,90', icon: Beef, tone: '#FFD3B8' },
  { id: 'b3', cat: 'Burgers', name: 'Smash Duplo', desc: 'Dois smash de 90 g, cheddar, cebola caramelizada e picles.', price: 32.9, icon: Sandwich, tone: '#FFE7A3' },
  { id: 'b4', cat: 'Burgers', name: 'Bacon Trigo', desc: 'Blend 160 g, bacon crocante, cheddar e maionese defumada.', price: 34.9, icon: Beef, tone: '#FFD3B8' },
  { id: 'b5', cat: 'Burgers', name: 'Verde da Casa', desc: 'Burger de grão-de-bico, queijo coalho, rúcula e tomate seco.', price: 31.9, tag: 'Vegetariano', icon: Salad, tone: '#D4F0C9' },
  { id: 'p1', cat: 'Porções', name: 'Batata rústica', desc: 'Com páprica e alho. Acompanha maionese verde.', price: 19.9, icon: Drumstick, tone: '#FFEFC9' },
  { id: 'p2', cat: 'Porções', name: 'Frango crocante', desc: '10 tiras empanadas com molho barbecue.', price: 27.9, icon: Drumstick, tone: '#FFD9A8' },
  { id: 'd1', cat: 'Bebidas', name: 'Refrigerante lata', desc: 'Coca-Cola, Guaraná ou Sprite. 350 ml.', price: 6.5, icon: CupSoda, tone: '#D6E4F5' },
  { id: 'd2', cat: 'Bebidas', name: 'Suco natural', desc: 'Cajá, acerola ou maracujá. 500 ml.', price: 9.9, icon: CupSoda, tone: '#FFE2C2' },
  { id: 's1', cat: 'Sobremesas', name: 'Milk-shake de Ovomaltine', desc: '400 ml com chantilly.', price: 18.9, icon: IceCreamCone, tone: '#EADBF7' },
  { id: 's2', cat: 'Sobremesas', name: 'Brownie com sorvete', desc: 'Brownie quente e uma bola de creme.', price: 16.9, icon: IceCreamCone, tone: '#F1DCCB' },
];

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function Cardapio() {
  const [mode, setMode] = useState<'mesa' | 'delivery'>('mesa');
  const [cat, setCat] = useState(cats[0]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState('');
  const [mesa, setMesa] = useState('7');
  const [endereco, setEndereco] = useState('');
  const [obs, setObs] = useState('');

  const lines = useMemo(() => items.filter(i => cart[i.id]).map(i => ({ ...i, qty: cart[i.id] })), [cart]);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const taxa = mode === 'delivery' && count ? 6 : 0;
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0) + taxa;

  const change = (id: string, d: number) => setCart(c => {
    const n = Math.max(0, (c[id] || 0) + d);
    const next = { ...c };
    if (n) next[id] = n; else delete next[id];
    return next;
  });

  const pedido = [
    `*Pedido — Brasa & Trigo* (${mode === 'mesa' ? `Mesa ${mesa}` : 'Delivery'})`,
    nome ? `Nome: ${nome}` : null,
    '',
    ...lines.map(l => `${l.qty}x ${l.name} — ${brl(l.qty * l.price)}`),
    taxa ? `Taxa de entrega — ${brl(taxa)}` : null,
    `*Total: ${brl(total)}*`,
    mode === 'delivery' && endereco ? `Endereço: ${endereco}` : null,
    obs ? `Obs.: ${obs}` : null,
  ].filter((l): l is string => l !== null).join('\n');

  const canSend = count > 0 && (mode === 'mesa' || endereco.trim().length > 4);
  const shown = items.filter(i => i.cat === cat);

  return <div className="cd">
    <header className="cd-head">
      <div className="cd-brand">
        <span className="cd-logo" aria-hidden="true">B&amp;T</span>
        <div><h1>Brasa &amp; Trigo</h1><p>Hamburgueria artesanal · Aldeota</p></div>
      </div>
      <div className="cd-info"><span className="is-open">● Aberto até 23h</span><span>Entrega 30–45 min</span><span>Pix e cartão</span></div>
      <div className="cd-mode" role="group" aria-label="Tipo de pedido">
        <button type="button" aria-pressed={mode === 'mesa'} onClick={() => setMode('mesa')}>Estou na mesa</button>
        <button type="button" aria-pressed={mode === 'delivery'} onClick={() => setMode('delivery')}>Delivery</button>
      </div>
    </header>

    <nav className="cd-cats" aria-label="Categorias">
      {cats.map(c => <button key={c} type="button" className="dm-chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
    </nav>

    <section className="cd-sec" aria-live="polite">
      <h2>{cat}</h2>
      {shown.map(i => {
        const Icon = i.icon;
        const q = cart[i.id] || 0;
        return <article key={i.id} className="cd-item">
          <div>
            <h3>{i.name}</h3>
            <p>{i.desc}</p>
            <div className="cd-price"><b>{brl(i.price)}</b>{i.old ? <s>{brl(i.old)}</s> : null}{i.tag ? <span className="cd-tag">{i.tag}</span> : null}</div>
          </div>
          <div>
            <div className="cd-thumb" style={{ background: i.tone }} aria-hidden="true"><Icon strokeWidth={1.6} /></div>
            {q ? <div className="cd-qty">
              <button type="button" onClick={() => change(i.id, -1)} aria-label={`Tirar um ${i.name}`}>−</button>
              <span aria-label={`${q} no pedido`}>{q}</span>
              <button type="button" onClick={() => change(i.id, 1)} aria-label={`Adicionar mais um ${i.name}`}>+</button>
            </div> : <button type="button" className="cd-add" onClick={() => change(i.id, 1)} aria-label={`Adicionar ${i.name}`}>Adicionar</button>}
          </div>
        </article>;
      })}
    </section>

    {count > 0 && !open ? <div className="cd-bag">
      <div className="cd-bag-txt"><small>{count} {count === 1 ? 'item' : 'itens'}</small><b>{brl(total)}</b></div>
      <button type="button" className="dm-btn" onClick={() => setOpen(true)}>Ver pedido</button>
    </div> : null}

    {open ? <div className="cd-sheet-bg" onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="cd-sheet" role="dialog" aria-modal="true" aria-labelledby="cd-sheet-t">
        <div className="cd-sheet-head"><h2 id="cd-sheet-t">Seu pedido</h2><button type="button" className="cd-close" onClick={() => setOpen(false)} aria-label="Fechar">×</button></div>
        <ul className="cd-lines">
          {lines.map(l => <li key={l.id}><span>{l.qty}x {l.name}</span><span>{brl(l.qty * l.price)}</span></li>)}
          {taxa ? <li><span>Taxa de entrega</span><span>{brl(taxa)}</span></li> : null}
        </ul>
        <div className="cd-total"><span>Total</span><span>{brl(total)}</span></div>
        <label className="cd-field">Seu nome<input value={nome} onChange={e => setNome(e.target.value)} autoComplete="given-name" placeholder="Como te chamamos?" /></label>
        {mode === 'mesa'
          ? <label className="cd-field">Mesa<select value={mesa} onChange={e => setMesa(e.target.value)}>{Array.from({ length: 15 }, (_, i) => String(i + 1)).map(n => <option key={n}>{n}</option>)}</select></label>
          : <label className="cd-field">Endereço de entrega<input value={endereco} onChange={e => setEndereco(e.target.value)} autoComplete="street-address" placeholder="Rua, número e bairro" /></label>}
        <label className="cd-field">Observação<textarea rows={2} value={obs} onChange={e => setObs(e.target.value)} placeholder="Ex.: sem cebola" /></label>
        <a className="dm-btn" aria-disabled={!canSend} href={canSend ? `https://wa.me/?text=${encodeURIComponent(pedido)}` : undefined} target="_blank" rel="noopener noreferrer" onClick={e => { if (!canSend) e.preventDefault(); }} style={canSend ? undefined : { opacity: .45 }}>Enviar pedido pelo WhatsApp</a>
        <p className="cd-hint">Na versão real, o pedido vai direto para o WhatsApp do restaurante. Aqui você escolhe para quem enviar.</p>
      </div>
    </div> : null}
  </div>;
}
