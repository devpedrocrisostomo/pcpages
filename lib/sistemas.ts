/* Serviços de sistemas e automação da PC Pages. As demonstrações usam marcas e dados fictícios. */

export type Servico = {
  slug: string;
  name: string;
  pitch: string;
  points: string[];
  forWho: string;
  demo?: { href: string; label: string };
};

export const servicos: Servico[] = [
  {
    slug: 'cardapio',
    name: 'Cardápio digital',
    pitch: 'O cliente lê o QR code na mesa, escolhe e manda o pedido pronto no seu WhatsApp.',
    points: ['QR code para mesa, balcão e delivery', 'Preços e fotos que você mesmo atualiza', 'Pedido chega organizado no WhatsApp'],
    forWho: 'Restaurantes, lanchonetes, pizzarias e cafés',
    demo: { href: '/demo/cardapio', label: 'Abrir o cardápio de exemplo' },
  },
  {
    slug: 'painel',
    name: 'Painel de gestão',
    pitch: 'Os números da operação numa tela só: atendimentos, ordens de serviço, horários de pico e o que está atrasado.',
    points: ['Indicadores do dia, da semana e do mês', 'Horários de pico para montar a escala', 'Integração com o sistema que você já usa'],
    forWho: 'Provedores de internet, assistências técnicas e empresas de serviço',
    demo: { href: '/demo/painel', label: 'Abrir o painel de exemplo' },
  },
  {
    slug: 'atendimento',
    name: 'Sistema de atendimento',
    pitch: 'Cada solicitação vira um cartão com responsável e prazo. Ninguém esquece cliente no grupo do WhatsApp.',
    points: ['Quadro com recebido, em andamento e concluído', 'Responsável e prazo em cada pedido', 'Funciona no celular da equipe'],
    forWho: 'Equipes de suporte, manutenção e atendimento',
    demo: { href: '/demo/atendimento', label: 'Abrir o quadro de exemplo' },
  },
  {
    slug: 'automacao',
    name: 'Automações',
    pitch: 'Tarefas repetidas rodando sozinhas: mensagens, lembretes, relatórios e cópia de dados entre planilhas.',
    points: ['Lembrete automático de agendamento', 'Relatório semanal no seu e-mail', 'Menos copiar e colar entre sistemas'],
    forWho: 'Qualquer negócio que vive de planilha',
  },
  {
    slug: 'site',
    name: 'Sites e lojas virtuais',
    pitch: 'Site institucional ou loja para vender online, com o mesmo cuidado das nossas landing pages.',
    points: ['Domínio próprio e SEO', 'Catálogo de produtos e WhatsApp', 'Rápido no celular'],
    forWho: 'Empresas que querem presença além das redes sociais',
  },
  {
    slug: 'sob-medida',
    name: 'Sistema sob medida',
    pitch: 'Quando nenhum programa pronto serve, eu desenvolvo o que a sua rotina precisa.',
    points: ['Começa pequeno e cresce com você', 'Cadastros, relatórios e acessos por usuário', 'Seus dados ficam com você'],
    forWho: 'Processos que hoje dependem de papel e planilha',
  },
];
