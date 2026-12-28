import { type ReactElement, Suspense, lazy } from 'react';

import { useMotionPolicy, useThemeController, useWebGLCapability } from '@/application';
import { cn } from '@/lib/cn';
import { ErrorBoundary } from '@/presentation/components/ui';

import type { HeroStageProps } from './engine/types';
import { HeroFallback } from './HeroFallback';

const LazyHeroCanvas = lazy(() => import('./HeroCanvas'));

/**
 * HeroStage — Composes the instant-paint CSS atmospheric fallback underneath
 * the lazily code-split Three.js GLSL centerpiece.
 *
 * - Zero LCP block: `three` only loads asynchronously via `React.lazy`.
 * - CLS = 0: Identical absolute-fill layout box for fallback and WebGL canvas.
 * - Full resilience: skips WebGL on unsupported/fallback tiers and catches runtime failures.
 */
export function HeroStage({ className }: HeroStageProps): ReactElement {
  const { theme } = useThemeController();
  const { prefersReducedMotion } = useMotionPolicy();
  const capability = useWebGLCapability();

  const shouldMountWebGL = capability.supported && capability.qualityTier !== 'fallback';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-0 overflow-hidden select-none',
        className,
      )}
    >
      <HeroFallback theme={theme} />

      {shouldMountWebGL ? (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <LazyHeroCanvas
              theme={theme}
              reducedMotion={prefersReducedMotion}
              qualityTier={capability.qualityTier}
              maxDpr={capability.maxDpr}
            />
          </Suspense>
        </ErrorBoundary>
      ) : null}
    </div>
  );
}
