/* Páginas de exemplo da PC Pages. Todas as marcas são fictícias. */

export const PCP_WHATSAPP = '5585991376560';

export const waDemo = (nicho: string) =>
  `https://wa.me/${PCP_WHATSAPP}?text=${encodeURIComponent(`Olá, Pedro! Vi o exemplo de página para ${nicho} no site da PC Pages e quero uma assim para o meu negócio.`)}`;

export type Exemplo = {
  slug: string;
  brand: string;
  niche: string;
  /** como o nicho aparece na mensagem do WhatsApp */
  nicheMsg: string;
  what: string;
  bg: string;
  fg: string;
  accent: string;
};

export const exemplos: Exemplo[] = [
  { slug: 'clinica-odontologica', brand: 'Odonto Maré', niche: 'Odontologia', nicheMsg: 'clínica odontológica', what: 'Agendamento de avaliação para implantes e lentes', bg: '#E6F4F3', fg: '#0B3B3C', accent: '#12A39A' },
  { slug: 'estetica', brand: 'Lúmina Estética', niche: 'Estética', nicheMsg: 'clínica de estética', what: 'Protocolos faciais com agenda pelo WhatsApp', bg: '#F5ECE6', fg: '#3B2520', accent: '#B9776A' },
  { slug: 'advocacia', brand: 'Valente Advocacia', niche: 'Advocacia', nicheMsg: 'escritório de advocacia', what: 'Direito previdenciário: análise de aposentadoria', bg: '#14251F', fg: '#F1EBDD', accent: '#C9A45C' },
  { slug: 'academia', brand: 'Forja Academia', niche: 'Academia', nicheMsg: 'academia', what: 'Aula experimental e matrícula sem fila', bg: '#111111', fg: '#F4F4F0', accent: '#D7FF3A' },
];

export const exemplo = (slug: string) => exemplos.find(e => e.slug === slug)!;
