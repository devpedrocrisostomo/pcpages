import Link from 'next/link';
import { CookieNoticeTrigger } from '@/components/CookieNotice';
import { PcPagesLogo } from '@/components/PcPagesLogo';
import { BeforeAfter } from '@/components/lp/BeforeAfter';
import { Anatomy } from '@/components/lp/Anatomy';
import { Arrow, Check, Chat } from '@/components/lp/Icons';
import { exemplos } from '@/lib/exemplos';
import './lp.css';

const wa = (msg: string) => `https://wa.me/5585991376560?text=${encodeURIComponent(msg)}`;
const whatsapp = wa('Olá, Pedro! Vim pelo site e quero uma landing page.');

const work = [
  { name: 'PlotTher', what: 'Site institucional com SEO e domínio próprio', url: 'https://plotther.com.br' },
  { name: 'Jr. Zezinho', what: 'Landing page de serviços com contato direto', url: 'https://devpedrocrisostomo.github.io/lpjrzezinho/' },
  { name: 'SalesMind', what: 'Página de produto para um SaaS de atendimento com IA', url: 'https://devpedrocrisostomo.github.io/salesmind/' },
];

const steps = [
  ['Conversa', 'Uns 20 minutos no WhatsApp para entender sua oferta e quem compra de você.'],
  ['Roteiro', 'Você aprova a estrutura e os textos, seção por seção, antes do design.'],
  ['Design e código', 'Primeira versão em poucos dias, com um link para ver no seu celular.'],
  ['No ar', 'Domínio, pixel e WhatsApp configurados. A página já pode receber anúncios.'],
];

type Cell = string | boolean;
const plans = [
  { name: 'Essencial', price: '497', days: '5', featured: false, for: 'Para sair do link na bio.' },
  { name: 'Premium', price: '797', days: '7', featured: true, for: 'Para anunciar com cada clique contando.' },
  { name: 'Premium+', price: '1.197', days: '7', featured: false, for: 'Para quem já anuncia e quer testar e escalar.' },
];
const rows: [string, Cell, Cell, Cell][] = [
  ['Seções', 'Até 5', 'Até 10', 'Até 10'],
  ['Texto de vendas', 'Você envia', 'Escrito por mim', 'Escrito por mim'],
  ['Identidade visual exclusiva', false, true, true],
  ['Botão de WhatsApp com mensagem pronta', true, true, true],
  ['Pixel da Meta e conversões', false, true, true],
  ['SEO e domínio', false, true, true],
  ['Rodadas de ajuste', false, '2', '2'],
  ['Segunda versão para teste A/B', false, false, true],
  ['Página de obrigado com rastreamento', false, false, true],
  ['Integração com CRM', false, false, true],
  ['Suporte depois da entrega', false, false, '30 dias'],
];

const faq = [
  ['Quanto tempo leva?', 'De 5 a 7 dias úteis, conforme o plano, contados a partir do momento em que recebo as informações do seu negócio.'],
  ['Preciso ter os textos prontos?', 'No Essencial, sim. No Premium e no Premium+ eu escrevo a partir da nossa conversa e você aprova antes do design.'],
  ['Hospedagem e domínio estão inclusos?', 'A publicação está inclusa, numa hospedagem moderna sem mensalidade. O domínio fica registrado no seu nome, com custo anual à parte (um .com.br sai por cerca de R$40 por ano).'],
  ['Como é o pagamento?', 'Metade para começar e metade na entrega, por Pix. Também dá para parcelar no cartão.'],
  ['E se eu quiser mudar algo depois?', 'Os planos incluem rodadas de ajuste. Depois da entrega, mudanças pontuais saem com orçamento rápido pelo WhatsApp.'],
];

const cellView = (v: Cell) => (v === true ? <Check size={18} /> : v === false ? <span className="dash" aria-label="Não incluso">–</span> : v);

