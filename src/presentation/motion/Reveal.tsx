import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { useMotionPolicy } from '@/application';
import { DURATION, EASE, VIEWPORT } from './tokens';

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: RevealProps) {
  const { prefersReducedMotion } = useMotionPolicy();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{
        duration: DURATION.reveal,
        delay,
        ease: EASE.expoOut,
      }}
    >
      {children}
    </motion.div>
  );
}
