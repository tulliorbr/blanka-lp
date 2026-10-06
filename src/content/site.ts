import type { BookingConfig, NavItem } from './types';

/**
 * TODO(Blanka): preencher Instagram e e-mail (opcionais) antes do lançamento.
 */
const booking: BookingConfig = {
  kind: 'whatsapp',
  phone: '5555996662726',
  message: 'Olá, Blanka! Vim pelo site e gostaria de agendar uma primeira consulta.',
};

const nav: NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Como ajuda', href: '#como-ajuda' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Formação', href: '#formacao' },
  { label: 'Quando buscar', href: '#quando-buscar' },
];

export const site = {
  name: 'Blanka Finoketti',
  role: 'Psicóloga',
  crp: 'CRP 07/44873',
  city: 'Santa Cruz do Sul/RS',
  url: 'https://blankafinoketti.com.br',
  instagram: undefined as string | undefined,
  email: undefined as string | undefined,
  ctaLabel: 'Agendar primeira consulta',
  ctaShortLabel: 'Agendar',
  booking,
  nav,
  privacyNotice:
    'Este site usa apenas estatísticas de acesso anônimas, sem cookies. Nenhuma informação pessoal é coletada.',
};