export default function Home() {
  return <main className="lp">
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

    <header className="top"><div className="wrap top-in">
      <a href="#inicio" className="logo" aria-label="PC Pages, início"><PcPagesLogo /></a>
      <nav aria-label="Navegação principal"><a href="#anatomia">Como a página vende</a><a href="#trabalhos">Trabalhos</a><a href="#planos">Planos</a><Link href="/sistemas">Sistemas</Link><a href="#duvidas">Dúvidas</a></nav>
      <a className="btn btn-sm" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-nav">Pedir orçamento</a>
    </div></header>

    <section className="phero" id="inicio"><div className="wrap hero-grid">
      <div className="phero-copy" id="conteudo" tabIndex={-1}>
        <h1>Pare de mandar clique para o link da bio.</h1>
        <p className="lead">Eu crio a landing page do seu negócio: design próprio, texto de venda e pixel da Meta instalado. No ar em até 7 dias, a partir de R$497.</p>
        <div className="phero-actions">
          <a className="btn btn-lg" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-hero"><Chat size={20} /> Conversar no WhatsApp</a>
          <a className="quiet" href="#planos">Ver os planos</a>
        </div>
        <p className="hero-hint">Arraste o celular e veja a diferença.</p>
      </div>
      <div className="hero-demo"><BeforeAfter /></div>
    </div></section>

    <section className="statement"><div className="wrap">
      <p>O anúncio traz a pessoa. A página decide se ela vira uma conversa.</p>
    </div></section>

    <section className="block white" id="anatomia"><div className="wrap">
      <div className="head"><h2>A ordem da página é o que vende</h2><p>Cada parte responde a uma dúvida na hora em que ela aparece. Role e acompanhe no celular.</p></div>
      <Anatomy />
    </div></section>

    <section className="block ink" id="trabalhos"><div className="wrap">
      <div className="head"><h2>Trabalhos no ar</h2><p>Abra, navegue no celular, veja a velocidade. É o melhor jeito de avaliar.</p></div>
      <ul className="work">{work.map(w => <li key={w.name}><a href={w.url} target="_blank" rel="noopener noreferrer"><span className="work-name">{w.name}</span><span className="work-what">{w.what}</span><Arrow size={30} className="work-arrow" /></a></li>)}</ul>

      <div className="ex-head" id="exemplos"><h3>Exemplos por nicho</h3><p>Páginas de demonstração com marcas fictícias, para você ver como ficaria a do seu ramo.</p></div>
      <ul className="ex-cards">{exemplos.map(e => <li key={e.slug}><a href={e.url} target="_blank" rel="noopener noreferrer" style={{ '--ex-bg': e.bg, '--ex-fg': e.fg, '--ex-ac': e.accent } as React.CSSProperties}>
        <span className="ex-prev" aria-hidden="true"><i /><b>{e.brand}</b><u /><u /><em /></span>
        <span className="ex-niche">{e.niche}</span>
        <span className="ex-what">{e.what}</span>
        <span className="ex-open">Ver a página <Arrow size={16} /></span>
      </a></li>)}</ul>
    </div></section>

    <section className="block"><div className="wrap">
      <div className="head"><h2>Do primeiro papo à página no ar</h2><p>Tudo pelo WhatsApp, e você aprova cada etapa antes da próxima.</p></div>
      <ol className="process">{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="block white" id="planos"><div className="wrap">
      <div className="head"><h2>Planos</h2><p>Preço fechado antes de começar. Metade no início, metade na entrega.</p></div>

      <div className="table-wrap"><table className="plans-table">
        <caption className="sr-only">Comparação entre os planos Essencial, Premium e Premium+</caption>
        <thead><tr>
          <td />
          {plans.map(p => <th key={p.name} scope="col" className={p.featured ? 'col-f' : ''}>
            {p.featured && <span className="flag">O mais pedido</span>}
            <span className="pn">{p.name}</span>
            <span className="pp"><small>R$</small>{p.price}</span>
            <span className="pf">{p.for}</span>
          </th>)}
        </tr></thead>
        <tbody>
          {rows.map(([label, a, b, c]) => <tr key={label}>
            <th scope="row">{label}</th>
            {[a, b, c].map((v, i) => <td key={i} className={plans[i].featured ? 'col-f' : ''}>{cellView(v)}</td>)}
          </tr>)}
          <tr><th scope="row">Prazo de entrega</th>{plans.map(p => <td key={p.name} className={p.featured ? 'col-f' : ''}>{p.days} dias úteis</td>)}</tr>
        </tbody>
        <tfoot><tr>
          <td />
          {plans.map(p => <td key={p.name} className={p.featured ? 'col-f' : ''}>
            <a className={p.featured ? 'btn' : 'btn btn-line'} href={wa(`Olá, Pedro! Quero o plano ${p.name} de landing page.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-plan-${p.name}`}>Escolher o {p.name}</a>
          </td>)}
        </tr></tfoot>
      </table></div>

      <div className="plan-cards">{plans.map((p, pi) => <article key={p.name} className={`plan-card${p.featured ? ' is-f' : ''}`}>
        {p.featured && <span className="flag">O mais pedido</span>}
        <h3>{p.name}</h3>
        <p className="pp"><small>R$</small>{p.price}</p>
        <p className="pf">{p.for}</p>
        <ul>
          {rows.map(r => r[pi + 1] !== false && <li key={r[0]}><Check size={16} /><span>{r[0]}{typeof r[pi + 1] === 'string' ? <>: <b>{r[pi + 1] as string}</b></> : null}</span></li>)}
          <li><Check size={16} /><span>Entrega em <b>{p.days} dias úteis</b></span></li>
        </ul>
        <a className={p.featured ? 'btn' : 'btn btn-line'} href={wa(`Olá, Pedro! Quero o plano ${p.name} de landing page.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-plan-${p.name}`}>Escolher o {p.name}</a>
      </article>)}</div>
    </div></section>

    <section className="block"><div className="wrap about">
      <h2>Quem faz a sua página</h2>
      <div className="about-body">
        <p className="about-lead">Sou Pedro Crisóstomo, desenvolvedor em Fortaleza. Você fala comigo do primeiro áudio até a página no ar, sem atendente e sem repasse para terceiros.</p>
        <p>Trabalho com sites, sistemas e automação para pequenas empresas. Gosto de páginas simples, rápidas e honestas, que explicam bem a oferta e deixam o cliente decidir.</p>
        <dl className="facts">
          <div><dt>Formação</dt><dd>Análise e Desenvolvimento de Sistemas</dd></div>
          <div><dt>Base</dt><dd>Fortaleza, CE</dd></div>
          <div><dt>Atendimento</dt><dd>Todo o Brasil, por WhatsApp</dd></div>
        </dl>
        <a className="quiet" href="https://github.com/devpedrocrisostomo" target="_blank" rel="noopener noreferrer">Ver meu GitHub</a>
      </div>
    </div></section>

    <section className="block ink sys-teaser"><div className="wrap closing-in">
      <div><h2>Também faço sistemas.</h2><p className="sys-teaser-p">Cardápio digital, painel de gestão, sistema de atendimento e automações. Menos planilha, mais controle da operação.</p></div>
      <Link className="btn btn-lg" href="/sistemas" data-track="home-sistemas">Ver sistemas e demonstrações <Arrow size={18} /></Link>
    </div></section>

    <section className="block line-top" id="duvidas"><div className="wrap split">
      <div className="head"><h2>Dúvidas comuns</h2><p>Se a sua não estiver aqui, é só perguntar no WhatsApp.</p></div>
      <div className="faq">{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>

    <section className="closing"><div className="wrap closing-in">
      <h2>Me conte o que você vende. Em até 24 horas você recebe a proposta.</h2>
      <a className="btn btn-ink btn-lg" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp-footer"><Chat size={20} /> Conversar no WhatsApp</a>
    </div></section>

    <footer className="foot"><div className="wrap foot-in">
      <span className="logo"><PcPagesLogo size={26} light /></span>
      <span>PC Pages é um serviço da PC Solutions. Fortaleza, CE, atendendo todo o Brasil.</span>
      <nav aria-label="Informações legais"><Link href="/privacidade">Privacidade</Link><Link href="/cookies">Cookies</Link><Link href="/seguranca">Segurança</Link><CookieNoticeTrigger /></nav>
    </div></footer>

    <a className="wa-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp" data-track="whatsapp-float"><Chat size={28} /></a>
  </main>;
}
