/* Páginas de exemplo da PC Pages, publicadas na Vercel (um repositório e um projeto para cada). Todas as marcas são fictícias. */

export type Exemplo = {
  slug: string;
  url: string;
  brand: string;
  niche: string;
  what: string;
  bg: string;
  fg: string;
  accent: string;
};

export const exemplos: Exemplo[] = [
  { slug: 'clinica-odontologica', url: 'https://odonto-mare-azure.vercel.app/', brand: 'Odonto Maré', niche: 'Odontologia', what: 'Agendamento de avaliação para implantes e lentes', bg: '#E6F4F3', fg: '#0B3B3C', accent: '#12A39A' },
  { slug: 'estetica', url: 'https://lumina-estetica-blue.vercel.app/', brand: 'Lúmina Estética', niche: 'Estética', what: 'Protocolos faciais com agenda pelo WhatsApp', bg: '#F5ECE6', fg: '#3B2520', accent: '#B9776A' },
  { slug: 'advocacia', url: 'https://valente-advocacia.vercel.app/', brand: 'Valente Advocacia', niche: 'Advocacia', what: 'Direito previdenciário: análise de aposentadoria', bg: '#14251F', fg: '#F1EBDD', accent: '#C9A45C' },
];
