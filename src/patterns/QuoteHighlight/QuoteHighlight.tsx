import { m } from 'motion/react';
import { cn } from '@/lib/cn';
import { DrawPath } from '@/motion/DrawPath';
import { Reveal } from '@/motion/Reveal';
import { spring } from '@/motion/presets';

export interface QuoteHighlightProps {
  quote: string;
  className?: string;
}

/** Citação grande com aspas que "caem" e sublinhado desenhado à mão. */
export function QuoteHighlight({ quote, className }: QuoteHighlightProps) {
  return (
    <figure className={cn('relative', className)}>
      <m.span
        aria-hidden="true"
        className="font-display text-coral absolute -top-10 -left-2 text-[7rem] leading-none select-none sm:-left-6"
        initial={{ opacity: 0, y: -30, rotate: -20 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={spring.bouncy}
      >
        “
      </m.span>
      <Reveal preset="blurIn">
        <blockquote className="font-display text-h3 relative leading-snug font-medium text-balance">
          {quote}
        </blockquote>
      </Reveal>
      <DrawPath
        viewBox="0 0 300 20"
        d="M4 14 C 60 4, 120 18, 180 9 S 270 6, 296 12"
        stroke="var(--color-coral)"
        strokeWidth={5}
        className="mt-3 h-4 w-48"
      />
    </figure>
  );
}
