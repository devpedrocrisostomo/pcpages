import type { Metadata } from 'next';
import { PcPagesLogo } from '@/components/PcPagesLogo';
import { Chat } from '@/components/lp/Icons';
import '../lp.css';

export const metadata: Metadata = { title: 'Sem conexão | PC Pages', robots: { index: false, follow: false } };

export default function Offline() {
  return <main className="lp offline">
    <div className="wrap offline-in">
      <PcPagesLogo size={36} />
      <h1>Você está sem internet.</h1>
      <p>A página volta assim que a conexão voltar. Se for urgente, o WhatsApp funciona quando você estiver online.</p>
      <div className="hero-actions">
        <a className="btn btn-lg" href=".">Tentar de novo</a>
        <a className="quiet" href="https://wa.me/5585991376560" rel="noopener noreferrer"><Chat size={16} /> Abrir o WhatsApp</a>
      </div>
    </div>
  </main>;
}
