import { useRef, type ReactNode } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

export interface ParallaxProps {
  /** Deslocamento em px ao longo da passagem pela tela (negativo sobe). */
  offset?: number;
  className?: string;
  children: ReactNode;
}

export function Parallax({ offset = -60, className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-offset / 2, offset / 2]);
  return (
    <m.div ref={ref} className={className} style={reduced ? undefined : { y }}>
      {children}
    </m.div>
  );
}
