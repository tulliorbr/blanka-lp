import { useEffect, useId, useRef, type PointerEvent, type ReactNode } from 'react';
import type { MotionValue } from 'motion/react';
import { cn } from '@/lib/cn';
import { MorphBlob } from '@/motion/MorphBlob';
import { createInteraction, useScene3D, type SceneName } from './context';

export interface Scene3DSlotProps {
  scene: SceneName;
  /** Progresso 0→1 repassado à cena (ex.: scroll da seção). */
  progress?: MotionValue<number>;
  /** Mudar este valor dispara um pulso na cena. */
  pulseKey?: number;
  /** false → slot não captura toques (cena puramente decorativa). */
  interactive?: boolean;
  /** Conteúdo exibido sem WebGL ou até o 3D carregar. */
  fallback?: ReactNode;
  className?: string;
}

/**
 * Área no DOM onde uma cena 3D é desenhada pelo canvas único (drei <View track>).
 * Fica no bundle principal; a cena em si é lazy.
 */
export function Scene3DSlot({
  scene,
  progress,
  pulseKey,
  interactive = true,
  fallback,
  className,
}: Scene3DSlotProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const interactionRef = useRef(createInteraction());
  const drag = useRef<{ x: number; startX: number; startY: number } | null>(null);
  const { enabled, ready, tier, register } = useScene3D();

  useEffect(() => {
    if (!enabled) return;
    return register({ id, scene, ref, interactionRef, progress });
  }, [enabled, register, id, scene, progress]);

  useEffect(() => {
    if (pulseKey) interactionRef.current.pulseAt = performance.now();
  }, [pulseKey]);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    interactionRef.current.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    interactionRef.current.pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    if (drag.current) {
      interactionRef.current.spin += (e.clientX - drag.current.x) * 0.004;
      drag.current.x = e.clientX;
    }
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    drag.current = { x: e.clientX, startX: e.clientX, startY: e.clientY };
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (d && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 8) {
      interactionRef.current.pulseAt = performance.now();
      interactionRef.current.spin += 0.18;
    }
  }

  const handlers = interactive
    ? {
        onPointerMove,
        onPointerDown,
        onPointerUp,
        onPointerCancel: () => (drag.current = null),
        onPointerEnter: () => (interactionRef.current.hover = true),
        onPointerLeave: () => {
          interactionRef.current.hover = false;
          drag.current = null;
        },
      }
    : {};

  const fallbackNode =
    fallback === undefined ? (
      <MorphBlob animated={tier !== 'static' && !ready} className="w-[78%]" />
    ) : (
      fallback
    );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'relative grid place-items-center',
        interactive ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'pointer-events-none',
        className,
      )}
      {...handlers}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 grid place-items-center transition-[opacity,visibility] duration-700',
          // invisible: depois do fade o fallback sai da pintura e para de custar.
          ready ? 'invisible opacity-0' : 'opacity-100',
        )}
      >
        {fallbackNode}
      </div>
    </div>
  );
}
