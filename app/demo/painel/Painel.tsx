'use client';

import { useMemo, useState } from 'react';

type Periodo = 'hoje' | '7d' | '30d';
type Status = 'Concluída' | 'Em andamento' | 'Atrasada' | 'Agendada';
type OS = { id: number; tipo: string; bairro: string; tecnico: string; hora: string; status: Status };

const horas = ['8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h', '19h'];

const dados: Record<Periodo, { label: string; kpis: { atend: number; atendVar: number; inst: number; instVar: number; atrasadas: number; sla: number }; picos: number[]; assuntos: [string, number][] }> = {
  hoje: {
    label: 'Hoje',
    kpis: { atend: 128, atendVar: 12, inst: 14, instVar: 3, atrasadas: 3, sla: 94 },
    picos: [6, 9, 14, 12, 7, 8, 11, 13, 19, 16, 9, 4],
    assuntos: [['Sem conexão', 41], ['Lentidão', 27], ['Troca de senha do Wi-Fi', 18], ['Segunda via de boleto', 15], ['Mudança de endereço', 9]],
  },
  '7d': {
    label: '7 dias',
    kpis: { atend: 812, atendVar: -4, inst: 86, instVar: 9, atrasadas: 11, sla: 91 },
    picos: [41, 58, 77, 70, 44, 52, 66, 81, 104, 92, 55, 28],
    assuntos: [['Sem conexão', 236], ['Lentidão', 181], ['Segunda via de boleto', 122], ['Troca de senha do Wi-Fi', 97], ['Upgrade de plano', 48]],
  },
  '30d': {
    label: '30 dias',
    kpis: { atend: 3390, atendVar: 6, inst: 352, instVar: 14, atrasadas: 37, sla: 92 },
    picos: [170, 236, 318, 297, 181, 214, 271, 339, 431, 388, 229, 117],
    assuntos: [['Sem conexão', 988], ['Lentidão', 741], ['Segunda via de boleto', 520], ['Troca de senha do Wi-Fi', 406], ['Upgrade de plano', 233]],
  },
};

const ordens: OS[] = [
  { id: 4821, tipo: 'Instalação', bairro: 'Messejana', tecnico: 'Carlos', hora: '08:30', status: 'Concluída' },
  { id: 4822, tipo: 'Reparo · sem sinal', bairro: 'Centro', tecnico: 'Júlia', hora: '09:10', status: 'Atrasada' },
  { id: 4823, tipo: 'Troca de roteador', bairro: 'Aldeota', tecnico: 'Marcos', hora: '10:00', status: 'Em andamento' },
  { id: 4824, tipo: 'Instalação', bairro: 'Parangaba', tecnico: 'Carlos', hora: '11:00', status: 'Em andamento' },
  { id: 4825, tipo: 'Reparo · lentidão', bairro: 'Benfica', tecnico: 'Ana', hora: '13:30', status: 'Agendada' },
  { id: 4826, tipo: 'Mudança de endereço', bairro: 'Montese', tecnico: 'Júlia', hora: '14:00', status: 'Agendada' },
  { id: 4827, tipo: 'Reparo · fibra rompida', bairro: 'Maraponga', tecnico: 'Marcos', hora: '08:00', status: 'Atrasada' },
  { id: 4828, tipo: 'Instalação', bairro: 'Cocó', tecnico: 'Ana', hora: '09:00', status: 'Concluída' },
  { id: 4829, tipo: 'Instalação', bairro: 'Fátima', tecnico: 'Carlos', hora: '15:30', status: 'Agendada' },
  { id: 4830, tipo: 'Reparo · sem sinal', bairro: 'Jacarecanga', tecnico: 'Ana', hora: '07:45', status: 'Atrasada' },
];

const badge: Record<Status, string> = { 'Concluída': 'ok', 'Em andamento': 'run', 'Atrasada': 'late', 'Agendada': '' };
const filtros: ('Todas' | Status)[] = ['Todas', 'Atrasada', 'Em andamento', 'Agendada', 'Concluída'];
const nf = (n: number) => n.toLocaleString('pt-BR');

