import { ArrowLeft, Compass } from 'lucide-react';
import { useEffect } from 'react';
import { usePortfolioData } from '@/application';
import { Button } from '@/presentation/components/ui';
import { KineticText, Magnetic, Reveal } from '@/presentation/motion';

export function NotFoundPage() {
  const { profile } = usePortfolioData();

  useEffect(() => {
    document.title = `404 — Page Not Found · ${profile.displayName}`;
  }, [profile.displayName]);

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[82svh] items-center justify-center overflow-x-clip bg-[var(--bg-canvas)] px-5 py-28 sm:px-8"
    >
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.2em] text-[var(--accent-text)] uppercase">
            ERROR 404 / ROUTE NOT FOUND
          </p>
        </Reveal>

        <div
          aria-hidden="true"
          className="pointer-events-none my-4 select-none font-[family-name:var(--font-display)] text-[clamp(5rem,18vw,11rem)] font-extrabold leading-none tracking-[-0.06em] text-[var(--text-primary)] opacity-[0.08]"
        >
          404
        </div>

        <div id="not-found-heading" className="-mt-12 sm:-mt-16">
          <KineticText
            as="h1"
            immediate
            delay={0.08}
            lines={['Off the Grid.']}
            className="font-[family-name:var(--font-display)] text-[length:var(--text-display)] font-extrabold tracking-[-0.04em] text-[var(--text-primary)]"
          />
        </div>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-lg text-[length:var(--text-lead)] leading-relaxed text-[var(--text-secondary)]">
            The page or case study you requested does not exist or has moved.
            Return to the main portfolio to explore shipped work.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic strength={0.2}>
              <Button variant="primary" size="lg" to="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Return Home</span>
              </Button>
            </Magnetic>

            <Magnetic strength={0.18}>
              <Button variant="secondary" size="lg" to="/#projects">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Selected Works</span>
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
