import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef } from 'react';
import { useMotionPolicy, useNavigation, usePortfolioData } from '@/application';
import { HeroStage } from '@/presentation/components/canvas/HeroStage';
import { Badge, Button, SocialIcon } from '@/presentation/components/ui';
import { KineticText, Magnetic } from '@/presentation/motion';
import { DURATION, EASE } from '@/presentation/motion/tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const { profile } = usePortfolioData();
  const { prefersReducedMotion } = useMotionPolicy();
  const navigation = useNavigation();
  const sectionRef = useRef<HTMLElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  const primarySocials = profile.socials.filter(
    (social) => social.platform === 'github' || social.platform === 'linkedin',
  );

  const handleExploreWork = () => {
    navigation.scrollToSection('projects', { offset: -88 });
  };

  useGSAP(
    () => {
      if (
        prefersReducedMotion ||
        !sectionRef.current ||
        !foregroundRef.current
      ) {
        return;
      }

      gsap.fromTo(
        foregroundRef.current,
        { scale: 1, yPercent: 0, opacity: 1 },
        {
          scale: 0.965,
          yPercent: 8,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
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
      id="hero"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[var(--bg-canvas)] pt-28 pb-8 sm:pt-32 sm:pb-10 lg:pt-36 lg:pb-12"
    >
      {/* Full-bleed WebGL Obsidian Kinetic Monolith Backdrop */}
      <HeroStage className="pointer-events-none absolute inset-0 z-0" />

      {/* Editorial contrast scrim protecting left typography without obscuring the right monolith */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 22% 48%, var(--bg-canvas) 0%, transparent 72%), linear-gradient(to bottom, transparent 62%, var(--bg-canvas) 100%)',
          opacity: 0.82,
        }}
      />

      <div
        ref={foregroundRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Top Studio Telemetry Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.fast, delay: 0.06, ease: EASE.expoOut }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5"
        >
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
              00 / {profile.displayName}
            </span>
            <Badge
              variant="status"
              pulse={profile.contact.isAvailable}
              className="max-w-full whitespace-normal text-[10px] leading-snug sm:whitespace-nowrap sm:text-[11px]"
            >
              {profile.contact.availabilityLabel}
            </Badge>
          </div>

          <div className="hidden items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.12em] text-[var(--text-primary)] uppercase backdrop-blur-md sm:flex">
            <span>{profile.contact.location}</span>
            {profile.contact.coordinates && (
              <>
                <span aria-hidden="true" className="text-[var(--text-tertiary)]">
                  /
                </span>
                <span className="tabular-nums tracking-normal text-[var(--text-secondary)]">
                  {profile.contact.coordinates}
                </span>
              </>
            )}
          </div>
        </motion.div>

        {/* Center Monumental Display Stage */}
        <div className="my-auto py-10 sm:py-14 lg:py-16">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.fast, delay: 0.12, ease: EASE.expoOut }}
            className="mb-4 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.16em] text-[var(--text-secondary)] uppercase sm:mb-5"
          >
            {profile.role}
          </motion.p>

          <KineticText
            as="h1"
            immediate
            delay={0.14}
            stagger={0.07}
            lines={profile.heroHeadline}
            className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,6.5vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)] uppercase"
            lineClassName="pr-1 last:text-[var(--text-primary)]"
          />

          {/* Asymmetric 12-Column Positioning & CTA Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.reveal, delay: 0.28, ease: EASE.expoOut }}
            className="mt-8 grid grid-cols-1 items-end gap-8 sm:mt-10 lg:mt-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <p className="max-w-xl text-[length:var(--text-lead)] leading-[1.6] text-[var(--text-secondary)]">
                {profile.heroSummary}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic strength={0.22}>
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleExploreWork}
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Magnetic>

                <Magnetic strength={0.2}>
                  <Button
                    variant="secondary"
                    size="lg"
                    href={profile.cvUrl}
                    download
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </Button>
                </Magnetic>
              </div>

              {primarySocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {primarySocials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.1em] text-[var(--text-primary)] uppercase backdrop-blur-md transition-colors hover:border-[var(--border-specular)] hover:bg-[var(--bg-elevated)]/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      <SocialIcon
                        platform={social.platform}
                        size={15}
                        className="text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-text)]"
                      />
                      <span>{social.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Hairline Telemetry Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.reveal, delay: 0.4, ease: EASE.expoOut }}
          className="flex flex-col justify-between gap-6 border-t border-[var(--border-hairline)] pt-6 lg:flex-row lg:items-end"
        >
          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {profile.proofPoints.map((point) => (
              <div key={point.label} className="space-y-1">
                <p className="font-[family-name:var(--font-mono)] text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] tabular-nums sm:text-xl">
                  {point.value}
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                  {point.label}
                </p>
                {point.detail && (
                  <p className="hidden text-xs text-[var(--text-tertiary)] sm:block">
                    {point.detail}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex shrink-0 items-end justify-end">
            <button
              type="button"
              onClick={handleExploreWork}
              data-cursor="pointer"
              aria-label="Scroll to selected works"
              className="group inline-flex items-center gap-3 font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span>Scroll</span>
              <span className="relative flex h-9 w-5 items-start justify-center rounded-full border border-[var(--border-specular)] p-1">
                <motion.span
                  aria-hidden="true"
                  className="h-2 w-1 rounded-full bg-[var(--accent)]"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, 12, 0], opacity: [1, 0.35, 1] }
                  }
                  transition={{
                    duration: 1.9,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: 'easeInOut',
                  }}
                />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
