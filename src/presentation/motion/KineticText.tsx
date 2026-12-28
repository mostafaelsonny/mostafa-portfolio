import { motion } from 'motion/react';
import { useMotionPolicy } from '@/application';
import { cn } from '@/lib/cn';
import { DURATION, EASE, STAGGER, VIEWPORT } from './tokens';

export interface KineticTextProps {
  lines: readonly string[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function KineticText({
  lines,
  as: Tag = 'h1',
  className,
  lineClassName,
  delay = 0,
  stagger = STAGGER.hero,
  immediate = false,
}: KineticTextProps) {
  const { prefersReducedMotion } = useMotionPolicy();

  return (
    <Tag className={className}>
      {lines.map((line, index) => {
        const lineDelay = delay + index * stagger;

        if (prefersReducedMotion) {
          return (
            <span key={`${line}-${index}`} className={cn('block', lineClassName)}>
              {line}
            </span>
          );
        }

        const motionProps = immediate
          ? {
              initial: { y: '108%', opacity: 0.001 },
              animate: { y: '0%', opacity: 1 },
            }
          : {
              initial: { y: '108%', opacity: 0.001 },
              whileInView: { y: '0%', opacity: 1 },
              viewport: VIEWPORT,
            };

        return (
          <span
            key={`${line}-${index}`}
            className="block overflow-hidden pb-[0.09em] -mb-[0.09em]"
          >
            <motion.span
              className={cn('block', lineClassName)}
              {...motionProps}
              transition={{
                duration: DURATION.heroLine,
                delay: lineDelay,
                ease: EASE.expoOut,
              }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
