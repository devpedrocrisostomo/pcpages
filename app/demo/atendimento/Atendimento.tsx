'use client';

import { useEffect, useState } from 'react';

type Etapa = 'recebido' | 'andamento' | 'concluido';
type Card = { id: number; cliente: string; assunto: string; resp: string; prazo: string; prio: boolean; etapa: Etapa };

const etapas: { id: Etapa; nome: string; cor: string }[] = [
  { id: 'recebido', nome: 'Recebido', cor: '#8FA6C4' },
  { id: 'andamento', nome: 'Em andamento', cor: '#FFC61A' },
  { id: 'concluido', nome: 'Concluído', cor: '#2E9E6A' },
];
const equipe = ['Rafael', 'Lívia', 'Diego', 'Camila'];
const KEY = 'pc-pages.demo-atendimento.v1';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dia = (offset: number) => { const d = new Date(); d.setDate(d.getDate() + offset); return iso(d); };
const hoje = () => dia(0);

const inicial = (): Card[] => [
  { id: 1, cliente: 'Padaria Sol Nascente', assunto: 'Ar-condicionado pingando no salão', resp: 'Rafael', prazo: dia(0), prio: true, etapa: 'recebido' },
  { id: 2, cliente: 'Clínica Vida Plena', assunto: 'Manutenção preventiva de 6 aparelhos', resp: 'Lívia', prazo: dia(3), prio: false, etapa: 'recebido' },
  { id: 3, cliente: 'Escritório Moura', assunto: 'Orçamento de instalação split 12.000 BTUs', resp: 'Camila', prazo: dia(1), prio: false, etapa: 'recebido' },
  { id: 4, cliente: 'Mercadinho Bom Preço', assunto: 'Câmara fria sem gelar', resp: 'Diego', prazo: dia(-1), prio: true, etapa: 'andamento' },
  { id: 5, cliente: 'Hotel Beira-Mar', assunto: 'Troca de capacitor, quarto 204', resp: 'Rafael', prazo: dia(0), prio: false, etapa: 'andamento' },
  { id: 6, cliente: 'Academia Ritmo', assunto: 'Limpeza de filtros', resp: 'Lívia', prazo: dia(-2), prio: false, etapa: 'concluido' },
];

const fmt = (iso: string) => { const [, m, d] = iso.split('-'); return `${d}/${m}`; };

export function Atendimento() {
  const [cards, setCards] = useState<Card[]>(inicial);
  const [ready, setReady] = useState(false);
  const [quem, setQuem] = useState('Todos');
  const [cliente, setCliente] = useState('');
  const [assunto, setAssunto] = useState('');
  const [resp, setResp] = useState(equipe[0]);
  const [prazo, setPrazo] = useState(dia(1));

  // Guarda o quadro só neste navegador, para a demonstração continuar igual ao recarregar.
  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s) setCards(JSON.parse(s)); } catch { /* sem armazenamento: segue com os dados iniciais */ }
    setReady(true);
  }, []);
  useEffect(() => { if (!ready) return; try { localStorage.setItem(KEY, JSON.stringify(cards)); } catch { /* ignorado */ } }, [cards, ready]);

  const mover = (id: number, d: 1 | -1) => setCards(cs => cs.map(c => {
    if (c.id !== id) return c;
    const i = etapas.findIndex(e => e.id === c.etapa) + d;
    return etapas[i] ? { ...c, etapa: etapas[i].id } : c;
  }));

  const criar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliente.trim() || !assunto.trim()) return;
    setCards(cs => [{ id: Math.max(0, ...cs.map(c => c.id)) + 1, cliente: cliente.trim(), assunto: assunto.trim(), resp, prazo, prio: false, etapa: 'recebido' }, ...cs]);
    setCliente(''); setAssunto('');
  };

  const atrasado = (c: Card) => c.etapa !== 'concluido' && c.prazo < hoje();
  const visiveis = quem === 'Todos' ? cards : cards.filter(c => c.resp === quem);
  const abertos = visiveis.filter(c => c.etapa !== 'concluido');

  return <div className="at dm-wrap">
    <div className="at-head">
      <div><small>Clima Norte Refrigeração · Atendimentos</small><h1>Quadro da equipe</h1></div>
    </div>

    <div className="at-stats" aria-live="polite">
      <div><small>Em aberto</small><b>{abertos.length}</b></div>
      <div><small>Atrasados</small><b style={{ color: 'var(--warn)' }}>{abertos.filter(atrasado).length}</b></div>
      <div><small>Vencem hoje</small><b>{abertos.filter(c => c.prazo === hoje()).length}</b></div>
      <div><small>Concluídos</small><b>{visiveis.filter(c => c.etapa === 'concluido').length}</b></div>
    </div>

    <form className="at-form" onSubmit={criar} aria-label="Nova solicitação">
      <label>Cliente<input value={cliente} onChange={e => setCliente(e.target.value)} placeholder="Nome do cliente" required /></label>
      <label className="wide">O que precisa<input value={assunto} onChange={e => setAssunto(e.target.value)} placeholder="Ex.: aparelho fazendo barulho" required /></label>
      <label>Responsável<select value={resp} onChange={e => setResp(e.target.value)}>{equipe.map(n => <option key={n}>{n}</option>)}</select></label>
      <label>Prazo<input type="date" value={prazo} onChange={e => setPrazo(e.target.value)} required /></label>
      <button type="submit" className="dm-btn">Registrar</button>
    </form>

    <div className="at-tools">
      <label htmlFor="at-quem">Ver de</label>
      <select id="at-quem" value={quem} onChange={e => setQuem(e.target.value)}><option>Todos</option>{equipe.map(n => <option key={n}>{n}</option>)}</select>
      <button type="button" className="at-reset" onClick={() => setCards(inicial())}>Recomeçar a demonstração</button>
    </div>

    <div className="at-board">
      {etapas.map((et, ei) => {
        const lista = visiveis.filter(c => c.etapa === et.id);
        return <section key={et.id} className="at-col" aria-labelledby={`at-${et.id}`}>
          <div className="at-col-head"><h2 id={`at-${et.id}`}><i style={{ background: et.cor }} />{et.nome}</h2><span>{lista.length}</span></div>
          <div className="at-cards">
            {lista.length === 0 ? <p className="at-empty">Nada aqui.</p> : lista.map(c => <article key={c.id} className={`at-card${atrasado(c) ? ' is-late' : ''}`}>
              <h3>{c.assunto}</h3>
              <p>{c.cliente}</p>
              <div className="at-meta">
                <span>{c.resp}</span>
                <span className={atrasado(c) ? 'late' : ''}>{atrasado(c) ? `Atrasado · ${fmt(c.prazo)}` : c.prazo === hoje() ? 'Vence hoje' : `Prazo ${fmt(c.prazo)}`}</span>
                {c.prio ? <span className="prio">Prioridade</span> : null}
              </div>
              <div className="at-move">
                {ei > 0 ? <button type="button" onClick={() => mover(c.id, -1)} aria-label={`Voltar "${c.assunto}" para ${etapas[ei - 1].nome}`}>← Voltar</button> : null}
                {ei < etapas.length - 1 ? <button type="button" className="fwd" onClick={() => mover(c.id, 1)} aria-label={`Mover "${c.assunto}" para ${etapas[ei + 1].nome}`}>{ei === 0 ? 'Começar' : 'Concluir'} →</button> : null}
              </div>
            </article>)}
          </div>
        </section>;
      })}
    </div>
  </div>;
}
