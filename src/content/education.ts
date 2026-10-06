import type { TimelineItem } from './types.ts';

const items: TimelineItem[] = [
  {
    id: 'graduation',
    title: 'Graduação em Psicologia pela UNISC',
    status: 'done',
    icon: 'graduation-cap',
    tone: 'lilac',
  },
  {
    id: 'schema',
    title: 'Formação em Terapia do Esquema com Ana Rizzon',
    detail: 'Em andamento',
    status: 'in-progress',
    icon: 'sparkles',
    tone: 'rose',
  },
  {
    id: 'hr',
    title: 'de atuação em RH',
    detail:
      'Atuando no recrutamento e seleção na área de tecnologia, o que me fez compreender de perto como o mundo corporativo atual impacta a saúde mental.',
    status: 'done',
    icon: 'briefcase',
    tone: 'coral',
    highlight: { value: 4, suffix: ' anos', label: 'em RH na área de tecnologia' },
  },
];

export const education = {
  eyebrow: 'Trajetória',
  title: 'Formação e experiência',
  items,
};
