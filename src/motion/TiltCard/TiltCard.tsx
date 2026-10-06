import type { PointerEvent, ReactNode } from 'react';
import { m, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { usePointerFine } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/cn';
import { spring } from '@/motion/presets';

export interface TiltCardProps {
  /** Inclinação máxima em graus. */
  max?: number;
  glare?: boolean;
  className?: string;
  children: ReactNode;
}

/** Inclinação 3D que segue o ponteiro (desktop) e "squish" ao tocar (mobile). */
export function TiltCard({ max = 10, glare = true, className, children }: TiltCardProps) {
  const fine = usePointerFine();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring.soft);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring.soft);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.45), transparent 55%)`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (!fine) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div className={cn('[perspective:1000px]', className)}>
      <m.div
        className="group/tilt relative h-full [transform-style:preserve-3d]"
        style={fine ? { rotateX, rotateY } : undefined}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileHover={fine ? { scale: 1.02 } : undefined}
        whileTap={{ scale: 0.97 }}
        transition={spring.bouncy}
      >
        {children}
        {glare && fine && (
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: glareBg }}
          />
        )}
      </m.div>
    </div>
  );
}
