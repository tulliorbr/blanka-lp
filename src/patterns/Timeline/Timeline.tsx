import { useRef } from 'react';
import { m, useScroll, useSpring } from 'motion/react';
import type { TimelineItem } from '@/content/types';
import { cn } from '@/lib/cn';
import { toneClasses } from '@/lib/tones';
import { CountUp } from '@/motion/CountUp';
import { Reveal } from '@/motion/Reveal';
import { spring } from '@/motion/presets';
import { Heading } from '@/ui/Heading';
import { Icon } from '@/ui/Icon';
import { Text } from '@/ui/Text';

export interface TimelineProps {
  items: TimelineItem[];
}

/** Linha vertical que se desenha com o scroll; marcador "em andamento" pulsa. */
export function Timeline({ items }: TimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative flex flex-col gap-10 pl-16 sm:pl-20">
      <span
        aria-hidden="true"
        className="bg-ink/10 absolute top-2 bottom-2 left-[1.45rem] w-1 rounded-full sm:left-[1.95rem]"
      />
      <m.span
        aria-hidden="true"
        style={{ scaleY }}
        className="bg-brand-gradient absolute top-2 bottom-2 left-[1.45rem] w-1 origin-top rounded-full sm:left-[1.95rem]"
      />
      {items.map((item) => (
        <li key={item.id} className="relative">
          <m.span
            className={cn(
              'text-ink ring-sun-soft absolute top-0 -left-16 grid size-12 place-items-center rounded-full ring-4 sm:-left-20 sm:size-16',
              toneClasses[item.tone].bg,
              item.status === 'in-progress' && 'animate-pulse-soft',
            )}
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 1 }}
            transition={spring.bouncy}
          >
            <Icon name={item.icon} size={22} />
          </m.span>
          <Reveal preset="slideLeft" className="flex flex-col gap-2 pt-1 sm:pt-3">
            {item.highlight && (
              <p className="font-display text-coral-deep text-5xl font-semibold sm:text-6xl">
                <CountUp to={item.highlight.value} suffix={item.highlight.suffix} />
              </p>
            )}
            <Heading level={3} size="h4" className="font-display text-xl sm:text-2xl">
              {item.title}
            </Heading>
            {item.detail && (
              <Text
                muted
                className={cn(item.status === 'in-progress' && 'text-rose-deep font-semibold')}
              >
                {item.detail}
              </Text>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
