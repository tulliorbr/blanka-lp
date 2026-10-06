import { m, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { cn } from '@/lib/cn';

export interface ScrollWordsProps {
  text: string;
  /** Progresso 0→1 (normalmente o scrollYProgress da seção). */
  progress: MotionValue<number>;
  /** Trecho do progresso em que a revelação acontece. */
  range?: [number, number];
  highlight?: string[];
  className?: string;
}

/** Cada palavra acende conforme o scroll avança. */
export function ScrollWords({
  text,
  progress,
  range = [0, 1],
  highlight = [],
  className,
}: ScrollWordsProps) {
  const reduced = useReducedMotion();
  const words = text.split(' ');
  if (reduced) return <p className={className}>{text}</p>;

  const [start, end] = range;
  const step = (end - start) / words.length;
  return (
    <p className={cn('flex flex-wrap gap-x-[0.28em]', className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          progress={progress}
          from={start + step * i}
          to={start + step * (i + 1.5)}
          highlighted={highlight.includes(word)}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

interface WordProps {
  progress: MotionValue<number>;
  from: number;
  to: number;
  highlighted: boolean;
  children: string;
}

function Word({ progress, from, to, highlighted, children }: WordProps) {
  const opacity = useTransform(progress, [from, to], [0.18, 1]);
  const y = useTransform(progress, [from, to], [6, 0]);
  return (
    <m.span aria-hidden="true" style={{ opacity, y }} className={cn(highlighted && 'text-sun')}>
      {children}
    </m.span>
  );
}
