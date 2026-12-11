import type { Metadata } from 'next';
import Link from 'next/link';
import { CookieNoticeTrigger } from '@/components/CookieNotice';
import { PcPagesLogo } from '@/components/PcPagesLogo';
import { Arrow, Check, Chat } from '@/components/lp/Icons';
import { servicos } from '@/lib/sistemas';
import '../lp.css';
import './sistemas.css';

export const metadata: Metadata = {
  title: 'PC Pages | Sistemas, cardápio digital e automações',
  description: 'Cardápio digital, painel de gestão, sistema de atendimento, automações e sites para pequenas empresas. Menos planilha, mais controle da operação.',
};

const wa = (msg: string) => `https://wa.me/5585991376560?text=${encodeURIComponent(msg)}`;
const whatsapp = wa('Olá, Pedro! Vim pela página de sistemas e quero organizar minha operação.');

const dores = [
  ['Pedido anotado no papel', 'e cliente esperando enquanto alguém procura o preço.'],
  ['Atendimento perdido no grupo', 'e ninguém sabe quem ficou responsável.'],
  ['Relatório montado na mão', 'toda segunda-feira, copiando de três planilhas.'],
];

const steps = [
  ['Diagnóstico', 'Uma conversa para mapear a rotina e achar o gargalo que mais custa tempo.'],
  ['Proposta', 'Escopo, prazo e preço fechados antes de começar. Sem surpresa no meio.'],
  ['Primeira versão', 'Você usa uma versão funcionando em poucos dias e aponta o que ajustar.'],
  ['Implantação', 'Treino rápido com a equipe e suporte nas primeiras semanas de uso.'],
];

const faq = [
  ['Preciso trocar o sistema que já uso?', 'Na maioria das vezes, não. Sempre que possível eu integro com o que você já tem, como o sistema do provedor, a planilha ou o WhatsApp.'],
  ['Quanto custa?', 'Depende do tamanho do problema. Depois do diagnóstico você recebe uma proposta com preço fechado em até 24 horas. Um cardápio digital, por exemplo, é bem mais simples que um sistema sob medida.'],
  ['Tem mensalidade?', 'Só quando há hospedagem de banco de dados ou suporte contínuo, e isso fica claro na proposta. Cardápio e site estático podem não ter custo mensal.'],
  ['Funciona no celular?', 'Sim. Tudo é pensado primeiro para o celular, porque é nele que a sua equipe e os seus clientes estão.'],
  ['E os meus dados?', 'Ficam com você. Uso hospedagens conhecidas, com acesso por usuário, e entrego tudo documentado.'],
];

