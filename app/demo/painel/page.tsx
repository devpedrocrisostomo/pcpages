import type { Metadata } from 'next';
import { DemoBar } from '@/components/demo/DemoBar';
import { Painel } from './Painel';
import '../demo.css';

export const metadata: Metadata = {
  title: 'Demonstração: painel de gestão | PC Pages',
  description: 'Painel com atendimentos, ordens de serviço, horários de pico e assuntos recorrentes. Exemplo com provedor fictício.',
  robots: { index: false },
};

export default function Page() {
  return <main className="dm"><DemoBar produto="painel de gestão" /><Painel /></main>;
}
