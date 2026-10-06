import type { ColorTone } from '@/content/types';

/** Classes estáticas por tom (precisam existir literalmente para o Tailwind gerar). */
export const toneClasses: Record<
  ColorTone,
  { bg: string; soft: string; deep: string; border: string; text: string }
> = {
  coral: {
    bg: 'bg-coral',
    soft: 'bg-coral-soft',
    deep: 'bg-coral-deep',
    border: 'border-coral',
    text: 'text-coral-deep',
  },
  lilac: {
    bg: 'bg-lilac',
    soft: 'bg-lilac-soft',
    deep: 'bg-lilac-deep',
    border: 'border-lilac',
    text: 'text-lilac-deep',
  },
  sun: {
    bg: 'bg-sun',
    soft: 'bg-sun-soft',
    deep: 'bg-sun-deep',
    border: 'border-sun',
    text: 'text-sun-deep',
  },
  sky: {
    bg: 'bg-sky',
    soft: 'bg-sky-soft',
    deep: 'bg-sky-deep',
    border: 'border-sky',
    text: 'text-sky-deep',
  },
  rose: {
    bg: 'bg-rose',
    soft: 'bg-rose-soft',
    deep: 'bg-rose-deep',
    border: 'border-rose',
    text: 'text-rose-deep',
  },
  mint: {
    bg: 'bg-mint',
    soft: 'bg-mint-soft',
    deep: 'bg-mint-deep',
    border: 'border-mint',
    text: 'text-mint-deep',
  },
};

/** Valores hex (para 3D, SVG e sombras). Espelham styles/tokens.css. */
export const toneHex: Record<ColorTone, string> = {
  coral: '#ff7a5c',
  lilac: '#b79cff',
  sun: '#ffc845',
  sky: '#7cc6fe',
  rose: '#ff9ec7',
  mint: '#8fd9b6',
};

export const toneOrder: ColorTone[] = ['coral', 'rose', 'lilac', 'sky', 'mint', 'sun'];

export function toneShadow(tone: ColorTone) {
  return `0 22px 40px -16px color-mix(in oklab, ${toneHex[tone]} 70%, transparent)`;
}
