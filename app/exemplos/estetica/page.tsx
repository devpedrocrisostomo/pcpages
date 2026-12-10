import type { Metadata } from 'next';
import { Fraunces } from 'next/font/google';
import { DemoBar, DemoFoot } from '@/components/exemplos/DemoBar';
import { Chat } from '@/components/lp/Icons';
import { exemplo, waDemo } from '@/lib/exemplos';
import './style.css';

const serif = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-lum', display: 'swap' });
const ex = exemplo('estetica');
const wa = waDemo(ex.nicheMsg);

export const metadata: Metadata = {
  title: 'Exemplo: página de vendas para clínica de estética | PC Pages',
  description: 'Demonstração da PC Pages com uma marca fictícia: página de vendas para clínica de estética facial que agenda pelo WhatsApp.',
  robots: { index: false, follow: true },
};

const protocolos = [
  { n: '01', t: 'Limpeza de pele profunda', d: 'Remove cravos e impurezas sem agredir, com hidratação no final. O ponto de partida para quase todo tratamento.', s: '1 sessão · 1h15' },
  { n: '02', t: 'Peeling para manchas', d: 'Uniformiza o tom e clareia manchas de sol e de acne aos poucos, com ácidos escolhidos para a sua pele.', s: '4 sessões · a cada 15 dias' },
  { n: '03', t: 'Microagulhamento', d: 'Estimula colágeno para suavizar marcas de acne, poros dilatados e as primeiras linhas finas.', s: '3 sessões · a cada 30 dias' },
  { n: '04', t: 'Protocolo glow para eventos', d: 'Pele luminosa e descansada para casamento, formatura ou aquela foto importante. Agende com uma semana de antecedência.', s: '2 sessões · na semana do evento' },
];

const linha = [
  ['Avaliação', 'Analisamos sua pele com luz de Wood e conversamos sobre rotina, alimentação e o que te incomoda.'],
  ['Primeira sessão', 'Você já sai com a pele mais limpa e com a rotina de cuidados em casa anotada.'],
  ['30 dias', 'Textura mais lisa e menos oleosidade. É quando a maioria das clientes percebe a diferença no espelho.'],
  ['90 dias', 'Tom mais uniforme e manchas mais claras. Revisamos o protocolo juntas.'],
];

const faq = [
  ['Serve para pele sensível?', 'Sim. Na avaliação ajustamos produtos e intensidade. Se algum procedimento não for indicado para você, a gente fala.'],
  ['Posso pegar sol depois?', 'Depois de peeling e microagulhamento, evite sol direto por alguns dias e use protetor. Você recebe as orientações por escrito.'],
  ['Quanto custa?', 'Os valores dependem do protocolo. Envie uma mensagem e mandamos a tabela atualizada com as opções de pagamento.'],
  ['Atendem aos sábados?', 'Sim, das 9h às 14h. Os horários de sábado costumam fechar primeiro.'],
];

export default function Lumina() {
  return <div className={`ex-lum ${serif.variable}`}>
    <DemoBar ex={ex} />

    <header className="lum-top"><div className="lum-wrap lum-top-in">
      <span className="lum-logo">Lúmina<i>estética facial</i></span>
      <a className="lum-link" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-estetica-topo">Agendar avaliação</a>
    </div></header>

    <main>
      <section className="lum-hero"><div className="lum-wrap lum-hero-grid">
        <div className="lum-hero-copy">
          <p className="lum-over">Meireles · Fortaleza</p>
          <h1>Pele bonita <em>sem filtro</em>, com um plano feito para você.</h1>
          <p className="lum-lead">Tratamentos faciais para acne, manchas e textura, com avaliação antes de qualquer procedimento e acompanhamento a cada sessão.</p>
          <a className="lum-btn" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-estetica-hero"><Chat size={20} /> Quero avaliar minha pele</a>
          <p className="lum-small">Resposta no WhatsApp em até 1 hora, de segunda a sábado.</p>
        </div>
        <div className="lum-art" aria-hidden="true">
          <div className="lum-arch"><span className="lum-sun" /><span className="lum-face" /></div>
          <div className="lum-tag lum-tag1">Hidratação<b>+ glow</b></div>
          <div className="lum-tag lum-tag2">Avaliação<b>de pele</b></div>
        </div>
      </div></section>

      <section className="lum-strip" aria-label="Diferenciais"><div className="lum-wrap"><ul>
        <li>Avaliação antes de qualquer procedimento</li><li>Produtos dermatológicos</li><li>Uma profissional do início ao fim</li><li>Ambiente reservado</li>
      </ul></div></section>

      <section className="lum-sec"><div className="lum-wrap lum-intro">
        <h2>Você já tentou de tudo na pele, e nada parece durar?</h2>
        <p>Produto bom usado do jeito errado não resolve. Na Lúmina, cada tratamento começa entendendo a sua pele, sua rotina e o que você quer ver no espelho. Depois a gente monta um protocolo com começo, meio e fim.</p>
      </div></section>

      <section className="lum-sec lum-rose"><div className="lum-wrap">
        <h2 className="lum-h2c">Protocolos mais procurados</h2>
        <div className="lum-proto">{protocolos.map(p => <article key={p.n}>
          <span className="lum-n">{p.n}</span>
          <div><h3>{p.t}</h3><p>{p.d}</p></div>
          <span className="lum-s">{p.s}</span>
        </article>)}</div>
      </div></section>

      <section className="lum-sec"><div className="lum-wrap">
        <h2 className="lum-h2c">O que esperar, mês a mês</h2>
        <ol className="lum-line">{linha.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        <p className="lum-note">Os resultados variam de pessoa para pessoa. Na avaliação você recebe uma expectativa honesta para o seu caso.</p>
      </div></section>

      <section className="lum-sec lum-dark"><div className="lum-wrap lum-quote">
        <blockquote>“Fiz a avaliação achando que iam me empurrar um pacote. Saí com uma rotina simples, e três meses depois parei de usar base no dia a dia.”</blockquote>
        <p>Mariana, 29 anos · cliente desde 2025</p>
      </div></section>

      <section className="lum-sec"><div className="lum-wrap lum-pro">
        <div className="lum-pro-pic" aria-hidden="true"><span>CB</span></div>
        <div>
          <p className="lum-over">Quem vai cuidar de você</p>
          <h2>Camila Brito</h2>
          <p>Esteticista formada pela Universidade de Fortaleza, com pós-graduação em estética facial avançada. São oito anos atendendo peles do clima de Fortaleza: sol forte, calor e oleosidade o ano inteiro.</p>
        </div>
      </div></section>

      <section className="lum-sec lum-rose"><div className="lum-wrap lum-faqw">
        <h2 className="lum-h2c">Perguntas frequentes</h2>
        <div className="lum-faq">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="lum-final"><div className="lum-wrap">
        <h2>Sua pele merece <em>um plano</em>, não um palpite.</h2>
        <a className="lum-btn" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-estetica-final"><Chat size={20} /> Agendar avaliação no WhatsApp</a>
        <p className="lum-small">Rua ilustrativa, 123 · Meireles · Fortaleza · Seg a sex 9h às 19h, sáb 9h às 14h</p>
      </div></section>
    </main>

    <DemoFoot ex={ex} />
    <a className="lum-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Agendar no WhatsApp" data-track="whatsapp-exemplo-estetica-flutuante"><Chat size={28} /></a>
  </div>;
}
