import { Route, Routes, useLocation } from 'react-router-dom';
import { useActiveSection } from '@/application';
import {
  CustomCursor,
  FilmGrain,
  Footer,
  NavigationBar,
  ScrollProgress,
} from '@/presentation/components/layout';
import { Button, ErrorBoundary } from '@/presentation/components/ui';
import { PageTransition, SmoothScrollProvider } from '@/presentation/motion';
import {
  CaseStudyPage,
  HomePage,
  NotFoundPage,
} from '@/presentation/pages';

const HOME_SECTION_IDS: readonly string[] = [
  'hero',
  'projects',
  'about',
  'skills',
  'contact',
] as const;

function AppErrorFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center text-[var(--text-primary)]">
      <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-[var(--accent-text)] uppercase">
        Application Recovery
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em]">
        Something unexpected occurred.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--text-secondary)]">
        Reload the view to restore the interactive portfolio experience.
      </p>
      <div className="mt-6">
        <Button
          variant="primary"
          size="md"
          onClick={() => window.location.reload()}
        >
          Reload Page
        </Button>
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(HOME_SECTION_IDS);

  return (
    <ErrorBoundary fallback={<AppErrorFallback />}>
      <SmoothScrollProvider>
        <div aria-hidden="true" className="atmosphere-backdrop" />
        <div className="relative z-10 min-h-screen bg-transparent text-[var(--text-primary)]">
          {/* Keyboard Skip Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-[family-name:var(--font-mono)] focus:text-xs focus:font-semibold focus:text-[var(--accent-ink)]"
          >
            Skip to main content
          </a>

          {/* Ambient Studio Layers & Navigation Chrome */}
          <FilmGrain />
          <ScrollProgress />
          <CustomCursor />
          <NavigationBar activeSection={isHome ? activeSection : undefined} />

          {/* Routed Editorial Views */}
          <main
            id="main-content"
            className="relative z-[var(--z-content)]"
          >
            <PageTransition routeKey={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:slug" element={<CaseStudyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </PageTransition>
          </main>

          <Footer />
        </div>
      </SmoothScrollProvider>
    </ErrorBoundary>
  );
}
