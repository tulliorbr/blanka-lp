import { m } from 'motion/react';
import { cn } from '@/lib/cn';
import { spring } from '@/motion/presets';

export interface MenuToggleProps {
  open: boolean;
  onToggle: () => void;
  className?: string;
}

/** Hambúrguer que vira X. */
export function MenuToggle({ open, onToggle, className }: MenuToggleProps) {
  const line = 'absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-ink';
  return (
    <m.button
      type="button"
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Fechar menu' : 'Abrir menu'}
      onClick={onToggle}
      whileTap={{ scale: 0.9 }}
      className={cn('bg-sun relative size-12 rounded-full', className)}
    >
      <m.span
        className={line}
        style={{ top: 18 }}
        animate={open ? { top: 23, rotate: 45 } : { top: 18, rotate: 0 }}
        transition={spring.bouncy}
      />
      <m.span
        className={line}
        style={{ top: 23 }}
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
      />
      <m.span
        className={line}
        style={{ top: 28 }}
        animate={open ? { top: 23, rotate: -45 } : { top: 28, rotate: 0 }}
        transition={spring.bouncy}
      />
    </m.button>
  );
}
