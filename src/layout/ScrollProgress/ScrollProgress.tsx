import { m, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-brand-gradient fixed inset-x-0 top-0 z-[55] h-1 origin-left"
    />
  );
}
