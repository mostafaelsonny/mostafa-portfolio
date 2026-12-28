import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useMotionPolicy } from '@/application';
import { SPRING } from '@/presentation/motion/tokens';

type CursorVariant = 'default' | 'pointer' | 'case';

function resolveCursorVariant(target: EventTarget | null): CursorVariant {
  if (!(target instanceof Element)) return 'default';

  const explicit = target.closest<HTMLElement>('[data-cursor]');
  if (explicit) {
    const mode = explicit.dataset.cursor;
    if (mode === 'case') return 'case';
    if (mode === 'pointer') return 'pointer';
  }

  const interactive = target.closest(
    'a, button, [role="button"], input, textarea, select, summary'
  );
  if (interactive) return 'pointer';

  return 'default';
}

export function CustomCursor() {
  const { prefersReducedMotion } = useMotionPolicy();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  const ringX = useSpring(pointerX, SPRING.magnetic);
  const ringY = useSpring(pointerY, SPRING.magnetic);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine)');
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let isShown = false;
    let currentVariant: CursorVariant = 'default';

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);

      if (!isShown) {
        isShown = true;
        setVisible(true);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const next = resolveCursorVariant(event.target);
      if (next !== currentVariant) {
        currentVariant = next;
        setVariant(next);
      }
    };

    const handlePointerLeave = () => {
      isShown = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) return null;

  const isCase = variant === 'case';
  const isPointer = variant === 'pointer';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      style={{ zIndex: 'var(--z-cursor)' }}
    >
      {/* Spring-damped reticle / contextual pill */}
      <motion.div
        className="fixed left-0 top-0 flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isCase ? 104 : isPointer ? 40 : 26,
          height: isCase ? 34 : isPointer ? 40 : 26,
          backgroundColor: isCase
            ? 'var(--accent)'
            : isPointer
              ? 'rgba(var(--spotlight-rgb), 0.08)'
              : 'transparent',
          borderColor: isCase
            ? 'var(--accent)'
            : isPointer
              ? 'var(--accent-text)'
              : 'var(--border-specular)',
        }}
        transition={SPRING.snappy}
        initial={false}
      >
        <div
          className="h-full w-full rounded-full border flex items-center justify-center"
          style={{
            borderColor: 'inherit',
          }}
        >
          {isCase && (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)] whitespace-nowrap">
              VIEW CASE ↗
            </span>
          )}
        </div>
      </motion.div>

      {/* Crisp direct center dot (hidden when expanded into case pill) */}
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-text)] dark:bg-[var(--accent)]"
        style={{
          x: pointerX,
          y: pointerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isCase ? 1 : 0,
          scale: isPointer ? 0.65 : 1,
        }}
        transition={{ duration: 0.14 }}
        initial={false}
      />
    </div>
  );
}
