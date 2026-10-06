import { m } from 'motion/react';
import type { ColorTone } from '@/content/types';
import { cn } from '@/lib/cn';
import { spring } from '@/motion/presets';
import { Icon, type IconName } from '@/ui/Icon';

export interface ChipProps {
  icon: IconName;
  label: string;
  tone?: ColorTone;
  className?: string;
}

export function Chip({ icon, label, tone = 'sky', className }: ChipProps) {
  return (
    <m.span
      className={cn(
        'bg-paper/85 text-ink ring-ink/5 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-left text-sm leading-snug font-medium shadow-sm ring-1 backdrop-blur',
        className,
      )}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.95 }}
      transition={spring.bouncy}
    >
      <Icon name={icon} tone={tone} size={15} />
      {label}
    </m.span>
  );
}
