import type { TargetAndTransition } from 'motion/react';
import type { IconName } from '@/ui/Icon';

/** Micro-animação própria de cada ícone ao passar o mouse / tocar no card. */
export const iconMotion: Partial<Record<IconName, TargetAndTransition>> = {
  'battery-low': { scaleX: [1, 0.7, 1], transition: { duration: 0.8 } },
  repeat: { rotate: [0, 360], transition: { duration: 0.9, ease: 'easeInOut' } },
  undo: { x: [0, -6, 0], rotate: [0, -25, 0], transition: { duration: 0.7 } },
  wind: { x: [0, 6, -3, 0], transition: { duration: 0.9 } },
  'heart-crack': { scale: [1, 1.25, 0.95, 1.1, 1], transition: { duration: 0.8 } },
  waves: { y: [0, -4, 3, 0], transition: { duration: 0.9 } },
};
