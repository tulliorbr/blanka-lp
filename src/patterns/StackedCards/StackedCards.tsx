import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { PainPoint } from '@/content/types';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Reveal, Stagger } from '@/motion/Reveal';
import { PainCard } from '@/patterns/PainCard';

export interface StackedCardsProps {
  items: PainPoint[];
}

/** Mobile: cards empilham com sticky. Desktop: grade 3×2 com entrada escalonada. */
export function StackedCards({ items }: StackedCardsProps) {
  const desktop = useMediaQuery('(min-width: 48rem)');
  const reduced = useReducedMotion();

  if (desktop || reduced) {
    return (
      <Stagger as="ul" gap={0.1} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((pain, i) => (
          <Reveal key={pain.id} as="li" preset="fadeUp">
            <PainCard pain={pain} index={i} />
          </Reveal>
        ))}
      </Stagger>
    );
  }
  return <MobileStack items={items} />;
}

function MobileStack({ items }: StackedCardsProps) {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <ul ref={ref} className="relative flex flex-col gap-6 pb-6">
      {items.map((pain, i) => (
        <StackItem key={pain.id} index={i} total={items.length} progress={scrollYProgress}>
          <PainCard pain={pain} index={i} />
        </StackItem>
      ))}
    </ul>
  );
}

interface StackItemProps {
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
}

function StackItem({ index, total, progress, children }: StackItemProps) {
  // Cada card encolhe um pouco enquanto os próximos o cobrem.
  const start = index / total;
  const targetScale = 1 - (total - index - 1) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const filter = useTransform(
    progress,
    [start, 1],
    ['brightness(1)', `brightness(${index === total - 1 ? 1 : 0.92})`],
  );

  return (
    <li className="sticky" style={{ top: `calc(5.5rem + ${index * 14}px)` }}>
      <m.div style={{ scale, filter }} className="origin-top">
        {children}
      </m.div>
    </li>
  );
}
