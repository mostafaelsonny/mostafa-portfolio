import type { ThemeMode, WebGLQualityTier } from '@/domain';

export interface SceneConfig {
  readonly theme: ThemeMode;
  readonly reducedMotion: boolean;
  readonly qualityTier: WebGLQualityTier;
  readonly maxDpr: number;
}

export interface IWebGLSceneController {
  mount(canvas: HTMLCanvasElement, config: SceneConfig): void;
  resize(width: number, height: number, dpr: number): void;
  /** Normalized viewport pointer coordinates in [0, 1] */
  setPointer(nx: number, ny: number): void;
  /** Normalized hero scroll progress in [0, 1] */
  setScroll(progress: number): void;
  setTheme(mode: ThemeMode): void;
  setReducedMotion(reduced: boolean): void;
  setPaused(paused: boolean): void;
  dispose(): void;
}

export interface HeroStageProps {
  readonly className?: string;
}
