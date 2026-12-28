import type { ReactElement } from 'react';

import type { ThemeMode } from '@/domain';
import { cn } from '@/lib/cn';

export interface HeroFallbackProps {
  readonly theme: ThemeMode;
  readonly className?: string;
}

/**
 * Zero-LCP-block, pure-CSS atmospheric radial-mesh backdrop + architectural orb & hairline grid.
 * Matches both Abyssal Aegean (Dark) and Warm Limestone (Light) themes with identical layout box (CLS = 0).
 * Always mounted beneath HeroCanvas and serves as the resilient fallback when WebGL is unavailable.
 */
export function HeroFallback({ theme, className }: HeroFallbackProps): ReactElement {
  const isLight = theme === 'light';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none transition-colors duration-500',
        className,
      )}
      style={{
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      {/* Atmospheric dual-theme radial mesh gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          backgroundImage: isLight
            ? [
                'radial-gradient(62% 58% at 69% 49%, rgba(209, 200, 184, 0.7) 0%, rgba(232, 224, 209, 0.36) 44%, rgba(244, 240, 232, 0) 76%)',
                'radial-gradient(36% 36% at 68% 48%, rgba(223, 153, 41, 0.14) 0%, rgba(133, 77, 7, 0.04) 48%, transparent 74%)',
                'radial-gradient(48% 42% at 18% 24%, rgba(252, 251, 248, 0.78) 0%, transparent 72%)',
              ].join(', ')
            : [
                'radial-gradient(62% 58% at 69% 49%, rgba(25, 70, 82, 0.72) 0%, rgba(16, 44, 53, 0.38) 46%, rgba(9, 24, 29, 0) 78%)',
                'radial-gradient(36% 36% at 68% 48%, rgba(235, 177, 70, 0.16) 0%, rgba(212, 123, 43, 0.05) 46%, transparent 74%)',
                'radial-gradient(48% 44% at 16% 24%, rgba(31, 92, 99, 0.28) 0%, transparent 72%)',
              ].join(', '),
        }}
      />

      {/* Architectural hairline coordinate grid masked around the focal field */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isLight
            ? 'linear-gradient(to right, rgba(12, 33, 40, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(12, 33, 40, 0.05) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(184, 224, 232, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(184, 224, 232, 0.055) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(54% 52% at 69% 49%, black 0%, rgba(0, 0, 0, 0.4) 52%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(54% 52% at 69% 49%, black 0%, rgba(0, 0, 0, 0.4) 52%, transparent 82%)',
        }}
      />

      {/* Sculptural focal orb silhouette matching monolith framing */}
      <div
        className="absolute top-[42%] left-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:left-[62%] sm:top-[48%] sm:h-[360px] sm:w-[360px] lg:left-[69%] lg:top-[49%] lg:h-[440px] lg:w-[440px]"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 34% 28%, #FCFBF8 0%, #E7E1D5 38%, #8BA0A6 76%, #14313A 100%)'
            : 'radial-gradient(circle at 34% 28%, #2B616E 0%, #173A45 40%, #0B1E24 78%, #09181D 100%)',
          boxShadow: isLight
            ? 'inset -18px -22px 48px rgba(20, 49, 58, 0.28), inset 10px 10px 30px rgba(252, 251, 248, 0.88), 0 0 0 1px rgba(133, 77, 7, 0.18), 0 32px 80px -28px rgba(20, 49, 58, 0.24)'
            : 'inset -18px -22px 46px rgba(235, 177, 70, 0.2), inset 10px 10px 30px rgba(132, 212, 224, 0.16), 0 0 0 1px rgba(235, 177, 70, 0.26), 0 0 104px -14px rgba(235, 177, 70, 0.2)',
          opacity: isLight ? 0.88 : 0.92,
        }}
      />

      {/* Subtle architectural orbital ring accent */}
      <div
        className="hidden lg:block absolute left-[69%] top-[49%] h-[560px] w-[560px] rounded-full"
        style={{
          transform: 'translate(-50%, -50%) rotate(-18deg) scaleY(0.42)',
          border: isLight
            ? '1px solid rgba(133, 77, 7, 0.22)'
            : '1px solid rgba(235, 177, 70, 0.24)',
        }}
      />

      {/* Seamless bottom blend into --bg-canvas so zero hard section seam exists */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, var(--bg-canvas) 100%)',
        }}
      />
    </div>
  );
}
