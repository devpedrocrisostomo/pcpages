import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { DemoBar, DemoFoot } from '@/components/exemplos/DemoBar';
import { Chat, Check } from '@/components/lp/Icons';
import { exemplo, waDemo } from '@/lib/exemplos';
import './style.css';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--f-odo', display: 'swap' });
const ex = exemplo('clinica-odontologica');
const wa = waDemo(ex.nicheMsg);

export const metadata: Metadata = {
  title: 'Exemplo: página de vendas para clínica odontológica | PC Pages',
  description: 'Demonstração da PC Pages com uma marca fictícia: página de vendas para clínica odontológica que anuncia na Meta e agenda pelo WhatsApp.',
  robots: { index: false, follow: true },
};

const dores = [
  'Você fecha a boca ou cobre o sorriso na hora da foto',
  'Falta um dente e isso incomoda para mastigar',
  'A prótese solta ou machuca a gengiva',
  'Os dentes estão amarelados, gastos ou desalinhados',
];

const tratamentos = [
  { t: 'Implantes', d: 'Repõe o dente que falta com raiz fixa no osso. Você volta a mastigar de tudo.', p: 'Quem perdeu um ou mais dentes', tempo: 'De 3 a 6 meses' },
  { t: 'Lentes de contato dental', d: 'Lâminas finas de porcelana que corrigem cor, formato e pequenos espaços.', p: 'Quem quer mudar o sorriso sem aparelho', tempo: 'De 2 a 4 sessões' },
  { t: 'Clareamento', d: 'Combinação de consultório e moldeira em casa, acompanhada pelo dentista.', p: 'Quem tem dentes saudáveis e amarelados', tempo: 'Cerca de 3 semanas' },
  { t: 'Alinhadores transparentes', d: 'Placas quase invisíveis, trocadas a cada etapa, no lugar do aparelho fixo.', p: 'Adultos com dentes tortos ou separados', tempo: 'De 6 a 18 meses' },
];

const passos = [
  ['Você chama no WhatsApp', 'Nossa recepção responde em minutos, no horário comercial, e encontra um horário que cabe na sua semana.'],
  ['Avaliação completa', 'Exame clínico, fotos e raio-X digital na própria clínica. Cerca de 40 minutos, sem pressa.'],
  ['Plano por escrito', 'Você sai com o plano de tratamento, prazos e formas de pagamento no papel, para decidir com calma.'],
];

const depo = [
  ['Eu não sorria em foto havia anos. Fiz as lentes e hoje sou a primeira a pedir selfie.', 'Renata, 41 anos'],
  ['Explicaram cada etapa do implante antes de começar. Nada de surpresa no meio do caminho.', 'Carlos, 58 anos'],
  ['Atendimento pontual, sem aquela espera de uma hora na recepção.', 'Juliana, 33 anos'],
];

const faq = [
  ['Quanto custa?', 'Depende do que o seu caso precisa, por isso o valor só sai depois da avaliação. Você recebe o orçamento por escrito e pode parcelar no cartão.'],
  ['O implante dói?', 'O procedimento é feito com anestesia local. Nos dias seguintes pode haver um leve desconforto, controlado com a medicação indicada pelo dentista.'],
  ['Vocês atendem plano odontológico?', 'Atendemos alguns planos para consultas e limpeza. Implantes e estética são particulares. Pergunte pelo seu plano no WhatsApp.'],
  ['Quanto tempo dura a lente de contato dental?', 'Com boa higiene e revisões, a porcelana costuma durar muitos anos. Na avaliação explicamos os cuidados.'],
  ['Onde fica a clínica?', 'Na Aldeota, em Fortaleza, com estacionamento conveniado no prédio.'],
];

