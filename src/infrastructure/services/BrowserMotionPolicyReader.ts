import type { IMotionPolicyReader } from '@/domain';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export class BrowserMotionPolicyReader implements IMotionPolicyReader {
  prefersReducedMotion(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }

    try {
      return window.matchMedia(REDUCED_MOTION_QUERY).matches;
    } catch {
      return false;
    }
  }

  subscribe(listener: (reduced: boolean) => void): () => void {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return () => undefined;
    }

    try {
      const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
      const handleChange = (event: MediaQueryListEvent): void => {
        listener(event.matches);
      };

      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleChange);
        return () => {
          mediaQuery.removeEventListener('change', handleChange);
        };
      }

      mediaQuery.addListener(handleChange);
      return () => {
        mediaQuery.removeListener(handleChange);
      };
    } catch {
      return () => undefined;
    }
  }
}
