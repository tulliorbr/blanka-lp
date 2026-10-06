import type { HTMLAttributes } from 'react';
import type { ColorTone } from '@/content/types';
import { cn } from '@/lib/cn';
import { toneClasses, toneShadow } from '@/lib/tones';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: ColorTone;
  elevated?: boolean;
}

/** Só aparência — animações vêm de wrappers (TiltCard, Reveal). */
export function Card({ tone, elevated, className, style, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'text-ink relative overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-8',
        tone ? toneClasses[tone].bg : 'bg-paper',
        className,
      )}
      style={elevated && tone ? { boxShadow: toneShadow(tone), ...style } : style}
      {...props}
    />
  );
}
