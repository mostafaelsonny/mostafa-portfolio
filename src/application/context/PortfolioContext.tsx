import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactElement, ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { DEFAULT_THEME_MODE } from '@/domain';
import type {
  IPortfolioContainer,
  IThemeStorage,
  MotionTier,
  ThemeMode,
} from '@/domain';
import { defaultContainer } from '@/infrastructure/container';

export interface ThemeOrigin {
  readonly x: number;
  readonly y: number;
}

export interface ThemeControllerState {
  readonly theme: ThemeMode;
  readonly isDark: boolean;
  readonly setTheme: (mode: ThemeMode) => void;
  readonly toggleTheme: (origin?: ThemeOrigin) => void;
}

export interface MotionPolicyState {
  readonly prefersReducedMotion: boolean;
  readonly tier: MotionTier;
}

const THEME_META_COLORS: Record<ThemeMode, string> = {
  dark: '#09181D',
  light: '#F4F0E8',
};

function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === 'undefined') {
    return;
  }

  const root = document.documentElement;
  root.dataset.theme = mode;
  root.classList.toggle('dark', mode === 'dark');
  root.style.colorScheme = mode;

  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.content = THEME_META_COLORS[mode];
  }
}

function resolveInitialTheme(storage: IThemeStorage): ThemeMode {
  return storage.read() ?? DEFAULT_THEME_MODE;
}

const PortfolioContainerContext = createContext<IPortfolioContainer | null>(null);
const ThemeControllerContext = createContext<ThemeControllerState | null>(null);
const MotionPolicyContext = createContext<MotionPolicyState | null>(null);

export interface PortfolioProviderProps {
  readonly container?: IPortfolioContainer;
  readonly children: ReactNode;
}

export function PortfolioProvider({
  container = defaultContainer,
  children,
}: PortfolioProviderProps): ReactElement {
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    resolveInitialTheme(container.themeStorage),
  );

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    container.motionPolicy.prefersReducedMotion(),
  );

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    setPrefersReducedMotion(container.motionPolicy.prefersReducedMotion());
    return container.motionPolicy.subscribe((reduced) => {
      setPrefersReducedMotion(reduced);
    });
  }, [container.motionPolicy]);

  const commitTheme = useCallback(
    (nextMode: ThemeMode): void => {
      container.themeStorage.write(nextMode);
      applyThemeToDocument(nextMode);
      setThemeState(nextMode);
    },
    [container.themeStorage],
  );

  const setTheme = useCallback(
    (mode: ThemeMode): void => {
      if (mode === theme) {
        return;
      }
      commitTheme(mode);
    },
    [commitTheme, theme],
  );

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin): void => {
      const nextMode: ThemeMode = theme === 'dark' ? 'light' : 'dark';

      if (
        typeof document === 'undefined' ||
        typeof window === 'undefined' ||
        prefersReducedMotion ||
        !origin
      ) {
        commitTheme(nextMode);
        return;
      }

      if (typeof document.startViewTransition !== 'function') {
        commitTheme(nextMode);
        return;
      }

      const maxRadius = Math.hypot(
        Math.max(origin.x, window.innerWidth - origin.x),
        Math.max(origin.y, window.innerHeight - origin.y),
      );

      try {
        const transition = document.startViewTransition(() => {
          flushSync(() => {
            commitTheme(nextMode);
          });
        });

        void transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${origin.x}px ${origin.y}px)`,
                  `circle(${maxRadius}px at ${origin.x}px ${origin.y}px)`,
                ],
              },
              {
                duration: 520,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                pseudoElement: '::view-transition-new(root)',
              },
            );
          })
          .catch(() => {
            // View transition skipped or aborted; theme state is already committed
          });
      } catch {
        commitTheme(nextMode);
      }
    },
    [commitTheme, prefersReducedMotion, theme],
  );

  const themeValue = useMemo<ThemeControllerState>(
    () => ({
      theme,
      isDark: theme === 'dark',
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  const motionValue = useMemo<MotionPolicyState>(
    () => ({
      prefersReducedMotion,
      tier: prefersReducedMotion ? 'reduced' : 'full',
    }),
    [prefersReducedMotion],
  );

  return (
    <PortfolioContainerContext.Provider value={container}>
      <MotionPolicyContext.Provider value={motionValue}>
        <ThemeControllerContext.Provider value={themeValue}>
          {children}
        </ThemeControllerContext.Provider>
      </MotionPolicyContext.Provider>
    </PortfolioContainerContext.Provider>
  );
}

export function usePortfolioContainer(): IPortfolioContainer {
  const container = useContext(PortfolioContainerContext);
  if (!container) {
    throw new Error(
      'usePortfolioContainer must be used within a <PortfolioProvider>.',
    );
  }
  return container;
}

export function useThemeContext(): ThemeControllerState {
  const context = useContext(ThemeControllerContext);
  if (!context) {
    throw new Error(
      'useThemeController must be used within a <PortfolioProvider>.',
    );
  }
  return context;
}

export function useMotionPolicyContext(): MotionPolicyState {
  const context = useContext(MotionPolicyContext);
  if (!context) {
    throw new Error(
      'useMotionPolicy must be used within a <PortfolioProvider>.',
    );
  }
  return context;
}
