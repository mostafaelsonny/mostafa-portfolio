import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useMotionPolicy, usePortfolioData } from '@/application';
import { cn } from '@/lib/cn';
import { SectionHeader } from '@/presentation/components/ui';
import { Reveal } from '@/presentation/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CapabilitiesSection() {
  const { skillGroups, marqueeItems } = usePortfolioData();
  const { prefersReducedMotion } = useMotionPolicy();
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeContainerRef = useRef<HTMLDivElement>(null);

  const midpoint = Math.ceil(marqueeItems.length / 2);
  const firstRow = marqueeItems.slice(0, midpoint);
  const secondRow = marqueeItems.slice(midpoint);

  useGSAP(
    () => {
      if (prefersReducedMotion || !marqueeContainerRef.current) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const trigger = marqueeContainerRef.current;
        if (!trigger) return;

        gsap.fromTo(
          '.js-marquee-row-top',
          { xPercent: -3 },
          {
            xPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );

        gsap.fromTo(
          '.js-marquee-row-bottom',
          { xPercent: 3 },
          {
            xPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 border-t border-[var(--border-hairline)] py-24 lg:py-36"
    >

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="TECHNICAL CAPABILITIES"
            title={<span id="skills-heading">Architecture &amp; Stack.</span>}
            description="Production-tested technologies across modular React frontends, real-time APIs, cloud databases, and modern engineering workflows."
          />
        </Reveal>

        {/* Swiss Horizontal Editorial Capability Index */}
        <div
          role="list"
          aria-label="Technical capability domains"
          className="mt-12 border-b border-[var(--border-hairline)] lg:mt-16"
        >
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.05}>
              <div
                role="listitem"
                className="group relative grid grid-cols-1 items-start gap-5 border-t border-[var(--border-hairline)] px-3 py-7 transition-colors duration-300 hover:bg-[var(--bg-elevated)] sm:px-5 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-9"
              >
                {/* Left Accent Hover Indicator */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-top scale-y-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-y-100"
                />

                {/* Domain Index */}
                <div className="lg:col-span-1">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] text-[var(--accent-text)] tabular-nums">
                    {group.index}
                  </span>
                </div>

                {/* Domain Title & Subtitle */}
                <div className="space-y-1.5 lg:col-span-4">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-2xl">
                    {group.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {group.subtitle}
                  </p>
                </div>

                {/* Core Stack Tags */}
                <ul
                  aria-label={`${group.title} technologies`}
                  className="flex flex-wrap gap-2 lg:col-span-7"
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--border-specular)] group-hover:bg-[var(--bg-canvas)]/80"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Restrained Dual-Row GPU Marquee */}
        {marqueeItems.length > 0 && (
          <Reveal delay={0.12} className="mt-14 lg:mt-18">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                Core Ecosystem
              </span>
              <span className="hidden font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] sm:inline">
                {prefersReducedMotion ? 'Static index' : 'Hover to pause'}
              </span>
            </div>

            {prefersReducedMotion ? (
              <div className="flex flex-wrap gap-2 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-5">
                {marqueeItems.map((item) => (
                  <span
                    key={`${item.category}-${item.label}`}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]"
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            ) : (
              <div
                ref={marqueeContainerRef}
                aria-label="Core technology ecosystem"
                className="marquee-group space-y-3 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/50 py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
              >
                {/* Row 1 */}
                <div className="js-marquee-row-top">
                  <div className="animate-marquee-left flex w-max items-center gap-3 will-change-transform">
                    {[...firstRow, ...firstRow].map((item, idx) => (
                      <span
                        key={`r1-${item.label}-${idx}`}
                        aria-hidden={idx >= firstRow.length}
                        className={cn(
                          'inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.04em] text-[var(--text-secondary)]',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-75"
                        />
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Row 2 */}
                {secondRow.length > 0 && (
                  <div className="js-marquee-row-bottom">
                    <div className="animate-marquee-right flex w-max items-center gap-3 will-change-transform">
                      {[...secondRow, ...secondRow].map((item, idx) => (
                        <span
                          key={`r2-${item.label}-${idx}`}
                          aria-hidden={idx >= secondRow.length}
                          className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.04em] text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-[var(--text-tertiary)]"
                          />
                          <span>{item.label}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        )}
      </div>
    </section>
  );
}
