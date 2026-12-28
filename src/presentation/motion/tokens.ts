export const EASE = {
  /** Silky editorial entrance (fast launch, refined deceleration) */
  expoOut: [0.16, 1, 0.3, 1] as const,
  /** Crisp tactile UI transition */
  quartOut: [0.22, 1, 0.36, 1] as const,
  /** Deliberate dramatic reveal (route curtains, masks) */
  editorial: [0.76, 0, 0.24, 1] as const,
} as const;

export const SPRING = {
  /** Nav pills, filter tabs, copy confirmation */
  snappy: {
    type: 'spring' as const,
    stiffness: 420,
    damping: 32,
    mass: 0.8,
  },
  /** Magnetic CTAs & custom reticle cursor */
  magnetic: {
    type: 'spring' as const,
    stiffness: 220,
    damping: 20,
    mass: 0.5,
  },
  /** Heavy cinematic settle for overlays & hero focal cards */
  cinematic: {
    type: 'spring' as const,
    stiffness: 140,
    damping: 24,
    mass: 1.1,
  },
} as const;

export const DURATION = {
  micro: 0.18,
  fast: 0.35,
  reveal: 0.72,
  heroLine: 0.82,
  page: 0.36,
} as const;

export const STAGGER = {
  tight: 0.05,
  hero: 0.06,
  section: 0.08,
} as const;

export const VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;
