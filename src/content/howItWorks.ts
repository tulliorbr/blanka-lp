import type { ChipContent, Step } from './types.ts';

const chips: ChipContent[] = [
  { icon: 'monitor', label: 'Online', tone: 'sky' },
  { icon: 'map-pin', label: 'Presencial em Santa Cruz do Sul/RS', tone: 'mint' },
  { icon: 'clock', label: 'Sessões de 50 minutos', tone: 'sun' },
];

const steps: Step[] = [
  {
    id: 'understand',
    title: 'Compreender',
    description: 'De onde vêm seus padrões e esquemas.',
    tone: 'lilac',
  },
  {
    id: 'notice',
    title: 'Perceber',
    description: 'Como se mantêm e como aparecem hoje nas relações, no trabalho e em você.',
    tone: 'sky',
  },
  {
    id: 'transform',
    title: 'Transformar',
    description: 'Técnicas vivenciais e de imagem para acessar e transformar o que você sente.',
    tone: 'mint',
  },
];

export const howItWorks = {
  eyebrow: 'Atendimento',
  title: 'Como funciona o atendimento',
  chips,
  intro:
    'Os atendimentos acontecem de forma online ou presencialmente em Santa Cruz do Sul/RS. As sessões têm duração de 50 minutos.',
  understanding:
    'Na terapia, você pode: compreender seus padrões, seus esquemas e o seu modo de funcionar: de onde vêm, como se mantêm e como aparecem hoje nas suas relações, no trabalho e em você mesmo(a).',
  turningPoint:
    'Mas entender não basta. Por isso, além do trabalho com pensamentos e crenças, a Terapia do Esquema utiliza técnicas vivenciais e de imagem, que ajudam a acessar e transformar o que você sente, e não apenas a explicar o que já sabe.',
  turningPointHighlight: ['entender', 'não', 'basta.', 'transformar'],
  steps,
};
