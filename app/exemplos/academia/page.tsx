import type { Metadata } from 'next';
import { Anton } from 'next/font/google';
import { DemoBar, DemoFoot } from '@/components/exemplos/DemoBar';
import { Chat, Check } from '@/components/lp/Icons';
import { exemplo, waDemo } from '@/lib/exemplos';
import './style.css';

const display = Anton({ subsets: ['latin'], weight: '400', variable: '--f-fja', display: 'swap' });
const ex = exemplo('academia');
const wa = waDemo(ex.nicheMsg);

export const metadata: Metadata = {
  title: 'Exemplo: página de vendas para academia | PC Pages',
  description: 'Demonstração da PC Pages com uma marca fictícia: página de vendas para academia, com aula experimental e matrícula pelo WhatsApp.',
  robots: { index: false, follow: true },
};

const modalidades = [
  ['Musculação', 'Área com 80 aparelhos e instrutor no salão em todos os horários.'],
  ['Funcional', 'Turmas de 45 minutos, no máximo 12 alunos, para queimar e ganhar condicionamento.'],
  ['Spinning', 'Aulas com luz e música, do iniciante ao avançado.'],
  ['Lutas', 'Muay thai e jiu-jítsu, com turmas separadas por nível.'],
];

const horarios: [string, string, string][] = [
  ['Seg a sex', '5h às 23h', 'Musculação liberada o dia todo'],
  ['Sábado', '7h às 18h', 'Funcional às 8h e 10h'],
  ['Domingo e feriados', '8h às 13h', 'Musculação'],
];

const planos = [
  { n: 'Mensal', p: '129', d: 'sem fidelidade', itens: ['Musculação', 'Avaliação física', 'App de treino'], top: false },
  { n: 'Anual', p: '99', d: 'por mês, no cartão', itens: ['Musculação e todas as aulas', 'Avaliação física a cada 3 meses', 'App de treino', '1 mês para congelar'], top: true },
  { n: 'Semestral', p: '114', d: 'por mês, no cartão', itens: ['Musculação e funcional', 'Avaliação física', 'App de treino'], top: false },
];

const faq = [
  ['Nunca treinei. Vou me perder?', 'Não. Na primeira semana um instrutor monta o seu treino e acompanha a execução de perto até você pegar o jeito.'],
  ['Tem taxa de matrícula?', 'Nos planos semestral e anual, não. No mensal a taxa é de R$ 49.'],
  ['Tem estacionamento?', 'Sim, gratuito para alunos, com 60 vagas.'],
  ['Como funciona a aula experimental?', 'Você agenda pelo WhatsApp, vem com roupa de treino e faz uma aula ou um treino guiado. Não precisa pagar nada.'],
];

export default function Forja() {
  return <div className={`ex-fja ${display.variable}`}>
    <DemoBar ex={ex} />

    <header className="fja-top"><div className="fja-wrap fja-top-in">
      <span className="fja-logo">FORJA<b>.</b></span>
      <nav aria-label="Seções"><a href="#modalidades">Modalidades</a><a href="#horarios">Horários</a><a href="#planos">Planos</a></nav>
      <a className="fja-btn fja-btn-sm" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-academia-topo">Aula grátis</a>
    </div></header>

    <main>
      <section className="fja-hero"><div className="fja-wrap">
        <p className="fja-tag"><span /> Messejana · Fortaleza · aberta das 5h às 23h</p>
        <h1>Treine <span>de verdade</span>.<br />Comece esta semana.</h1>
        <div className="fja-hero-row">
          <p className="fja-lead">Musculação, funcional, spinning e lutas no mesmo lugar, com instrutor no salão em todos os horários. Faça uma aula experimental sem pagar nada.</p>
          <a className="fja-btn" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-academia-hero"><Chat size={20} /> Agendar aula experimental</a>
        </div>
        <ul className="fja-nums">
          <li><b>1.800 m²</b>de área de treino</li>
          <li><b>80</b>aparelhos</li>
          <li><b>18h</b>abertos por dia</li>
          <li><b>60</b>vagas de estacionamento</li>
        </ul>
      </div></section>

      <div className="fja-marquee" aria-hidden="true"><div><span>SEM FILA NOS APARELHOS</span><span>INSTRUTOR NO SALÃO</span><span>AR-CONDICIONADO</span><span>SEM FILA NOS APARELHOS</span><span>INSTRUTOR NO SALÃO</span><span>AR-CONDICIONADO</span></div></div>

      <section className="fja-sec" id="modalidades"><div className="fja-wrap">
        <h2>Modalidades</h2>
        <div className="fja-mods">{modalidades.map(([t, d], i) => <article key={t}><span>0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>

      <section className="fja-sec fja-light" id="horarios"><div className="fja-wrap fja-two">
        <div><h2>Horários</h2><p className="fja-muted">Treine antes do trabalho, no almoço ou depois da faculdade.</p></div>
        <table className="fja-table"><caption className="fja-sr">Horário de funcionamento</caption><tbody>
          {horarios.map(([d, h, o]) => <tr key={d}><th scope="row">{d}</th><td><b>{h}</b><small>{o}</small></td></tr>)}
        </tbody></table>
      </div></section>

      <section className="fja-sec" id="planos"><div className="fja-wrap">
        <h2>Planos</h2>
        <div className="fja-plans">{planos.map(p => <article key={p.n} className={p.top ? 'is-top' : ''}>
          {p.top && <span className="fja-flag">Mais escolhido</span>}
          <h3>{p.n}</h3>
          <p className="fja-price"><small>R$</small>{p.p}<small>,90</small></p>
          <p className="fja-d">{p.d}</p>
          <ul>{p.itens.map(i => <li key={i}><Check size={16} />{i}</li>)}</ul>
          <a className={p.top ? 'fja-btn' : 'fja-btn fja-btn-line'} href={wa} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-exemplo-academia-plano-${p.n.toLowerCase()}`}>Quero o {p.n.toLowerCase()}</a>
        </article>)}</div>
      </div></section>

      <section className="fja-sec fja-quote"><div className="fja-wrap">
        <blockquote>“Já tinha desistido de três academias. Aqui o instrutor lembra do meu nome e corrige meu treino. Seis meses sem faltar.”</blockquote>
        <p>Diego, aluno há 6 meses</p>
      </div></section>

      <section className="fja-sec fja-light"><div className="fja-wrap fja-two">
        <div><h2>Dúvidas</h2></div>
        <div className="fja-faq">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="fja-final"><div className="fja-wrap">
        <h2>Sua primeira aula é por nossa conta.</h2>
        <a className="fja-btn fja-btn-dark" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-academia-final"><Chat size={20} /> Agendar no WhatsApp</a>
      </div></section>
    </main>

    <DemoFoot ex={ex} />
    <a className="fja-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Agendar no WhatsApp" data-track="whatsapp-exemplo-academia-flutuante"><Chat size={28} /></a>
  </div>;
}
