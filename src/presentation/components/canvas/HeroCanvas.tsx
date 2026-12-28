import { type ReactElement, useEffect, useRef, useState } from 'react';

import type { ThemeMode, WebGLQualityTier } from '@/domain';
import { cn } from '@/lib/cn';

import { HeroSceneController } from './engine/HeroSceneController';

export interface HeroCanvasProps {
  readonly theme: ThemeMode;
  readonly reducedMotion: boolean;
  readonly qualityTier: WebGLQualityTier;
  readonly maxDpr: number;
  readonly className?: string;
}

/**
 * Thin React adapter mounting `HeroSceneController` onto a `<canvas>`.
 * Zero per-frame React state updates: pointer, scroll, resize, visibility, and
 * intersection events write imperatively into the controller.
 */
export function HeroCanvas({
  theme,
  reducedMotion,
  qualityTier,
  maxDpr,
  className,
}: HeroCanvasProps): ReactElement | null {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<HeroSceneController | null>(null);

  // One-time fade-in once the first WebGL frame renders; degrades gracefully on context loss or init error.
  const [isReady, setIsReady] = useState(false);
  const [isContextLost, setIsContextLost] = useState(false);
  const [hasInitError, setHasInitError] = useState(false);

  // Refs capture latest initial config without forcing full WebGL remounts on theme/motion changes.
  const latestThemeRef = useRef<ThemeMode>(theme);
  const latestReducedMotionRef = useRef<boolean>(reducedMotion);
  latestThemeRef.current = theme;
  latestReducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let isInView = true;
    let isDocHidden = document.hidden;

    const controller = new HeroSceneController({
      onFirstFrame: () => {
        if (!disposed) setIsReady(true);
      },
      onContextLost: () => {
        if (!disposed) setIsContextLost(true);
      },
      onContextRestored: () => {
        if (!disposed) {
          setIsContextLost(false);
          setIsReady(true);
        }
      },
    });

    controllerRef.current = controller;

    try {
      controller.mount(canvas, {
        theme: latestThemeRef.current,
        reducedMotion: latestReducedMotionRef.current,
        qualityTier,
        maxDpr,
      });
    } catch {
      controller.dispose();
      controllerRef.current = null;
      if (!disposed) setHasInitError(true);
      return;
    }

    const syncPausedState = (): void => {
      controller.setPaused(isDocHidden || !isInView);
    };

    const syncScrollProgress = (): void => {
      const rect = container.getBoundingClientRect();
      const heroHeight = Math.max(rect.height, window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / heroHeight, 0), 1);
      controller.setScroll(progress);
    };

    const handlePointerMove = (event: PointerEvent): void => {
      const width = Math.max(window.innerWidth, 1);
      const height = Math.max(window.innerHeight, 1);
      // Convert screen coordinates to WebGL UV space (origin bottom-left)
      const nx = event.clientX / width;
      const ny = 1 - event.clientY / height;
      controller.setPointer(nx, ny);
    };

    const handleVisibilityChange = (): void => {
      isDocHidden = document.hidden;
      syncPausedState();
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      controller.resize(width, height, window.devicePixelRatio || 1);
      syncScrollProgress();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        syncPausedState();
      },
      {
        threshold: 0,
        rootMargin: '80px 0px',
      },
    );
    intersectionObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', syncScrollProgress, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    syncScrollProgress();
    syncPausedState();

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', syncScrollProgress);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      controller.dispose();
      controllerRef.current = null;
    };
  }, [qualityTier, maxDpr]);

  useEffect(() => {
    controllerRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    controllerRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  if (hasInitError) {
    return null;
  }

  const showCanvas = isReady && !isContextLost;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <canvas
        ref={canvasRef}
        className={cn(
          'block h-full w-full transition-opacity duration-700 ease-out',
          showCanvas ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  );
}

export default HeroCanvas;
