import type { ColorTone } from './types.ts';

const values: { label: string; tone: ColorTone }[] = [
  { label: 'afeto', tone: 'rose' },
  { label: 'acolhimento', tone: 'sun' },
  { label: 'escuta genuína', tone: 'mint' },
];

export const about = {
  eyebrow: 'Sobre mim',
  title: 'Prazer, sou a Blanka.',
  paragraphs: [
    'Sou Blanka Finoketti, psicóloga formada pela UNISC, com formação em andamento em Terapia do Esquema pela Ana Rizzon.',
    'Antes de chegar à clínica, trabalhei por quatro anos com RH e recrutamento e seleção na área de tecnologia. Essa experiência me aproximou das relações de trabalho, das cobranças do mundo corporativo e de como aquilo que vivemos no trabalho pode impactar nossa saúde mental.',
    'Meu trabalho é feito com afeto, acolhimento e escuta genuína, respeitando o tempo e a singularidade de cada pessoa. A terapia é um espaço para entender o que você vive, construir novos caminhos e, aos poucos, encontrar formas mais livres de se relacionar consigo e com o mundo.',
  ],
  quote:
    'Mais do que uma fonte de renda, o trabalho é um espaço de relações, reconhecimento, cobranças e experiências que também nos atravessam.',
  values,
  photo: {
    // Gerada a partir de assets/photos/blanka.jpeg com `npm run images`.
    src: '/images/blanka' as string | undefined,
    alt: 'Blanka Finoketti, psicóloga, sorrindo sentada em uma poltrona com um livro aberto nas mãos',
  },
};
