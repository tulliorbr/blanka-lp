import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMotionValue } from 'motion/react';
import { Scene3DProvider } from './Scene3DProvider';
import { Scene3DSlot } from './Scene3DSlot';

const meta = {
  title: 'Three/Cenas',
  decorators: [(Story) => <Scene3DProvider>{Story()}</Scene3DProvider>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const EmotionBlob: Story = {
  render: () => (
    <Scene3DSlot scene="emotionBlob" className="mx-auto aspect-square w-full max-w-md" />
  ),
};

function KnotDemo() {
  const progress = useMotionValue(0);
  return (
    <div className="flex flex-col gap-4">
      <Scene3DSlot
        scene="patternKnot"
        progress={progress}
        className="mx-auto aspect-square w-full max-w-md"
      />
      <label className="flex items-center gap-3 text-sm font-semibold">
        Progresso
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          defaultValue={0}
          onChange={(e) => progress.set(Number(e.target.value))}
          className="flex-1"
        />
      </label>
    </div>
  );
}

export const PatternKnot: Story = { render: () => <KnotDemo /> };

function ConfettiDemo() {
  const [pulse, setPulse] = useState(0);
  return (
    <div className="bg-mint-soft relative h-80 rounded-[var(--radius-md)]">
      <Scene3DSlot
        scene="confettiOrbs"
        pulseKey={pulse}
        interactive={false}
        fallback={null}
        className="absolute inset-0"
      />
      <button
        type="button"
        onClick={() => setPulse((n) => n + 1)}
        className="bg-ink text-cream absolute bottom-4 left-4 rounded-full px-5 py-3 font-semibold"
      >
        Disparar
      </button>
    </div>
  );
}

export const ConfettiOrbs: Story = { render: () => <ConfettiDemo /> };
