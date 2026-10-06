import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export interface CountUpProps {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/** Número que conta de 0 até `to` ao entrar na tela. */
export function CountUp({ to, suffix = '', duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    // rAF simples: evita puxar o motor completo de animate() para o bundle inicial.
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      el.textContent = `${Math.round(easeOutCubic(t) * to)}${suffix}`;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, to, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {reduced ? to : 0}
      {suffix}
    </span>
  );
}
