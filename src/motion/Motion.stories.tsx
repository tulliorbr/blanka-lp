import { useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useScroll } from 'motion/react';
import { Card } from '@/ui/Card';
import { CountUp } from './CountUp';
import { DrawPath } from './DrawPath';
import { Magnetic } from './Magnetic';
import { MorphBlob } from './MorphBlob';
import { Reveal, Stagger } from './Reveal';
import { ScrollWords } from './ScrollWords';
import { SplitText } from './SplitText';
import { TiltCard } from './TiltCard';

const meta = { title: 'Motion/Primitivas' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const RevealPresets: Story = {
  render: () => (
    <Stagger className="grid gap-3" gap={0.15}>
      {(['fadeUp', 'fadeIn', 'scaleIn', 'blurIn', 'slideLeft'] as const).map((preset) => (
        <Reveal key={preset} preset={preset}>
          <Card tone="lilac">{preset}</Card>
        </Reveal>
      ))}
    </Stagger>
  ),
};

export const TextoPalavraPorPalavra: Story = {
  render: () => (
    <h1 className="text-display">
      <SplitText
        text="Entender não basta. Vamos transformar o que se repete."
        trigger="mount"
        highlight={['transformar']}
      />
    </h1>
  ),
};

function ScrollWordsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  return (
    <div ref={ref} className="bg-ink h-96 overflow-y-auto rounded-[var(--radius-md)] p-6">
      <div className="h-[200%]">
        <div className="sticky top-6">
          <ScrollWords
            progress={scrollYProgress}
            text="Mas entender não basta. Por isso, a Terapia do Esquema ajuda a transformar o que você sente."
            highlight={['entender', 'não', 'basta.', 'transformar']}
            className="font-display text-cream text-2xl"
          />
          <p className="text-cream/60 mt-4 text-sm">Role dentro desta caixa ↓</p>
        </div>
      </div>
    </div>
  );
}

export const PalavrasNoScroll: Story = { render: () => <ScrollWordsDemo /> };

export const Contador: Story = {
  render: () => (
    <p className="font-display text-coral-deep text-6xl">
      <CountUp to={4} suffix=" anos" />
    </p>
  ),
};

export const CardInclinavel: Story = {
  render: () => (
    <TiltCard className="max-w-sm">
      <Card tone="sky" elevated className="min-h-48">
        Passe o mouse (desktop) ou toque (celular)
      </Card>
    </TiltCard>
  ),
};

export const BotaoMagnetico: Story = {
  render: () => (
    <Magnetic>
      <span className="bg-sun inline-grid size-28 place-items-center rounded-full font-semibold">
        Ímã
      </span>
    </Magnetic>
  ),
};

export const TracoDesenhado: Story = {
  render: () => (
    <DrawPath
      viewBox="0 0 300 20"
      d="M4 14 C 60 4, 120 18, 180 9 S 270 6, 296 12"
      stroke="var(--color-coral)"
      strokeWidth={5}
      className="h-6 w-72"
    />
  ),
};

export const Blob: Story = {
  render: () => (
    <div className="flex gap-6">
      <MorphBlob className="w-40" />
      <MorphBlob tones={['sun', 'mint']} className="w-40" style={{ animationDelay: '-4s' }} />
    </div>
  ),
};
