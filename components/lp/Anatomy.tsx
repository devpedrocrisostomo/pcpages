'use client';

import { useEffect, useRef, useState } from 'react';
import { MiniPage, Phone, blockNames, miniBlocks } from './Phone';

const steps = [
  ['Promessa', 'Em cinco segundos a pessoa precisa saber o que você faz e para quem. Um título direto, uma frase de apoio e um botão que já mostra o caminho.'],
  ['Prova', 'Logo depois, o motivo para confiar: trabalhos reais, depoimentos com nome, antes e depois. Só o que você consegue mostrar.'],
  ['Oferta', 'O que está incluso, quanto custa e como começa. Quem rolou até aqui está decidindo, então a informação vem completa e sem rodeio.'],
  ['Dúvidas', 'As perguntas que travam a decisão, respondidas antes de serem feitas: prazo, pagamento, o que acontece depois.'],
  ['Ação', 'O botão do WhatsApp se repete ao longo da página e abre a conversa com a mensagem já escrita. Menos passos até falar com você.'],
];

/** Telefone fixo à esquerda, passos à direita. O bloco da página acompanha o que está sendo lido. */
export function Anatomy() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: '-42% 0px -42% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="anat-grid">
      <div className="anat-phone">
        <div className="anat-sticky" data-step={active}>
          <Phone label={`Ilustração de uma landing page com o bloco ${blockNames[active]} em destaque`}>
            <MiniPage active={active} />
          </Phone>
        </div>
      </div>
      <ol className="anat-steps">
        {steps.map(([title, text], i) => {
          const Block = miniBlocks[i];
          return (
            <li key={title} data-i={i} ref={(el) => { refs.current[i] = el; }} className={active === i ? 'is-current' : ''}>
              <span className="anat-n">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="anat-inline mp" aria-hidden="true"><div className={`mp-block mp-b${i} is-on`}><Block /></div></div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