export default function Sistemas() {
  return <main className="lp sx">
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

    <header className="top"><div className="wrap top-in">
      <Link href="/" className="logo" aria-label="PC Pages, início"><PcPagesLogo /></Link>
      <nav aria-label="Navegação principal"><Link href="/">Landing pages</Link><a href="#servicos">Serviços</a><a href="#demos">Demonstrações</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="btn btn-sm" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-nav-sistemas">Pedir diagnóstico</a>
    </div></header>

    <section className="phero sx-hero" id="inicio"><div className="wrap hero-grid">
      <div className="phero-copy" id="conteudo" tabIndex={-1}>
        <p className="sx-kicker">Sistemas e automações</p>
        <h1>Menos planilha, mais controle da operação.</h1>
        <p className="lead">Cardápio digital, painel de gestão, sistema de atendimento e automações para pequenas empresas. Feito sob medida, no celular, e integrado ao que você já usa.</p>
        <div className="phero-actions">
          <a className="btn btn-lg" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-hero-sistemas"><Chat size={20} /> Conversar no WhatsApp</a>
          <a className="quiet" href="#demos">Testar as demonstrações</a>
        </div>
      </div>
      <div className="sx-hero-art" aria-hidden="true">
        <div className="sx-screen">
          <div className="sx-screen-top"><i /><i /><i /><span>Painel · hoje</span></div>
          <div className="sx-kpis"><span><small>Atendimentos</small><b>128</b></span><span><small>Concluídos</small><b>94%</b></span><span className="is-warn"><small>Atrasados</small><b>3</b></span></div>
          <div className="sx-bars">{[30, 46, 62, 88, 74, 52, 66, 92, 58, 40].map((h, i) => <u key={i} style={{ height: `${h}%` }} className={i === 7 ? 'is-peak' : ''} />)}</div>
          <ul className="sx-rows"><li><em className="st-ok" />Instalação · Rua das Flores<b>Concluído</b></li><li><em className="st-run" />Reparo · Centro<b>Em andamento</b></li><li><em className="st-new" />Troca de plano<b>Recebido</b></li></ul>
        </div>
        <div className="sx-phone"><div className="sx-phone-in"><b>Cardápio</b><span /><span /><span /><i>Enviar pedido</i></div></div>
      </div>
    </div></section>

    <section className="statement"><div className="wrap">
      <p>Se a sua empresa ainda depende de caderno, planilha e memória, ela trabalha mais do que precisa.</p>
    </div></section>

    <section className="block white"><div className="wrap">
      <ul className="sx-dores">{dores.map(([t, d]) => <li key={t}><b>{t}</b> {d}</li>)}</ul>
    </div></section>

    <section className="block" id="servicos"><div className="wrap">
      <div className="head"><h2>O que eu faço</h2><p>Escolha o que resolve a sua dor agora. Dá para começar com um e somar os outros depois.</p></div>
      <ul className="sx-grid">{servicos.map((s, i) => <li key={s.slug} className={`sx-card${s.demo ? ' has-demo' : ''}`}>
        <span className="sx-n">{String(i + 1).padStart(2, '0')}</span>
        <h3>{s.name}</h3>
        <p className="sx-pitch">{s.pitch}</p>
        <ul className="sx-points">{s.points.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul>
        <p className="sx-for">{s.forWho}</p>
        <div className="sx-card-actions">
          {s.demo ? <Link className="btn btn-sm" href={s.demo.href}>{s.demo.label} <Arrow size={16} /></Link> : null}
          <a className={s.demo ? 'quiet' : 'btn btn-sm btn-line'} href={wa(`Olá, Pedro! Quero saber mais sobre ${s.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-servico-${s.slug}`}>Pedir orçamento</a>
        </div>
      </li>)}</ul>
    </div></section>

    <section className="block ink" id="demos"><div className="wrap">
      <div className="head"><h2>Teste antes de conversar</h2><p>Três demonstrações funcionando, com empresas e dados fictícios. Abra no celular e mexa à vontade.</p></div>
      <ul className="work">
        {servicos.filter(s => s.demo).map(s => <li key={s.slug}><Link href={s.demo!.href}><span className="work-name">{s.name}</span><span className="work-what">{s.forWho}</span><Arrow size={30} className="work-arrow" /></Link></li>)}
      </ul>
    </div></section>

    <section className="block"><div className="wrap">
      <div className="head"><h2>Como funciona</h2><p>Você acompanha cada etapa pelo WhatsApp e aprova antes da próxima.</p></div>
      <ol className="process">{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="block line-top" id="duvidas"><div className="wrap split">
      <div className="head"><h2>Dúvidas comuns</h2><p>Se a sua não estiver aqui, é só perguntar no WhatsApp.</p></div>
      <div className="faq">{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>

    <section className="closing"><div className="wrap closing-in">
      <h2>Me conte como é a sua rotina. Eu mostro onde dá para ganhar tempo.</h2>
      <a className="btn btn-ink btn-lg" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-footer-sistemas"><Chat size={20} /> Conversar no WhatsApp</a>
    </div></section>

    <footer className="foot"><div className="wrap foot-in">
      <span className="logo"><PcPagesLogo size={26} light /></span>
      <span>PC Pages é um serviço da PC Solutions. Fortaleza, CE, atendendo todo o Brasil.</span>
      <nav aria-label="Informações legais"><Link href="/privacidade">Privacidade</Link><Link href="/cookies">Cookies</Link><Link href="/seguranca">Segurança</Link><CookieNoticeTrigger /></nav>
    </div></footer>

    <a className="wa-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp" data-track="whatsapp-float-sistemas"><Chat size={28} /></a>
  </main>;
}
