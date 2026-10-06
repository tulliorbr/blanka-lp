import type { Step } from '@/content/types';
import { cn } from '@/lib/cn';
import { toneClasses } from '@/lib/tones';
import { Reveal, Stagger } from '@/motion/Reveal';
import { TiltCard } from '@/motion/TiltCard';

export interface StepFlowProps {
  steps: Step[];
}

/** Compreender → Perceber → Transformar. */
export function StepFlow({ steps }: StepFlowProps) {
  return (
    <Stagger as="ol" gap={0.15} className="grid gap-4 md:grid-cols-3">
      {steps.map((step, i) => (
        <Reveal key={step.id} as="li" preset="fadeUp">
          <TiltCard max={8} className="h-full">
            <div className="bg-cream/5 ring-cream/15 flex h-full flex-col gap-3 rounded-[var(--radius-md)] p-6 ring-1">
              <span
                className={cn(
                  'font-display text-ink grid size-10 place-items-center rounded-full text-lg font-bold',
                  toneClasses[step.tone].bg,
                )}
              >
                {i + 1}
              </span>
              <h3 className="text-h3 text-cream font-semibold">{step.title}</h3>
              <p className="text-cream/75 text-sm leading-relaxed">{step.description}</p>
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </Stagger>
  );
}
