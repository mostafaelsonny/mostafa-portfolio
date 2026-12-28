import { Fragment, useCallback, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionPolicy } from '@/application';
import { cn } from '@/lib/cn';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ScrubTextRevealProps {
  text: string;
  className?: string;
  as?: 'p' | 'h2' | 'h3' | 'blockquote';
  start?: string;
  end?: string;
}

const INITIAL_WORD_OPACITY = 0.22;

export function ScrubTextReveal({
  text,
  className,
  as: Tag = 'p',
  start = 'top 84%',
  end = 'bottom 44%',
}: ScrubTextRevealProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const containerRef = useRef<HTMLElement | null>(null);

  const setContainerNode = useCallback((node: HTMLElement | null) => {
    containerRef.current = node;
  }, []);

  const words = text.split(' ').filter((word) => word.length > 0);

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current || words.length === 0) {
        return;
      }

      gsap.fromTo(
        '.js-scrub-word',
        { opacity: INITIAL_WORD_OPACITY },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            end,
            scrub: 0.5,
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, text, start, end],
      revertOnUpdate: true,
    },
  );

  return (
    <Tag ref={setContainerNode} className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className={cn(
              'js-scrub-word inline-block',
              !prefersReducedMotion && 'opacity-[0.22]',
            )}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