export function Painel() {
  const [p, setP] = useState<Periodo>('hoje');
  const [f, setF] = useState<(typeof filtros)[number]>('Todas');
  const d = dados[p];
  const max = Math.max(...d.picos);
  const pico = d.picos.indexOf(max);
  const topAssunto = d.assuntos[0][1];
  const lista = useMemo(() => (f === 'Todas' ? ordens : ordens.filter(o => o.status === f)), [f]);
  const contagem = (s: Status) => ordens.filter(o => o.status === s).length;

  return <div className="pn dm-wrap">
    <div className="pn-head">
      <div><small>NetVale Fibra · Monitor</small><h1>Visão da operação</h1></div>
      <div className="pn-period" role="group" aria-label="Período">
        {(Object.keys(dados) as Periodo[]).map(k => <button key={k} type="button" aria-pressed={p === k} onClick={() => setP(k)}>{dados[k].label}</button>)}
      </div>
    </div>

    <div className="pn-kpis" aria-live="polite">
      <div className="pn-kpi"><small>Atendimentos</small><b>{nf(d.kpis.atend)}</b><span className={d.kpis.atendVar >= 0 ? 'up' : 'down'}>{d.kpis.atendVar >= 0 ? '▲' : '▼'} {Math.abs(d.kpis.atendVar)}% vs período anterior</span></div>
      <div className="pn-kpi"><small>Instalações</small><b>{nf(d.kpis.inst)}</b><span className="up">▲ {d.kpis.instVar}% vs período anterior</span></div>
      <div className="pn-kpi"><small>Ordens atrasadas</small><b style={{ color: 'var(--warn)' }}>{nf(d.kpis.atrasadas)}</b><span>Precisam de atenção</span></div>
      <div className="pn-kpi is-dark"><small>Resolvidos no prazo</small><b>{d.kpis.sla}%</b><span style={{ color: '#9BAABC' }}>Meta: 90%</span></div>
    </div>

    <div className="pn-grid">
      <section className="pn-card" aria-labelledby="pn-picos">
        <h2 id="pn-picos">Em que horário o atendimento aumenta</h2>
        <p>Chamados abertos por hora ({d.label.toLowerCase()}). Use para montar a escala.</p>
        <div className="pn-chart" role="img" aria-label={`Pico às ${horas[pico]}, com ${nf(max)} chamados`}>
          {d.picos.map((v, i) => <div key={i} className={`pn-col${i === pico ? ' is-peak' : ''}`}><em>{nf(v)}</em><i style={{ height: `${(v / max) * 100}%` }} /></div>)}
        </div>
        <div className="pn-axis" aria-hidden="true">{horas.map(h => <span key={h}>{h}</span>)}</div>
        <p className="pn-peak"><b>Pico às {horas[pico]}.</b> Coloque mais gente no atendimento entre {horas[Math.max(0, pico - 1)]} e {horas[Math.min(horas.length - 1, pico + 1)]}.</p>
      </section>

      <section className="pn-card" aria-labelledby="pn-assuntos">
        <h2 id="pn-assuntos">Qual problema mais se repete</h2>
        <p>Assuntos mais abertos. Bom para treinar a equipe e criar respostas prontas.</p>
        <ol className="pn-rank" style={{ marginTop: 12 }}>
          {d.assuntos.map(([a, n]) => <li key={a}><span>{a}</span><b>{nf(n)}</b><u><i style={{ width: `${(n / topAssunto) * 100}%` }} /></u></li>)}
        </ol>
      </section>
    </div>

    <section className="pn-card" style={{ marginTop: 14 }} aria-labelledby="pn-os">
      <h2 id="pn-os">Como estão as ordens de serviço</h2>
      <p>Instalações e reparos de hoje, com técnico responsável.</p>
      <div className="pn-filters" role="group" aria-label="Filtrar por status">
        {filtros.map(x => <button key={x} type="button" className="dm-chip" aria-pressed={f === x} onClick={() => setF(x)}>{x}{x !== 'Todas' ? ` (${contagem(x)})` : ''}</button>)}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="pn-table">
          <thead><tr><th>OS</th><th>Serviço</th><th className="hide-sm">Bairro</th><th className="hide-sm">Técnico</th><th className="hide-sm">Horário</th><th>Status</th></tr></thead>
          <tbody>
            {lista.map(o => <tr key={o.id} className={o.status === 'Atrasada' ? 'is-late' : ''}>
              <td>#{o.id}</td><td>{o.tipo}</td><td className="hide-sm">{o.bairro}</td><td className="hide-sm">{o.tecnico}</td><td className="hide-sm">{o.hora}</td>
              <td><span className={`pn-badge ${badge[o.status]}`}>{o.status}</span></td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>

    <div className="pn-int">
      <p><b>Integrações.</b> Os números vêm direto do sistema que o provedor já usa, sem digitar nada de novo.</p>
      <ul><li><i />IXC</li><li><i />SGP</li><li><i />Planilha</li></ul>
    </div>
  </div>;
}
