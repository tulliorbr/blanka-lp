import { m, type MotionValue } from 'motion/react';

export interface DrawPathProps {
  d: string;
  viewBox: string;
  stroke?: string;
  strokeWidth?: number;
  /** Progresso controlado (ex.: scroll). Sem ele, desenha ao entrar na tela. */
  progress?: MotionValue<number>;
  className?: string;
}

/** Traço SVG que se desenha (sublinhados "à mão", linha da timeline). */
export function DrawPath({
  d,
  viewBox,
  stroke = 'currentColor',
  strokeWidth = 4,
  progress,
  className,
}: DrawPathProps) {
  const pathProps = progress
    ? { style: { pathLength: progress } }
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.8 },
        transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] as const, delay: 0.3 },
      };
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <m.path
        d={d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        {...pathProps}
      />
    </svg>
  );
}
