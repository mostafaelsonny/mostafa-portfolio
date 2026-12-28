import * as THREE from 'three';

import type { ThemeMode, WebGLQualityTier } from '@/domain';

import {
  BACKDROP_FRAGMENT_SHADER,
  BACKDROP_VERTEX_SHADER,
  MONOLITH_FRAGMENT_SHADER,
  MONOLITH_VERTEX_SHADER,
  ORBIT_RING_FRAGMENT_SHADER,
  ORBIT_RING_VERTEX_SHADER,
} from './shaders';
import type { IWebGLSceneController, SceneConfig } from './types';

export interface HeroSceneControllerCallbacks {
  readonly onFirstFrame?: () => void;
  readonly onContextLost?: () => void;
  readonly onContextRestored?: () => void;
}

const MAX_DELTA_SECONDS = 0.05;
const POINTER_LERP_60FPS = 0.06;
const SCROLL_LERP_60FPS = 0.08;
const THEME_LERP_60FPS = 0.07;
const REDUCED_MOTION_TIME = 2.4;

function getDprCap(qualityTier: WebGLQualityTier, configMaxDpr: number): number {
  const tierCap = qualityTier === 'high' ? 1.75 : qualityTier === 'medium' ? 1.25 : 1.0;
  return Math.min(Math.max(configMaxDpr, 1), tierCap);
}

function getMonolithSubdivisions(qualityTier: WebGLQualityTier): number {
  if (qualityTier === 'high') return 64;
  if (qualityTier === 'medium') return 40;
  return 24;
}

function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(Math.max(value, 0), 1);
}

/** Frame-rate independent exponential smoothing matching `alpha` at 60fps. */
function frameLerpFactor(alpha60: number, dt: number): number {
  return 1 - Math.pow(1 - alpha60, dt * 60);
}

/**
 * Pure TypeScript Three.js controller implementing `IWebGLSceneController`.
 * Zero React imports — cleanly separates WebGL lifecycle & GPU memory management.
 */
export class HeroSceneController implements IWebGLSceneController {
  private readonly callbacks: HeroSceneControllerCallbacks;

  private canvas: HTMLCanvasElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private backdropGeometry: THREE.PlaneGeometry | null = null;
  private backdropMaterial: THREE.ShaderMaterial | null = null;

  private monolithGeometry: THREE.IcosahedronGeometry | null = null;
  private monolithMaterial: THREE.ShaderMaterial | null = null;
  private monolithMesh: THREE.Mesh | null = null;

  private orbitRingGeometry: THREE.TorusGeometry | null = null;
  private orbitRingMaterial: THREE.ShaderMaterial | null = null;
  private orbitRingMesh: THREE.Mesh | null = null;

  private maxDprCap = 1.75;
  private reducedMotion = false;
  private paused = false;
  private isContextLost = false;
  private disposed = false;
  private firstFrameReported = false;

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private elapsedTime = REDUCED_MOTION_TIME;

  // Target vs smoothed state (zero allocations inside rAF)
  private readonly targetPointer = new THREE.Vector2(0.62, 0.54);
  private readonly currentPointer = new THREE.Vector2(0.62, 0.54);
  private readonly focalScreenPos = new THREE.Vector2(0.67, 0.52);
  private readonly resolution = new THREE.Vector2(1, 1);

  private targetScroll = 0;
  private currentScroll = 0;
  private targetTheme = 0;
  private currentTheme = 0;

  private viewportWidth = 1;
  private viewportHeight = 1;
  private baseMonolithX = 1.25;
  private baseMonolithY = 0.06;
  private baseMonolithScale = 1.0;

  constructor(callbacks: HeroSceneControllerCallbacks = {}) {
    this.callbacks = callbacks;
  }

