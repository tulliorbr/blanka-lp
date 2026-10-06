import type { HTMLAttributes } from 'react';
import { m } from 'motion/react';
import type { ColorTone } from '@/content/types';
import { cn } from '@/lib/cn';
import { toneClasses } from '@/lib/tones';
import { spring } from '@/motion/presets';

export interface PillProps extends Pick<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'> {
  tone?: ColorTone;
}

export function Pill({ tone = 'sun', className, children }: PillProps) {
  return (
    <m.span
      className={cn(
        'text-ink inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold tracking-wide',
        toneClasses[tone].bg,
        className,
      )}
      whileHover={{ rotate: -3, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={spring.bouncy}
    >
      {children}
    </m.span>
  );
}
