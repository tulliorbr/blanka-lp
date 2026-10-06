import type { PainPoint } from './types.ts';

const items: PainPoint[] = [
  {
    id: 'burnout',
    title: 'Está sobrecarregado no trabalho',
    description:
      'Estresse, esgotamento e burnout: quando o trabalho consome a energia, o sono e a vontade de fazer qualquer coisa.',
    tone: 'coral',
    icon: 'battery-low',
  },
  {
    id: 'patterns',
    title: 'Identifica padrões, mas não consegue fazer escolhas diferentes',
    description:
      'Percebe que algumas escolhas se repetem, mesmo quando você sabe que não te fazem bem.',
    tone: 'lilac',
    icon: 'repeat',
  },
  {
    id: 'self-sabotage',
    title: 'Se sabota sem entender por quê',
    description:
      'Adia, foge de oportunidades ou se afasta de quem importa, mesmo desejando o contrário.',
    tone: 'sun',
    icon: 'undo',
  },
  {
    id: 'anxiety',
    title: 'Tem dificuldade de desacelerar, sentindo ansiedade',
    description:
      'Sua cabeça não para: você pensa, antecipa, se preocupa e sente dificuldade para descansar.',
    tone: 'sky',
    icon: 'wind',
  },
  {
    id: 'relationships',
    title: 'Tem relações instáveis ou conturbadas',
    description:
      'Com família, amigos ou parceiros: aproximações e rupturas intensas, conflitos que se repetem e a sensação de não conseguir construir vínculos seguros.',
    tone: 'rose',
    icon: 'heart-crack',
  },
  {
    id: 'emotions',
    title: 'Sente que suas emoções causam prejuízo',
    description:
      'Reações intensas que parecem maiores do que a situação e dificuldade de se acalmar depois.',
    tone: 'mint',
    icon: 'waves',
  },
];

export const pains = {
  eyebrow: 'Como posso te ajudar',
  title: 'No que a terapia pode te ajudar',
  items,
};
