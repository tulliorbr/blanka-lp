import type { MotionValue } from 'motion/react';
import type { DeviceTier } from '@/hooks/useDeviceTier';
import type { RefObject } from 'react';
import type { SlotInteraction } from '../context';

export interface SceneProps {
  interactionRef: RefObject<SlotInteraction>;
  progress?: MotionValue<number>;
  tier: DeviceTier;
}
