import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import { usePointerFine } from '@/hooks/useMediaQuery';

/** Lenis só no desktop; no celular o scroll nativo é mais fluido e previsível. */
export function SmoothScroll() {
  const fine = usePointerFine();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;
    let raf = 0;
    let destroy = () => {};
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ anchors: { offset: -80 }, lerp: 0.1 });
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      destroy = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      destroy();
    };
  }, [fine, reduced]);

  return null;
}
