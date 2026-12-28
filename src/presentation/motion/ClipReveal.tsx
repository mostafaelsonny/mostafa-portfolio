import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { useMotionPolicy } from '@/application';
import { DURATION, EASE, VIEWPORT } from './tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type ClipRevealDirection = 'up' | 'center' | 'aperture';

export interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: ClipRevealDirection;
  scrub?: boolean;
}

const CLIP_PATHS: Record<
  ClipRevealDirection,
  { readonly initial: string; readonly target: string }
> = {
  up: {
    initial: 'inset(12% 0% 0% 0% round 16px)',
    target: 'inset(0% 0% 0% 0% round 16px)',
  },
  center: {
    initial: 'inset(0% 18% 0% 18% round 16px)',
    target: 'inset(0% 0% 0% 0% round 16px)',
  },
  aperture: {
    initial: 'inset(3.5% 3.5% 3.5% 3.5% round 22px)',
    target: 'inset(0% 0% 0% 0% round 16px)',
  },
};

export function ClipReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  scrub = false,
}: ClipRevealProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const containerRef = useRef<HTMLDivElement>(null);
  const { initial, target } = CLIP_PATHS[direction];

  useGSAP(
    () => {
      if (prefersReducedMotion || !scrub || !containerRef.current) {
        return;
      }

      gsap.fromTo(
        containerRef.current,
        { clipPath: initial },
        {
          clipPath: target,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            end: 'center 48%',
            scrub: 0.5,
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, scrub, direction],
      revertOnUpdate: true,
    },
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (scrub) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{
        clipPath: initial,
        opacity: direction === 'aperture' ? 0.85 : 0.001,
      }}
      whileInView={{
        clipPath: target,
        opacity: 1,
      }}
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
