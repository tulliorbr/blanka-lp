import type { ChipContent } from '@/content/types';
import { cn } from '@/lib/cn';
import { Reveal, Stagger } from '@/motion/Reveal';
import { Chip } from '@/ui/Chip';

export interface InfoChipsProps {
  chips: ChipContent[];
  trigger?: 'mount' | 'inView';
  delay?: number;
  /** Mobile: linha com scroll horizontal em vez de quebrar. */
  scrollOnMobile?: boolean;
  className?: string;
}

export function InfoChips({ chips, trigger, delay, scrollOnMobile, className }: InfoChipsProps) {
  return (
    <Stagger
      as="ul"
      trigger={trigger}
      delay={delay}
      className={cn(
        'flex gap-2.5',
        scrollOnMobile
          ? '-mx-4 snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'
          : 'flex-wrap',
        className,
      )}
    >
      {chips.map((chip) => (
        <Reveal key={chip.label} as="li" preset="scaleIn" className="snap-start">
          <Chip icon={chip.icon} label={chip.label} tone={chip.tone} />
        </Reveal>
      ))}
    </Stagger>
  );
}
