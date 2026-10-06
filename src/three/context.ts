import { createContext, useContext, type RefObject } from 'react';
import type { MotionValue } from 'motion/react';
import type { DeviceTier } from '@/hooks/useDeviceTier';

export type SceneName = 'emotionBlob' | 'patternKnot' | 'confettiOrbs';

/** Estado mutável compartilhado entre o slot (DOM) e a cena (useFrame) — sem re-render. */
export interface SlotInteraction {
  /** Ponteiro normalizado (-1..1) relativo ao slot. */
  pointer: { x: number; y: number };
  /** Velocidade de rotação vinda do arrasto (decai com inércia). */
  spin: number;
  /** performance.now() do último toque/pulso. */
  pulseAt: number;
  hover: boolean;
}

export interface SlotEntry {
  id: string;
  scene: SceneName;
  ref: RefObject<HTMLDivElement | null>;
  interactionRef: RefObject<SlotInteraction>;
  progress?: MotionValue<number>;
}

export interface Scene3DContextValue {
  tier: DeviceTier;
  /** true quando o aparelho vai renderizar 3D. */
  enabled: boolean;
  /** true depois que o canvas WebGL foi criado. */
  ready: boolean;
  register: (entry: SlotEntry) => () => void;
}

export const Scene3DContext = createContext<Scene3DContextValue>({
  tier: 'low',
  enabled: false,
  ready: false,
  register: () => () => {},
});

export const useScene3D = () => useContext(Scene3DContext);

export function createInteraction(): SlotInteraction {
  return { pointer: { x: 0, y: 0 }, spin: 0, pulseAt: -Infinity, hover: false };
}

/** Intensidade 0→1→0 de um pulso com duração `seconds`. */
export function pulseAmount(pulseAt: number, now: number, seconds = 1.1): number {
  const t = (now - pulseAt) / 1000;
  if (t < 0 || t > seconds) return 0;
  return Math.sin((t / seconds) * Math.PI);
}
