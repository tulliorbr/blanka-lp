import { m } from 'motion/react';
import { cn } from '@/lib/cn';
import { ease } from '@/motion/presets';

export interface SplitTextProps {
  text: string;
  /** Palavras destacadas com o gradiente de marca. */
  highlight?: string[];
  trigger?: 'mount' | 'inView';
  delay?: number;
  className?: string;
}

/** Texto que entra palavra por palavra, subindo de dentro de uma máscara. */
export function SplitText({
  text,
  highlight = [],
  trigger = 'inView',
  delay = 0,
  className,
}: SplitTextProps) {
  const words = text.split(' ');
  const triggerProps =
    trigger === 'mount'
      ? { animate: 'visible' }
      : { whileInView: 'visible', viewport: { once: true, amount: 0.5 } };

  return (
    <>
      <span className="sr-only">{text}</span>
      <m.span
        aria-hidden="true"
        className={cn('inline', className)}
        initial="hidden"
        variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
        {...triggerProps}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top"
          >
            <m.span
              className={cn('inline-block', highlight.includes(word) && 'text-brand-gradient')}
              variants={{
                hidden: { y: '110%', rotate: 4 },
                visible: { y: '0%', rotate: 0, transition: { duration: 0.8, ease: ease.out } },
              }}
            >
              {word}
            </m.span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </m.span>
    </>
  );
}
