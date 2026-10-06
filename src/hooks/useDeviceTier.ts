import { useSyncExternalStore } from 'react';
import { useReducedMotion } from 'motion/react';
import { hasWebGL } from '@/lib/webgl';

/**
 * static → sem animação (prefers-reduced-motion)
 * low    → fallback animado em CSS (sem WebGL, economia de dados, aparelho fraco)
 * mid    → 3D com geometria reduzida (celulares)
 * high   → 3D completo (desktop)
 */
export type DeviceTier = 'static' | 'low' | 'mid' | 'high';

interface NavigatorHints extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

export function detectTier(reducedMotion: boolean): DeviceTier {
  if (typeof window === 'undefined') return 'low';
  if (reducedMotion) return 'static';
  const nav = navigator as NavigatorHints;
  if (nav.connection?.saveData || !hasWebGL()) return 'low';
  const memory = nav.deviceMemory ?? 4;
  const cores = nav.hardwareConcurrency ?? 4;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (memory <= 2 || cores <= 2) return 'low';
  if (coarse || window.innerWidth < 768 || cores <= 4) return 'mid';
  return 'high';
}

const cache = new Map<boolean, DeviceTier>();
const noopSubscribe = () => () => {};

/**
 * No HTML pré-renderizado (e na hidratação) é sempre 'low', igual nos dois lados;
 * em seguida o navegador troca para o tier real. Evita divergência na hidratação.
 */
export function useDeviceTier(): DeviceTier {
  const reduced = useReducedMotion() ?? false;
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      if (!cache.has(reduced)) cache.set(reduced, detectTier(reduced));
      return cache.get(reduced)!;
    },
    () => 'low',
  );
}
