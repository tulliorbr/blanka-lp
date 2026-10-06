import type { Transition, Variants } from 'motion/react';

export const duration = { fast: 0.18, base: 0.35, slow: 0.6, slower: 0.9 };

export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const spring = {
  soft: { type: 'spring', stiffness: 120, damping: 20 } satisfies Transition,
  bouncy: { type: 'spring', stiffness: 380, damping: 18 } satisfies Transition,
};

export type RevealPreset = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'blurIn' | 'slideLeft';

export const revealVariants: Record<RevealPreset, Variants> = {
  fadeUp: { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } },
  fadeIn: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  scaleIn: { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } },
  blurIn: {
    hidden: { opacity: 0, filter: 'blur(10px)' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  },
  slideLeft: { hidden: { opacity: 0, x: -28 }, visible: { opacity: 1, x: 0 } },
};

export const revealTransition: Transition = { duration: duration.slow, ease: ease.out };
