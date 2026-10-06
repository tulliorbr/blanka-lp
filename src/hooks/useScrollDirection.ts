import { useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';

/** Direção do scroll + se a página já saiu do topo. */
export function useScrollDirection(threshold = 8) {
  const { scrollY } = useScroll();
  const [state, setState] = useState({ direction: 'up' as 'up' | 'down', scrolled: false });

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const delta = y - prev;
    const scrolled = y > 24;
    const direction = Math.abs(delta) < threshold ? state.direction : delta > 0 ? 'down' : 'up';
    if (direction !== state.direction || scrolled !== state.scrolled) {
      setState({ direction: y < 120 ? 'up' : direction, scrolled });
    }
  });

  return state;
}
