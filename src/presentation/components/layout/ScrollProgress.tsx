import { motion, useScroll, useSpring } from 'motion/react';
import { useMotionPolicy } from '@/application';

export function ScrollProgress() {
  const { prefersReducedMotion } = useMotionPolicy();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 h-[2px] bg-transparent"
      style={{ zIndex: 'var(--z-progress)' }}
    >
      <motion.div
        className="h-full w-full origin-left bg-[var(--accent-text)] dark:bg-[var(--accent)]"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
      />
    </div>
  );
}
