import type { Metadata } from 'next';
import { DemoBar } from '@/components/demo/DemoBar';
import { Atendimento } from './Atendimento';
import '../demo.css';

export const metadata: Metadata = {
  title: 'Demonstração: sistema de atendimento | PC Pages',
  description: 'Quadro de solicitações com responsável, prazo e status. Exemplo com empresa fictícia.',
  robots: { index: false },
};

export default function Page() {
  return <main className="dm"><DemoBar produto="sistema de atendimento" /><Atendimento /></main>;
}
