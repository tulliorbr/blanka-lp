import { useRef, type PointerEvent, type ReactNode } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { usePointerFine } from '@/hooks/useMediaQuery';

export interface MagneticProps {
  strength?: number;
  className?: string;
  children: ReactNode;
}

/** O filho é levemente atraído pelo cursor. Inativo em toque e com movimento reduzido. */
export function Magnetic({ strength = 0.3, className, children }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const active = fine && !reduced;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!active || !el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <m.div
      ref={ref}
      className={className ?? 'inline-flex'}
      style={active ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </m.div>
  );
}
