import { m } from 'motion/react';
import { cn } from '@/lib/cn';
import { spring } from '@/motion/presets';

export interface SignItemProps {
  text: string;
  checked: boolean;
  onToggle: () => void;
}

/** Botão-checkbox grande: o check se desenha e o fundo preenche de menta. */
export function SignItem({ text, checked, onToggle }: SignItemProps) {
  return (
    <m.button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      whileTap={{ scale: 0.97 }}
      transition={spring.bouncy}
      className={cn(
        'relative flex min-h-14 w-full items-start gap-4 overflow-hidden rounded-[var(--radius-md)] p-4 text-left ring-2 transition-[box-shadow,color] duration-300 sm:p-5',
        checked ? 'ring-mint-deep' : 'bg-paper/70 hover:ring-mint ring-transparent',
      )}
    >
      <m.span
        aria-hidden="true"
        className="bg-mint absolute inset-0"
        initial={false}
        animate={{
          clipPath: checked ? 'circle(150% at 1.75rem 1.75rem)' : 'circle(0% at 1.75rem 1.75rem)',
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
      <span
        aria-hidden="true"
        className={cn(
          'relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300',
          checked ? 'border-ink bg-ink text-mint' : 'border-ink/30 bg-paper',
        )}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none">
          <m.path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: 0.35, delay: checked ? 0.1 : 0 }}
          />
        </svg>
      </span>
      <span className="text-ink relative text-base leading-snug font-medium">{text}</span>
    </m.button>
  );
}
