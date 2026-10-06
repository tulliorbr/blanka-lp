import type { ChipContent } from './types.ts';

// [PROPOSTA] O PDF não tem Hero. Aguardando aprovação da Blanka (opção A das specs).
const chips: ChipContent[] = [
  { icon: 'monitor', label: 'Online ou presencial', tone: 'sky' },
  { icon: 'clock', label: 'Sessões de 50 min', tone: 'sun' },
  { icon: 'sparkles', label: 'Terapia do Esquema', tone: 'lilac' },
];

export const hero = {
  eyebrow: 'Psicóloga · Terapia do Esquema',
  title: 'Entender não basta. Vamos transformar o que se repete.',
  subtitle:
    'Psicoterapia com afeto, acolhimento e escuta genuína, respeitando o seu tempo e a sua singularidade.',
  secondaryCta: { label: 'Conhecer meu trabalho', href: '#sobre' },
  chips,
};
