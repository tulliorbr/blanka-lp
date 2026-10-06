import type { Sign } from './types.ts';

const items: Sign[] = [
  {
    id: 'repeat',
    text: 'Você sente que os mesmos problemas se repetem, em relacionamentos, no trabalho ou consigo mesmo(a)',
  },
  {
    id: 'therapy-before',
    text: 'Já fez terapia, entende seus comportamentos, mas sente que algo continua se repetindo',
  },
  { id: 'persist', text: 'A ansiedade, a tristeza ou o cansaço persistem, mesmo após descansar' },
  { id: 'intense', text: 'Suas emoções parecem intensas demais e afetam suas relações' },
  { id: 'relationships', text: 'Você tem dificuldade para construir ou manter relações saudáveis' },
  { id: 'emptiness', text: 'Sente vazio, inadequação ou baixa autoestima com frequência' },
  {
    id: 'work',
    text: 'O trabalho está esgotando você e isso já aparece no sono, no humor e na saúde física',
  },
  { id: 'sabotage', text: 'Percebe que “se sabota” ou tem uma relação difícil com a comida' },
  {
    id: 'teen',
    text: 'Seu filho ou filha adolescente está vivendo mudanças e você sente que ele(a) precisa de apoio',
  },
];

export const signs = {
  eyebrow: 'Primeiro passo',
  title: 'Quando é hora de buscar atendimento?',
  intro:
    'Não existe um momento "certo" ou "grave o suficiente". Mas alguns sinais podem indicar que é hora de pedir ajuda:',
  helper:
    'Toque nos sinais que fazem sentido para você. Suas respostas não são salvas. É só para você e não é um diagnóstico.',
  items,
  feedback: {
    few: 'Se algo aqui ressoou em você, conversar pode ajudar.',
    many: 'Você não precisa lidar com isso sozinho(a). Que tal darmos o primeiro passo juntos?',
  },
  closing: 'Dar o primeiro passo já é um ato corajoso de cuidado consigo mesmo(a).',
};
