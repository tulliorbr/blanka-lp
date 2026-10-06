import type { BookingConfig, NavItem } from './types.ts';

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
  { label: 'Dúvidas', href: '#perguntas' },
];

export const site = {
  name: 'Blanka Finoketti',
  role: 'Psicóloga',
  crp: 'CRP 07/44873',
  phoneDisplay: '(55) 9 9666-2726',
  city: 'Santa Cruz do Sul/RS',
  url: 'https://blankafinoketti.com.br',
  instagram: undefined as string | undefined,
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
