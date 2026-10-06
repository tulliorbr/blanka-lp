import { useEffect, useRef, type HTMLAttributes } from 'react';
import { useInView } from 'motion/react';
import type { ColorTone } from '@/content/types';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { toneClasses } from '@/lib/tones';

export type SectionTone = ColorTone | 'cream' | 'ink' | 'paper';

const backgrounds: Record<SectionTone, string> = {
  cream: 'bg-cream text-ink',
  paper: 'bg-paper text-ink',
  ink: 'bg-ink text-cream',
  coral: toneClasses.coral.soft,
  lilac: toneClasses.lilac.soft,
  sun: toneClasses.sun.soft,
  sky: toneClasses.sky.soft,
  rose: toneClasses.rose.soft,
  mint: toneClasses.mint.soft,
};

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
  tone?: SectionTone;
  /** id do título que nomeia a seção para leitores de tela. */
  labelledBy?: string;
  padded?: boolean;
}

export function Section({
  id,
  tone = 'cream',
  labelledBy,
  padded = true,
  className,
  children,
  ...props
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (seen) track('section_view', { section_id: id });
  }, [seen, id]);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'relative isolate scroll-mt-20',
        backgrounds[tone],
        padded && 'py-20 md:py-32',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
