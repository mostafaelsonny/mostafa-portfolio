import type { IWebGLDetector, WebGLCapability, WebGLQualityTier } from '@/domain';

function probeWebGLSupport(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      }) ??
      canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });

    if (!context) {
      return false;
    }

    const loseContextExt = context.getExtension('WEBGL_lose_context');
    loseContextExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export class BrowserWebGLDetector implements IWebGLDetector {
  private cached: WebGLCapability | null = null;

  detect(): WebGLCapability {
    if (this.cached) {
      return this.cached;
    }

    if (typeof window === 'undefined') {
      return {
        supported: false,
        isCoarsePointer: false,
        maxDpr: 1,
        qualityTier: 'fallback',
      };
    }

    const supported = probeWebGLSupport();
    const isCoarsePointer =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: coarse)').matches
        : false;
    const cores =
      typeof navigator !== 'undefined' && typeof navigator.hardwareConcurrency === 'number'
        ? navigator.hardwareConcurrency
        : 4;

    let qualityTier: WebGLQualityTier = 'fallback';
    let maxDpr = 1;

    if (supported) {
      if (isCoarsePointer || cores <= 4) {
        qualityTier = 'medium';
        maxDpr = 1.25;
      } else {
        qualityTier = 'high';
        maxDpr = 1.75;
      }
    }

    this.cached = {
      supported,
      isCoarsePointer,
      maxDpr,
      qualityTier,
    };

    return this.cached;
  }
}
