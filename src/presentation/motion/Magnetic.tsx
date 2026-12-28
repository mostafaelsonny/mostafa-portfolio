import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useMotionPolicy } from '@/application';
import { cn } from '@/lib/cn';
import { SPRING } from './tokens';

export interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

const MAX_OFFSET_PX = 14;

export function Magnetic({
  children,
  strength = 0.26,
  className,
}: MagneticProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING.magnetic);
  const y = useSpring(rawY, SPRING.magnetic);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const enabled = isFinePointer && !prefersReducedMotion;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const deltaX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const deltaY = (event.clientY - (rect.top + rect.height / 2)) * strength;

    rawX.set(Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, deltaX)));
    rawY.set(Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, deltaY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!enabled) {
    return <div className={cn('inline-flex', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={containerRef}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}
