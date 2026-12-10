import type { Metadata } from 'next';
import { Libre_Caslon_Text } from 'next/font/google';
import { DemoBar, DemoFoot } from '@/components/exemplos/DemoBar';
import { Chat } from '@/components/lp/Icons';
import { exemplo, waDemo } from '@/lib/exemplos';
import './style.css';

const serif = Libre_Caslon_Text({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--f-adv', display: 'swap' });
const ex = exemplo('advocacia');
const wa = waDemo(ex.nicheMsg);

export const metadata: Metadata = {
  title: 'Exemplo: página para escritório de advocacia | PC Pages',
  description: 'Demonstração da PC Pages com uma marca fictícia: página informativa para escritório de direito previdenciário, com atendimento pelo WhatsApp.',
  robots: { index: false, follow: true },
};

const casos = [
  ['Aposentadoria negada', 'O INSS indeferiu o pedido e você não entendeu o motivo, ou discorda dele.'],
  ['Benefício por incapacidade', 'Auxílio-doença cortado ou negado mesmo com laudos que mostram que você não pode trabalhar.'],
  ['BPC/LOAS', 'Benefício assistencial para idosos a partir de 65 anos e pessoas com deficiência de baixa renda.'],
  ['Revisão de benefício', 'Desconfia que o valor da sua aposentadoria foi calculado errado ou faltou tempo de contribuição.'],
];

const etapas = [
  ['Primeiro contato', 'Você conta a sua situação pelo WhatsApp. Pode mandar áudio, do seu jeito.'],
  ['Análise dos documentos', 'Avaliamos CNIS, carta de indeferimento e laudos para entender se há caminho jurídico.'],
  ['Orientação clara', 'Explicamos as possibilidades, os riscos e os prazos, sem juridiquês e sem promessa de resultado.'],
  ['Acompanhamento', 'Se seguirmos juntos, você recebe atualizações do processo pelo WhatsApp.'],
];

const docs = ['Documento com foto e CPF', 'Extrato do CNIS (pelo Meu INSS)', 'Carta de indeferimento, se houver', 'Carteiras de trabalho', 'Laudos e exames, nos casos de saúde', 'Comprovante de residência'];

const faq = [
  ['Preciso ir até o escritório?', 'Não. Atendemos todo o Ceará de forma on-line. Se preferir, também recebemos no escritório, com hora marcada.'],
  ['Quanto tempo demora um processo?', 'Depende do tipo de pedido e de onde ele tramita. Na análise do seu caso explicamos os prazos mais comuns para situações parecidas.'],
  ['Como são cobrados os honorários?', 'As condições são apresentadas por escrito, em contrato, antes de qualquer trabalho começar.'],
  ['O INSS negou. Ainda dá tempo?', 'Existem prazos para recorrer, e eles variam. Por isso vale buscar orientação assim que receber a resposta.'],
];

export default function Valente() {
  return <div className={`ex-adv ${serif.variable}`}>
    <DemoBar ex={ex} />

    <header className="adv-top"><div className="adv-wrap adv-top-in">
      <span className="adv-logo"><span className="adv-mono">V</span><span>Valente<small>Advocacia previdenciária</small></span></span>
      <a className="adv-ghost" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-advocacia-topo">Falar com o escritório</a>
    </div></header>

    <main>
      <section className="adv-hero"><div className="adv-wrap">
        <p className="adv-over">Direito previdenciário · Fortaleza e todo o Ceará</p>
        <h1>O INSS negou o seu benefício? <em>Entenda os seus direitos</em> antes de desistir.</h1>
        <div className="adv-hero-row">
          <p className="adv-lead">Orientação jurídica em aposentadorias, benefícios por incapacidade e BPC/LOAS, com atendimento humano do primeiro contato ao fim do processo.</p>
          <a className="adv-btn" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-advocacia-hero"><Chat size={20} /> Contar meu caso no WhatsApp</a>
        </div>
        <dl className="adv-facts">
          <div><dt>15 anos</dt><dd>de atuação em direito previdenciário</dd></div>
          <div><dt>100% on-line</dt><dd>ou presencial, com hora marcada</dd></div>
          <div><dt>Linguagem simples</dt><dd>você entende cada etapa</dd></div>
        </dl>
      </div></section>

      <section className="adv-sec"><div className="adv-wrap">
        <div className="adv-head"><p className="adv-over">Áreas de atuação</p><h2>Situações em que podemos orientar você</h2></div>
        <div className="adv-grid">{casos.map(([t, d], i) => <article key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>

      <section className="adv-sec adv-paper"><div className="adv-wrap adv-two">
        <div>
          <p className="adv-over">Como trabalhamos</p>
          <h2>Do primeiro contato à orientação</h2>
          <p className="adv-muted">Cada caso é diferente. Antes de qualquer decisão, você sabe o que pode ser feito e quais são os riscos.</p>
        </div>
        <ol className="adv-steps">{etapas.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
      </div></section>

      <section className="adv-sec"><div className="adv-wrap adv-two">
        <div>
          <p className="adv-over">Para adiantar</p>
          <h2>Documentos que ajudam na análise</h2>
          <p className="adv-muted">Não tem todos? Sem problema. Começamos com o que você tiver e orientamos como conseguir o resto.</p>
        </div>
        <ul className="adv-docs">{docs.map(d => <li key={d}>{d}</li>)}</ul>
      </div></section>

      <section className="adv-sec adv-dark"><div className="adv-wrap adv-team">
        <div className="adv-seal" aria-hidden="true"><span>RV</span></div>
        <div>
          <p className="adv-over">Responsável</p>
          <h2>Dr. Rafael Valente</h2>
          <p>Advogado inscrito na OAB/CE sob o nº 00.000 (número ilustrativo), pós-graduado em Direito Previdenciário. Atua há 15 anos ao lado de segurados do INSS, com escritório no Centro de Fortaleza.</p>
        </div>
      </div></section>

      <section className="adv-sec"><div className="adv-wrap adv-two">
        <div><p className="adv-over">Dúvidas</p><h2>Perguntas frequentes</h2></div>
        <div className="adv-faq">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="adv-final"><div className="adv-wrap">
        <h2>Conte a sua situação. Nós explicamos o que pode ser feito.</h2>
        <a className="adv-btn" href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp-exemplo-advocacia-final"><Chat size={20} /> Falar com o escritório</a>
        <p className="adv-legal">Conteúdo de caráter informativo, conforme o Código de Ética e Disciplina da OAB e o Provimento 205/2021. Não há garantia de resultado em processos judiciais ou administrativos.</p>
      </div></section>
    </main>

    <DemoFoot ex={ex} />
  </div>;
}
