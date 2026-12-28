import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  useActiveSection,
  useMotionPolicy,
  useNavigation,
  usePortfolioData,
  useProjectBySlug,
} from '@/application';
import { cn } from '@/lib/cn';
import { Badge, Button } from '@/presentation/components/ui';
import {
  ClipReveal,
  HoverVideoPreview,
  KineticText,
  Magnetic,
  Reveal,
  ScrubTextReveal,
  SpotlightCard,
} from '@/presentation/motion';
import { NotFoundPage } from './NotFoundPage';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TocItem {
  readonly id: string;
  readonly index: string;
  readonly label: string;
}

const CASE_TOC_ITEMS: readonly TocItem[] = [
  { id: 'case-overview', index: '01', label: 'Overview' },
  { id: 'case-problem', index: '02', label: 'Problem & Context' },
  { id: 'case-architecture', index: '03', label: 'Architecture & Solution' },
  { id: 'case-deliverables', index: '04', label: 'Deliverables' },
  { id: 'case-stack', index: '05', label: 'Tech Stack' },
] as const;

const CASE_TOC_IDS: readonly string[] = CASE_TOC_ITEMS.map((item) => item.id);

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { profile } = usePortfolioData();
  const { project, prevProject, nextProject } = useProjectBySlug(slug);
  const { prefersReducedMotion } = useMotionPolicy();
  const navigation = useNavigation();
  const activeTocId = useActiveSection(CASE_TOC_IDS);

  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    navigation.scrollToTop(true);
  }, [slug, navigation]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study · ${profile.displayName}`;
    }
  }, [project, profile.displayName]);

  useGSAP(
    () => {
      if (prefersReducedMotion || !pageRef.current) return;

      const heroMedia = pageRef.current.querySelector<HTMLElement>(
        '.js-case-hero-parallax',
      );
      if (!heroMedia) return;

      gsap.fromTo(
        heroMedia,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: heroMedia.parentElement ?? heroMedia,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    },
    {
      scope: pageRef,
      dependencies: [slug, prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <article
      ref={pageRef}
      aria-labelledby="case-study-title"
      className="relative bg-transparent pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Breadcrumb */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
            <Link
              to="/#projects"
              data-cursor="pointer"
              className="group inline-flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back to Selected Works</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                {project.indexLabel}
              </span>
              <span aria-hidden="true" className="text-[var(--text-tertiary)]">
                /
              </span>
              <span className="tracking-[0.1em] uppercase">
                {project.category}
              </span>
              <span aria-hidden="true" className="text-[var(--text-tertiary)]">
                ·
              </span>
              <span className="tabular-nums text-[var(--text-tertiary)]">
                {project.year}
              </span>
              {project.featured && (
                <Badge variant="accent" className="ml-1">
                  FLAGSHIP
                </Badge>
              )}
            </div>
          </div>
        </Reveal>

        {/* Hero Title & Action Bar */}
        <header className="mt-10 lg:mt-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                {project.subtitle}
              </p>

              <div id="case-study-title">
                <KineticText
                  as="h1"
                  immediate
                  delay={0.08}
                  lines={[project.title]}
                  className="font-[family-name:var(--font-display)] text-[length:var(--text-display)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--text-primary)]"
                />
              </div>

              <p className="max-w-2xl text-[length:var(--text-lead)] leading-[1.6] text-[var(--text-secondary)]">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Magnetic strength={0.2}>
                <Button
                  variant="primary"
                  size="lg"
                  href={project.liveUrl}
                  external
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>

              <Magnetic strength={0.18}>
                <Button
                  variant="secondary"
                  size="lg"
                  href={project.repoUrl}
                  external
                >
                  <span>Source Code</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>
            </div>
          </div>

          {/* Large Framed Hero Visual with Scroll-Scrubbed Aperture & Optional Hover Reel */}
          <div className="mt-10 lg:mt-12">
            <ClipReveal direction="aperture" scrub>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-[var(--shadow-elevated)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent"
                />
                <HoverVideoPreview
                  imageSrc={project.image}
                  imageAlt={project.imageAlt}
                  videoSrc={project.previewVideo}
                  priority
                  imgClassName="js-case-hero-parallax scale-[1.08] object-top"
                />
                {project.previewVideo && (
                  <div className="pointer-events-none absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-full border border-[rgba(235,177,70,0.34)] bg-[#09181D]/82 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium tracking-[0.14em] text-[#F3EFE6] uppercase backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    <span>HOVER REEL</span>
                  </div>
                )}
              </div>
            </ClipReveal>
          </div>

          {/* 4-Column Architectural Spec Strip */}
          <Reveal delay={0.16} className="mt-10">
            <dl className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              <div className="py-5 sm:pr-6 lg:px-6 lg:first:pl-0">
                <dt className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                  Role
                </dt>
                <dd className="mt-2 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                  {project.role}
                </dd>
              </div>

              <div className="py-5 sm:pl-6 lg:px-6">
                <dt className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                  Year
                </dt>
                <dd className="mt-2 font-[family-name:var(--font-mono)] text-sm font-medium text-[var(--text-primary)] tabular-nums">
                  {project.year}
                </dd>
              </div>

              <div className="py-5 sm:border-t sm:border-[var(--border-hairline)] sm:pr-6 lg:border-t-0 lg:px-6">
                <dt className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                  Category
                </dt>
                <dd className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  {project.category}
                </dd>
              </div>

              <div className="py-5 sm:border-t sm:border-[var(--border-hairline)] sm:pl-6 lg:border-t-0 lg:px-6 lg:last:pr-0">
                <dt className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                  Core Stack
                </dt>
                <dd className="mt-2 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[var(--text-primary)]">
                  {project.techStack.slice(0, 4).join(' · ')}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Verified Engineering Metrics Strip (if present) */}
          {project.metrics.length > 0 && (
            <Reveal delay={0.2} className="mt-8">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {project.metrics.map((metric) => (
                  <SpotlightCard
                    key={`${metric.label}-${metric.value}`}
                    className="rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5"
                  >
                    <p className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[var(--accent-text)] uppercase">
                      {metric.label}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          )}
        </header>

        {/* Sticky TOC Left Rail + Scannable Narrative Right */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          {/* Sticky TOC Rail */}
          <aside
            aria-label="Case study sections"
            className="hidden lg:sticky lg:top-28 lg:col-span-3 lg:block"
          >
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
              On This Page
            </p>
            <nav>
              <ul className="space-y-1 border-l border-[var(--border-hairline)]">
                {CASE_TOC_ITEMS.map((item) => {
                  const isActive = activeTocId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        data-cursor="pointer"
                        onClick={() =>
                          navigation.scrollToSection(item.id, { offset: -96 })
                        }
                        className={cn(
                          'flex w-full items-center gap-3 border-l-2 py-2.5 pl-4 text-left font-[family-name:var(--font-mono)] text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                          isActive
                            ? '-ml-[1px] border-[var(--accent)] font-medium text-[var(--text-primary)]'
                            : '-ml-[1px] border-transparent text-[var(--text-secondary)] hover:border-[var(--border-specular)] hover:text-[var(--text-primary)]',
                        )}
                      >
                        <span
                          className={cn(
                            'tabular-nums',
                            isActive
                              ? 'text-[var(--accent-text)]'
                              : 'text-[var(--text-tertiary)]',
                          )}
                        >
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Narrative Column */}
          <div className="space-y-16 lg:col-span-9 lg:space-y-20">
            {/* 01 Overview */}
            <section id="case-overview" className="scroll-mt-28 space-y-4">
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  01 / Overview
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  Executive Summary
                </h2>
              </Reveal>
              <ScrubTextReveal
                text={project.overview}
                as="p"
                start="top 86%"
                end="bottom 48%"
                className="mt-4 text-[length:var(--text-lead)] leading-[1.72] text-[var(--text-primary)]"
              />
            </section>

            {/* 02 Problem & Context */}
            <section
              id="case-problem"
              className="scroll-mt-28 border-t border-[var(--border-hairline)] pt-12 space-y-5"
            >
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  02 / Problem &amp; Context
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  The Engineering Challenge
                </h2>
                <p className="mt-4 text-[length:var(--text-body)] leading-[1.78] text-[var(--text-secondary)]">
                  {project.problem}
                </p>
              </Reveal>
            </section>

            {/* 03 Architecture & Solution */}
            <section
              id="case-architecture"
              className="scroll-mt-28 border-t border-[var(--border-hairline)] pt-12 space-y-8"
            >
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  03 / Architecture &amp; Solution
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  System Design &amp; Execution
                </h2>
                <div className="mt-4 space-y-4 text-[length:var(--text-body)] leading-[1.78] text-[var(--text-secondary)]">
                  <p>{project.solution}</p>
                  <p>{project.architecture}</p>
                </div>
              </Reveal>

              {project.architectureHighlights.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.architectureHighlights.map((highlight, index) => (
                    <Reveal key={highlight.title} delay={index * 0.05}>
                      <SpotlightCard className="relative h-full rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-65"
                        />
                        <div className="mb-3 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--accent-text)]">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="tabular-nums">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                          {highlight.title}
                        </h3>
                        <p className="mt-2 text-sm leading-[1.68] text-[var(--text-secondary)]">
                          {highlight.description}
                        </p>
                      </SpotlightCard>
                    </Reveal>
                  ))}
                </div>
              )}
            </section>

            {/* 04 Deliverables, Features, Challenges & Learnings */}
            <section
              id="case-deliverables"
              className="scroll-mt-28 border-t border-[var(--border-hairline)] pt-12 space-y-8"
            >
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  04 / Deliverables &amp; Craft
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  Key Features &amp; Outcomes
                </h2>
              </Reveal>

              {project.features.length > 0 && (
                <Reveal delay={0.05}>
                  <SpotlightCard className="rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                      Shipped Capabilities
                    </h3>
                    <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-glow)] text-[var(--accent-text)]">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              )}

              {project.deliverables.length > 0 && (
                <Reveal delay={0.08}>
                  <div className="space-y-3">
                    <h3 className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                      Deliverables
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)]"
                        >
                          <Sparkles
                            className="h-3 w-3 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {(project.challenges.length > 0 || project.learnings.length > 0) && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {project.challenges.length > 0 && (
                    <Reveal delay={0.1}>
                      <SpotlightCard className="h-full rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                          Technical Challenges
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {project.challenges.map((challenge) => (
                            <li
                              key={challenge}
                              className="border-l border-[var(--border-specular)] pl-3.5 text-sm leading-[1.68] text-[var(--text-secondary)]"
                            >
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </SpotlightCard>
                    </Reveal>
                  )}

                  {project.learnings.length > 0 && (
                    <Reveal delay={0.14}>
                      <SpotlightCard className="h-full rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                          Key Learnings
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {project.learnings.map((learning) => (
                            <li
                              key={learning}
                              className="border-l border-[var(--accent)] pl-3.5 text-sm leading-[1.68] text-[var(--text-secondary)]"
                            >
                              {learning}
                            </li>
                          ))}
                        </ul>
                      </SpotlightCard>
                    </Reveal>
                  )}
                </div>
              )}
            </section>

            {/* 05 Tech Stack */}
            <section
              id="case-stack"
              className="scroll-mt-28 border-t border-[var(--border-hairline)] pt-12 space-y-5"
            >
              <Reveal>
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  05 / Tech Stack
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  Technologies &amp; Tooling
                </h2>
                <ul
                  aria-label={`${project.title} full technology stack`}
                  className="mt-6 flex flex-wrap gap-2.5"
                >
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          </div>
        </div>

        {/* Full-Width Interactive Previous / Next Project Handoff Footer */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent project case studies"
            className="mt-24 border-t border-[var(--border-hairline)] pt-12 lg:mt-32"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {prevProject && (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  data-cursor="case"
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[var(--border-specular)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:p-8"
                >
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    <span>Previous Project</span>
                  </div>
                  <div className="mt-6">
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--accent-text)] tabular-nums">
                      {prevProject.indexLabel} / {prevProject.year}
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)] sm:text-3xl">
                      {prevProject.title}
                    </p>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      {prevProject.category}
                    </p>
                  </div>
                </Link>
              )}

              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  data-cursor="case"
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 text-right transition-colors duration-300 hover:border-[var(--border-specular)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:p-8"
                >
                  <div className="flex items-center justify-end gap-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                    <span>Next Project</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-6">
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--accent-text)] tabular-nums">
                      {nextProject.indexLabel} / {nextProject.year}
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)] sm:text-3xl">
                      {nextProject.title}
                    </p>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      {nextProject.category}
                    </p>
                  </div>
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </article>
  );
}
