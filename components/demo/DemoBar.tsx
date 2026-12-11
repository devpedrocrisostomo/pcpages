import Link from 'next/link';
import { PcPagesMark } from '@/components/PcPagesLogo';

const wa = (msg: string) => `https://wa.me/5585991376560?text=${encodeURIComponent(msg)}`;

// Faixa fixa no topo de cada demonstração: deixa claro que é exemplo e leva de volta à PC Pages.
export function DemoBar({ produto }: { produto: string }) {
  return <div className="dm-bar" role="note">
    <Link href="/sistemas" className="dm-bar-back" aria-label="Voltar para os sistemas da PC Pages"><PcPagesMark size={26} /><span>Voltar</span></Link>
    <p><b>Demonstração</b> <span>Empresa e dados fictícios</span></p>
    <a className="dm-bar-cta" href={wa(`Olá, Pedro! Vi a demonstração de ${produto} e quero um para a minha empresa.`)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp-demo-${produto}`}>Quero um desse</a>
  </div>;
}