  public mount(canvas: HTMLCanvasElement, config: SceneConfig): void {
    if (this.disposed) {
      this.disposed = false;
    }

    if (this.renderer) {
      this.dispose();
      this.disposed = false;
    }

    this.canvas = canvas;
    this.maxDprCap = getDprCap(config.qualityTier, config.maxDpr);
    this.reducedMotion = config.reducedMotion;
    this.targetTheme = config.theme === 'light' ? 1 : 0;
    this.currentTheme = this.targetTheme;
    this.elapsedTime = REDUCED_MOTION_TIME;
    this.firstFrameReported = false;
    this.isContextLost = false;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: config.qualityTier === 'high',
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
      depth: true,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(config.theme === 'light' ? 0xf4f0e8 : 0x09181d, 1);
    this.renderer = renderer;

    const scene = new THREE.Scene();
    this.scene = scene;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.set(0, 0, 5.4);
    this.camera = camera;

    // Draw Call 1: Fullscreen Atmospheric Backdrop Quad
    const backdropGeometry = new THREE.PlaneGeometry(2, 2);
    const backdropMaterial = new THREE.ShaderMaterial({
      vertexShader: BACKDROP_VERTEX_SHADER,
      fragmentShader: BACKDROP_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: this.elapsedTime },
        uResolution: { value: this.resolution },
        uPointer: { value: this.currentPointer },
        uFocalPos: { value: this.focalScreenPos },
        uScroll: { value: this.currentScroll },
        uTheme: { value: this.currentTheme },
      },
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    });
    const backdropMesh = new THREE.Mesh(backdropGeometry, backdropMaterial);
    backdropMesh.frustumCulled = false;
    backdropMesh.renderOrder = -1;
    scene.add(backdropMesh);

    this.backdropGeometry = backdropGeometry;
    this.backdropMaterial = backdropMaterial;

    // Draw Call 2: Sculptural Focal Monolith
    const subdivisions = getMonolithSubdivisions(config.qualityTier);
    const monolithGeometry = new THREE.IcosahedronGeometry(1.42, subdivisions);
    const monolithMaterial = new THREE.ShaderMaterial({
      vertexShader: MONOLITH_VERTEX_SHADER,
      fragmentShader: MONOLITH_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: this.elapsedTime },
        uPointer: { value: this.currentPointer },
        uScroll: { value: this.currentScroll },
        uTheme: { value: this.currentTheme },
        uPointerStrength: { value: this.reducedMotion ? 0 : 1 },
      },
      transparent: true,
      depthWrite: true,
      toneMapped: false,
    });
    const monolithMesh = new THREE.Mesh(monolithGeometry, monolithMaterial);
    monolithMesh.renderOrder = 1;
    scene.add(monolithMesh);

    this.monolithGeometry = monolithGeometry;
    this.monolithMaterial = monolithMaterial;
    this.monolithMesh = monolithMesh;

    // Optional Draw Call 3 (High tier only): Ultra-minimal precision architectural orbital ring
    if (config.qualityTier === 'high') {
      const orbitRingGeometry = new THREE.TorusGeometry(2.04, 0.0045, 6, 144);
      const orbitRingMaterial = new THREE.ShaderMaterial({
        vertexShader: ORBIT_RING_VERTEX_SHADER,
        fragmentShader: ORBIT_RING_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: this.elapsedTime },
          uTheme: { value: this.currentTheme },
          uScroll: { value: this.currentScroll },
        },
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      });
      const orbitRingMesh = new THREE.Mesh(orbitRingGeometry, orbitRingMaterial);
      orbitRingMesh.rotation.set(1.12, -0.34, 0.22);
      orbitRingMesh.renderOrder = 2;
      scene.add(orbitRingMesh);

      this.orbitRingGeometry = orbitRingGeometry;
      this.orbitRingMaterial = orbitRingMaterial;
      this.orbitRingMesh = orbitRingMesh;
    }

    canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false);

    const rect = canvas.getBoundingClientRect();
    const initialWidth = Math.max(Math.round(rect.width), canvas.clientWidth, 1);
    const initialHeight = Math.max(Math.round(rect.height), canvas.clientHeight, 1);
    this.resize(initialWidth, initialHeight, window.devicePixelRatio || 1);

    this.syncTransforms();
    this.renderSingleFrame();

    if (!this.reducedMotion && !this.paused) {
      this.startLoop();
    }
  }

  public resize(width: number, height: number, dpr: number): void {
    if (this.disposed || !this.renderer || !this.camera) return;

    const safeWidth = Math.max(Math.round(width), 1);
    const safeHeight = Math.max(Math.round(height), 1);
    const cappedDpr = Math.min(Math.max(dpr, 1), this.maxDprCap);

    this.viewportWidth = safeWidth;
    this.viewportHeight = safeHeight;

    this.renderer.setPixelRatio(cappedDpr);
    this.renderer.setSize(safeWidth, safeHeight, false);

    this.camera.aspect = safeWidth / safeHeight;
    this.camera.updateProjectionMatrix();

    this.resolution.set(safeWidth * cappedDpr, safeHeight * cappedDpr);

    // Responsive sculptural framing: right-anchored on desktop so left editorial typography breathes,
    // softly centered & scaled on tablet/mobile viewports.
    const isDesktop = safeWidth >= 1024;
    const isTablet = safeWidth >= 640 && safeWidth < 1024;

    if (isDesktop) {
      this.baseMonolithX = Math.min(1.42, (safeWidth / safeHeight) * 0.76);
      this.baseMonolithY = 0.04;
      this.baseMonolithScale = 1.04;
      this.focalScreenPos.set(0.69, 0.51);
    } else if (isTablet) {
      this.baseMonolithX = 0.65;
      this.baseMonolithY = 0.08;
      this.baseMonolithScale = 0.88;
      this.focalScreenPos.set(0.61, 0.52);
    } else {
      this.baseMonolithX = 0.0;
      this.baseMonolithY = 0.32;
      this.baseMonolithScale = 0.72;
      this.focalScreenPos.set(0.5, 0.58);
    }

    this.syncTransforms();

    if (this.reducedMotion && !this.paused && !this.isContextLost) {
      this.renderSingleFrame();
    }
  }

  public setPointer(nx: number, ny: number): void {
    if (this.disposed) return;
    this.targetPointer.set(clamp01(nx), clamp01(ny));
  }

  public setScroll(progress: number): void {
    if (this.disposed) return;
    this.targetScroll = clamp01(progress);

    if (this.reducedMotion && !this.paused && !this.isContextLost) {
      this.currentScroll = this.targetScroll;
      this.syncUniforms();
      this.syncTransforms();
      this.renderSingleFrame();
    }
  }

  public setTheme(mode: ThemeMode): void {
    if (this.disposed) return;
    this.targetTheme = mode === 'light' ? 1 : 0;

    if (this.renderer) {
      this.renderer.setClearColor(mode === 'light' ? 0xf4f0e8 : 0x09181d, 1);
    }

    if (this.reducedMotion || this.paused) {
      this.currentTheme = this.targetTheme;
      this.syncUniforms();
      if (!this.paused && !this.isContextLost) {
        this.renderSingleFrame();
      }
    }
  }

  public setReducedMotion(reduced: boolean): void {
    if (this.disposed) return;
    this.reducedMotion = reduced;

    if (this.monolithMaterial) {
      this.monolithMaterial.uniforms.uPointerStrength.value = reduced ? 0 : 1;
    }

    if (reduced) {
      this.stopLoop();
      this.currentTheme = this.targetTheme;
      this.currentScroll = this.targetScroll;
      this.currentPointer.copy(this.focalScreenPos);
      this.syncUniforms();
      this.syncTransforms();
      if (!this.paused && !this.isContextLost) {
        this.renderSingleFrame();
      }
    } else if (!this.paused && !this.isContextLost) {
      this.startLoop();
    }
  }

  public setPaused(paused: boolean): void {
    if (this.disposed || this.paused === paused) return;
    this.paused = paused;

    if (paused) {
      this.stopLoop();
    } else if (!this.isContextLost) {
      if (this.reducedMotion) {
        this.renderSingleFrame();
      } else {
        this.startLoop();
      }
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stopLoop();

    if (this.canvas) {
      this.canvas.removeEventListener('webglcontextlost', this.handleContextLost, false);
      this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored, false);
    }

    this.backdropGeometry?.dispose();
    this.backdropMaterial?.dispose();
    this.monolithGeometry?.dispose();
    this.monolithMaterial?.dispose();
    this.orbitRingGeometry?.dispose();
    this.orbitRingMaterial?.dispose();

    this.scene?.clear();
    // Dispose GPU resources without calling forceContextLoss so React 19 StrictMode
    // double-mounts on the same <canvas> element seamlessly reinitialize WebGL.
    this.renderer?.dispose();

    this.backdropGeometry = null;
    this.backdropMaterial = null;
    this.monolithGeometry = null;
    this.monolithMaterial = null;
    this.monolithMesh = null;
    this.orbitRingGeometry = null;
    this.orbitRingMaterial = null;
    this.orbitRingMesh = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.canvas = null;
  }

  private startLoop(): void {
    if (this.rafId !== null || this.disposed || this.paused || this.reducedMotion || this.isContextLost) {
      return;
    }
    this.lastTimestamp = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private readonly tick = (timestamp: number): void => {
    if (this.disposed || this.paused || this.reducedMotion || this.isContextLost) {
      this.rafId = null;
      return;
    }

    const rawDelta = (timestamp - this.lastTimestamp) * 0.001;
    this.lastTimestamp = timestamp;
    const delta = Math.min(Math.max(rawDelta, 0), MAX_DELTA_SECONDS);

    this.elapsedTime += delta;

    // Frame-rate independent smooth lerping
    const pointerAlpha = frameLerpFactor(POINTER_LERP_60FPS, delta);
    const scrollAlpha = frameLerpFactor(SCROLL_LERP_60FPS, delta);
    const themeAlpha = frameLerpFactor(THEME_LERP_60FPS, delta);

    this.currentPointer.lerp(this.targetPointer, pointerAlpha);
    this.currentScroll += (this.targetScroll - this.currentScroll) * scrollAlpha;
    this.currentTheme += (this.targetTheme - this.currentTheme) * themeAlpha;

    this.syncUniforms();
    this.syncTransforms();
    this.renderSingleFrame();

    this.rafId = window.requestAnimationFrame(this.tick);
  };

  private syncUniforms(): void {
    if (this.backdropMaterial) {
      this.backdropMaterial.uniforms.uTime.value = this.elapsedTime;
      this.backdropMaterial.uniforms.uScroll.value = this.currentScroll;
      this.backdropMaterial.uniforms.uTheme.value = this.currentTheme;
    }

    if (this.monolithMaterial) {
      this.monolithMaterial.uniforms.uTime.value = this.elapsedTime;
      this.monolithMaterial.uniforms.uScroll.value = this.currentScroll;
      this.monolithMaterial.uniforms.uTheme.value = this.currentTheme;
    }

    if (this.orbitRingMaterial) {
      this.orbitRingMaterial.uniforms.uTime.value = this.elapsedTime;
      this.orbitRingMaterial.uniforms.uScroll.value = this.currentScroll;
      this.orbitRingMaterial.uniforms.uTheme.value = this.currentTheme;
    }
  }

  private syncTransforms(): void {
    const px = this.reducedMotion ? 0 : this.currentPointer.x - 0.5;
    const py = this.reducedMotion ? 0 : this.currentPointer.y - 0.5;
    const scroll = this.currentScroll;

    const floatY = this.reducedMotion ? 0 : Math.sin(this.elapsedTime * 0.62) * 0.06;
    const posX = this.baseMonolithX + px * 0.16;
    const posY = this.baseMonolithY + floatY + py * 0.12 + scroll * 0.42;
    const posZ = -scroll * 0.55;
    const scale = this.baseMonolithScale * (1.0 - scroll * 0.1);

    if (this.monolithMesh) {
      this.monolithMesh.position.set(posX, posY, posZ);
      this.monolithMesh.scale.setScalar(scale);
      this.monolithMesh.rotation.set(
        0.16 + py * 0.28 + scroll * 0.45,
        this.elapsedTime * 0.14 + px * 0.38 + scroll * 0.55,
        -0.08 + px * 0.08,
      );
    }

    if (this.orbitRingMesh) {
      this.orbitRingMesh.position.set(posX, posY, posZ);
      this.orbitRingMesh.scale.setScalar(scale);
      this.orbitRingMesh.rotation.set(
        1.14 + py * 0.22 + scroll * 0.3,
        -0.32 + px * 0.28 - this.elapsedTime * 0.06,
        0.24 + this.elapsedTime * 0.08,
      );
    }
  }

  private renderSingleFrame(): void {
    if (!this.renderer || !this.scene || !this.camera || this.isContextLost) return;
    if (this.viewportWidth <= 0 || this.viewportHeight <= 0) return;

    this.renderer.render(this.scene, this.camera);

    if (!this.firstFrameReported) {
      this.firstFrameReported = true;
      this.callbacks.onFirstFrame?.();
    }
  }

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.isContextLost = true;
    this.stopLoop();
    this.callbacks.onContextLost?.();
  };

  private readonly handleContextRestored = (): void => {
    if (this.disposed) return;
    this.isContextLost = false;
    this.resize(this.viewportWidth, this.viewportHeight, window.devicePixelRatio || 1);
    this.syncUniforms();
    this.syncTransforms();
    this.renderSingleFrame();
    this.callbacks.onContextRestored?.();

    if (!this.paused && !this.reducedMotion) {
      this.startLoop();
    }
  };
}
