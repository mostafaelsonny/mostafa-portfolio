export type MotionTier = 'full' | 'reduced' | 'static';

export type WebGLQualityTier = 'high' | 'medium' | 'fallback';

export interface WebGLCapability {
  readonly supported: boolean;
  readonly isCoarsePointer: boolean;
  readonly maxDpr: number;
  readonly qualityTier: WebGLQualityTier;
}
