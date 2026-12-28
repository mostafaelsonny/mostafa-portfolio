import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useMotionPolicy } from '@/application';
import { cn } from '@/lib/cn';

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
  'data-cursor'?: string;
}

export function SpotlightCard({
  children,
  className,
  as: Tag = 'div',
  'data-cursor': dataCursor,
}: SpotlightCardProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    node.style.setProperty('--mx', `${x}px`);
    node.style.setProperty('--my', `${y}px`);
    node.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--spotlight-opacity', '0');
  };

  return (
    <Tag
      ref={cardRef}
      data-cursor={dataCursor}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'surface-card spotlight-surface rounded-[var(--radius-lg)] overflow-hidden',
        'transition-[border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-specular)]',
        className
      )}
    >
      {children}
    </Tag>
  );
}
