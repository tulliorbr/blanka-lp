import type { BookingConfig, NavItem, SocialLink } from './types.ts';

/**
 * TODO(Blanka): preencher o e-mail (opcional; só aparece no rodapé se preenchido).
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
  { label: 'Dúvidas', href: '#perguntas' },
];

const social: SocialLink[] = [
  {
    network: 'instagram',
    label: 'Instagram',
    handle: '@blankapsico',
    href: 'https://www.instagram.com/blankapsico/',
  },
  {
    network: 'linkedin',
    label: 'LinkedIn',
    handle: 'blankapf',
    href: 'https://www.linkedin.com/in/blankapf/',
  },
  {
    network: 'tiktok',
    label: 'TikTok',
    handle: '@blanka.finoketti',
    href: 'https://www.tiktok.com/@blanka.finoketti',
  },
];

export const site = {
  name: 'Blanka Finoketti',
  role: 'Psicóloga',
  crp: 'CRP 07/44873',
  phoneDisplay: '(55) 9 9666-2726',
  city: 'Santa Cruz do Sul/RS',
  url: 'https://blankapsico.com',
  /** Perfis oficiais: rodapé + "sameAs" no JSON-LD (identidade única para Google e IAs). */
  social,
  email: undefined as string | undefined,
  ctaLabel: 'Agendar primeira consulta',
  ctaShortLabel: 'Agendar',
  booking,
  nav,
  analytics: {
    gaMeasurementId: 'G-HYM64H7RVD',
  },
  consent: {
    title: 'Cookies e privacidade',
    text: 'Usamos cookies do Google Analytics para entender, de forma anônima, como o site é usado: visitas, tempo de leitura e cliques. Suas respostas às perguntas da página nunca são coletadas.',
    accept: 'Aceitar',
    reject: 'Recusar',
    manage: 'Preferências de cookies',
  },
  privacyNotice:
    'Com o seu consentimento, este site usa o Google Analytics para medir visitas de forma anônima e agregada. Nenhuma resposta às perguntas da página é coletada.',
};
