import type { Metadata } from 'next';
import { DemoBar } from '@/components/demo/DemoBar';
import { Cardapio } from './Cardapio';
import '../demo.css';

export const metadata: Metadata = {
  title: 'Demonstração: cardápio digital | PC Pages',
  description: 'Cardápio digital por QR code com pedido enviado pelo WhatsApp. Exemplo com restaurante fictício.',
  robots: { index: false },
};

export default function Page() {
  return <main className="dm"><DemoBar produto="cardápio digital" /><Cardapio /></main>;
}
