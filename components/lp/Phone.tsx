import type { ReactNode } from 'react';
import { Chat } from './Icons';

/* Ilustração de uma landing page (negócio fictício). Todo o conteúdo é decorativo. */

export const blockNames = ['Promessa', 'Prova', 'Oferta', 'Dúvidas', 'Ação'] as const;

export function Phone({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="phone" role="img" aria-label={label}>
      <div className="phone-screen" aria-hidden="true">
        <span className="phone-notch" />
        {children}
      </div>
    </div>
  );
}

function PromessaBlock() {
  return (
    <div className="mp-promise">
      <div className="mp-nav"><b><i />Studio Aurora</b><span><u /><u /></span></div>
      <h4>Sobrancelhas que valorizam o seu olhar</h4>
      <p>Design com henna e fio, com hora marcada em Fortaleza.</p>
      <span className="mp-btn"><Chat size={13} /> Agendar no WhatsApp</span>
    </div>
  );
}

function Proof() {
  return (
    <div className="mp-proof">
      <h5>Antes e depois</h5>
      <div className="mp-pair"><span><i>Antes</i></span><span><i>Depois</i></span></div>
      <blockquote>“Saí com a sobrancelha que eu tinha pedido.”<cite>Cliente do estúdio</cite></blockquote>
    </div>
  );
}

function Offer() {
  return (
    <div className="mp-offer">
      <h5>Serviços e valores</h5>
      <ul>
        <li><span>Design com henna</span><b>R$ 89</b></li>
        <li><span>Design simples</span><b>R$ 59</b></li>
        <li><span>Retoque em 15 dias</span><b>R$ 35</b></li>
      </ul>
    </div>
  );
}

function Doubts() {
  return (
    <div className="mp-doubts">
      <h5>Dúvidas comuns</h5>
      <ul><li>Dói?<i>+</i></li><li>Quanto tempo dura?<i>+</i></li><li>Preciso levar algo?<i>+</i></li></ul>
    </div>
  );
}

function Action() {
  return (
    <div className="mp-action">
      <h5>Pronta para agendar?</h5>
      <span className="mp-btn mp-btn-dark"><Chat size={13} /> Chamar no WhatsApp</span>
    </div>
  );
}

export const miniBlocks = [PromessaBlock, Proof, Offer, Doubts, Action];

/** A página inteira. `active` destaca um bloco e apaga os demais. */
export function MiniPage({ active = null }: { active?: number | null }) {
  return (
    <div className="mp" data-active={active ?? 'all'}>
      {miniBlocks.map((Block, i) => (
        <div key={i} className={`mp-block mp-b${i}${active === i ? ' is-on' : ''}${active !== null && active !== i ? ' is-dim' : ''}`}>
          <Block />
          {active === i && <span className="mp-tag">{blockNames[i]}</span>}
        </div>
      ))}
    </div>
  );
}

/** O mesmo negócio, do jeito que muita gente anuncia hoje: um link na bio. */
export function LinkInBio() {
  return (
    <div className="lib">
      <div className="lib-top">
        <span className="lib-ava" />
        <div><b>@studioaurora</b><small>Design de sobrancelhas · Fortaleza</small></div>
      </div>
      <p>Agende pelo link abaixo</p>
      <ul>
        <li>Meu site</li><li>Instagram</li><li>Agendar horário</li><li>Tabela de preços</li><li>Falar no WhatsApp</li>
      </ul>
      <small className="lib-note">Quem clica no anúncio chega aqui e não sabe por onde começar.</small>
    </div>
  );
}
