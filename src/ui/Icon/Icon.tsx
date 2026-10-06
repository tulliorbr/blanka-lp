import type { ColorTone } from '@/content/types';
import { cn } from '@/lib/cn';
import { toneClasses } from '@/lib/tones';
import { icons, type IconName } from './icons';

export interface IconProps {
  name: IconName;
  size?: number;
  /** Quando definido, desenha o ícone dentro de um círculo colorido. */
  tone?: ColorTone;
  className?: string;
}

export function Icon({ name, size = 20, tone, className }: IconProps) {
  const Glyph = icons[name];
  const glyph = <Glyph size={size} strokeWidth={1.75} aria-hidden="true" />;
  if (!tone) return <span className={cn('inline-flex', className)}>{glyph}</span>;
  return (
    <span
      className={cn(
        'text-ink inline-grid shrink-0 place-items-center rounded-full',
        toneClasses[tone].bg,
        className,
      )}
      style={{ width: size * 2.2, height: size * 2.2 }}
    >
      {glyph}
    </span>
  );
}
