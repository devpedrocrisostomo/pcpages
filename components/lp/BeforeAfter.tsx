'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { LinkInBio, MiniPage, Phone } from './Phone';

/** Comparador: link na bio (esquerda) x landing page (direita). Uma varredura ao carregar, depois é do visitante. */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now() + 700;
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const tick = (now: number) => {
      if (touched.current) return;
      const t = (now - start) / 2400;
      if (t < 0) { raf = requestAnimationFrame(tick); return; }
      if (t >= 1) { setPos(50); return; }
      // 50 -> 12 -> 50, suave
      const wave = t < 0.5 ? ease(t / 0.5) : 1 - ease((t - 0.5) / 0.5);
      setPos(50 - wave * 38);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="ba" style={{ '--pos': `${pos}%` } as CSSProperties}>
      <div className="ba-stage">
      <Phone>
        <div className="ba-layer"><MiniPage /></div>
        <div className="ba-layer ba-before"><LinkInBio /></div>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(pos)}
          onChange={(e) => { touched.current = true; setPos(Number(e.target.value)); }}
          onPointerDown={() => { touched.current = true; }}
          aria-label="Arraste para comparar o link na bio com a landing page"
        />
        <span className="ba-handle"><span className="ba-grip"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 5l-5 5 5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span></span>
      </Phone>
      </div>
      <p className="ba-labels"><span>Link na bio</span><span>Landing page</span></p>
      <p className="ba-note">Exemplo ilustrativo, com um negócio fictício.</p>
    </div>
  );
}