export default function OdontoMare() {
  return <div className={`ex-odo ${font.variable}`}>
    <DemoBar ex={ex} />

    <header className="odo-top"><div className="odo-wrap odo-top-in">
      <span className="odo-logo"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 18c4-6 8-6 13 0s9 6 13 0" /><path d="M3 24c4-6 8-6 13 0s9 6 13 0" /></svg>Odonto Maré</span>
      <nav aria-label="Seções"><a href="#tratamentos">Tratamentos</a><a href="#como">Como funciona</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="odo-btn odo-btn-sm" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-odonto-topo">Agendar</a>
    </div></header>

    <main>
      <section className="odo-hero"><div className="odo-wrap odo-hero-grid">
        <div>
          <p className="odo-kicker">Clínica odontológica na Aldeota, Fortaleza</p>
          <h1>Volte a sorrir sem esconder os dentes nas fotos.</h1>
          <p className="odo-lead">Implantes, lentes de contato dental e clareamento, com avaliação completa e plano de tratamento por escrito antes de qualquer decisão.</p>
          <a className="odo-btn" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-odonto-hero"><Chat size={20} /> Agendar minha avaliação</a>
          <ul className="odo-chips"><li><Check size={16} /> Raio-X digital na clínica</li><li><Check size={16} /> Parcelamento no cartão</li><li><Check size={16} /> Estacionamento</li></ul>
        </div>
        <div className="odo-art" aria-hidden="true">
          <div className="odo-circle"><svg viewBox="0 0 200 200"><path className="odo-smile" d="M40 92c18 44 102 44 120 0" /><path className="odo-teeth" d="M52 96h96c-8 22-30 32-48 32s-40-10-48-32z" /><path className="odo-gap" d="M76 97v14M100 98v18M124 97v14" /></svg></div>
          <div className="odo-float odo-f1"><span className="odo-dot" /> Próximo horário<b>amanhã, 9h30</b></div>
          <div className="odo-float odo-f2"><span className="odo-stars">★★★★★</span><b>4,9 no Google</b><small>312 avaliações</small></div>
        </div>
      </div></section>

      <section className="odo-pain"><div className="odo-wrap">
        <h2>Talvez você se reconheça aqui</h2>
        <ul>{dores.map(d => <li key={d}>{d}</li>)}</ul>
        <p>Tudo isso tem tratamento, e o primeiro passo é entender o seu caso. Sem empurrar procedimento que você não precisa.</p>
      </div></section>

      <section className="odo-sec" id="tratamentos"><div className="odo-wrap">
        <div className="odo-head"><h2>Tratamentos</h2><p>Na avaliação o dentista indica o que faz sentido para você. Estes são os mais procurados.</p></div>
        <div className="odo-cards">{tratamentos.map(t => <article key={t.t}>
          <h3>{t.t}</h3><p>{t.d}</p>
          <dl><div><dt>Para quem</dt><dd>{t.p}</dd></div><div><dt>Duração</dt><dd>{t.tempo}</dd></div></dl>
        </article>)}</div>
      </div></section>

      <section className="odo-sec odo-soft" id="como"><div className="odo-wrap">
        <div className="odo-head"><h2>Como é a primeira consulta</h2><p>Você sabe o que vai acontecer antes de chegar.</p></div>
        <ol className="odo-steps">{passos.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div></section>

      <section className="odo-sec"><div className="odo-wrap odo-team">
        <div className="odo-photo" aria-hidden="true"><span>LA</span></div>
        <div>
          <p className="odo-kicker">Quem cuida do seu sorriso</p>
          <h2>Dra. Lívia Andrade</h2>
          <p>Cirurgiã-dentista com especialização em implantodontia e prótese. Atende na Aldeota há 12 anos, com uma equipe de quatro dentistas e protocolos de esterilização conferidos a cada atendimento.</p>
          <p className="odo-cro">Responsável técnica: Dra. Lívia Andrade · CRO-CE 00000 (número ilustrativo)</p>
        </div>
      </div></section>

      <section className="odo-sec odo-soft"><div className="odo-wrap">
        <div className="odo-head"><h2>Quem já passou por aqui</h2><p>Depoimentos de pacientes, publicados com autorização.</p></div>
        <div className="odo-quotes">{depo.map(([q, n]) => <figure key={n}><blockquote>“{q}”</blockquote><figcaption>{n}</figcaption></figure>)}</div>
      </div></section>

      <section className="odo-sec" id="duvidas"><div className="odo-wrap odo-split">
        <div className="odo-head odo-head-col"><h2>Dúvidas comuns</h2><p>Não achou a sua? Pergunte no WhatsApp.</p></div>
        <div className="odo-faq">{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="odo-cta"><div className="odo-wrap odo-cta-in">
        <div>
          <h2>Seu novo sorriso começa com uma conversa.</h2>
          <p>Segunda a sexta, das 8h às 19h. Sábado, das 8h às 12h.</p>
        </div>
        <a className="odo-btn odo-btn-light" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-odonto-final"><Chat size={20} /> Agendar no WhatsApp</a>
      </div></section>
    </main>

    <DemoFoot ex={ex} />
    <a className="odo-float-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Agendar no WhatsApp" data-track="whatsapp-exemplo-odonto-flutuante"><Chat size={28} /></a>
  </div>;
}
