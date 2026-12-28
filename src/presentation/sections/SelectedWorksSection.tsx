import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMotionPolicy, usePortfolioData } from '@/application';
import type { Project, ProjectCategoryFilter } from '@/domain';
import { cn } from '@/lib/cn';
import { Badge, Button, SectionHeader } from '@/presentation/components/ui';
import {
  ClipReveal,
  HoverVideoPreview,
  Magnetic,
  Reveal,
  SpotlightCard,
} from '@/presentation/motion';
import { DURATION, EASE, SPRING } from '@/presentation/motion/tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function isNarrowEditorialCard(index: number): boolean {
  const row = Math.floor(index / 2);
  const isFirstInRow = index % 2 === 0;
  const isEvenRow = row % 2 === 0;

  return isEvenRow ? !isFirstInRow : isFirstInRow;
}

function getEditorialSpanClass(index: number): string {
  return isNarrowEditorialCard(index) ? 'lg:col-span-5' : 'lg:col-span-7';
}

interface FlagshipProjectCardProps {
  readonly project: Project;
}

function FlagshipProjectCard({ project }: FlagshipProjectCardProps) {
  return (
    <SpotlightCard
      as="article"
      className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-colors duration-300 hover:border-[var(--border-specular)] sm:p-7 lg:p-8"
    >
      {/* Subtle top-edge specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent"
      />

      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
        {/* Framed Media Stage */}
        <div className="lg:col-span-7">
          <ClipReveal direction="aperture" scrub>
            <Link
              to={`/projects/${project.slug}`}
              aria-label={`Read ${project.title} case study`}
              data-cursor="case"
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <HoverVideoPreview
                imageSrc={project.image}
                imageAlt={project.imageAlt}
                videoSrc={project.previewVideo}
                loading="eager"
                imgClassName="js-work-parallax scale-[1.08] object-top transition-transform duration-700 ease-out group-hover:scale-[1.12]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09181D]/55 via-transparent to-[#09181D]/15 opacity-75 transition-opacity duration-300 group-hover:opacity-55"
              />

              <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
                <span className="rounded-full border border-[rgba(184,224,232,0.18)] bg-[#09181D]/82 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-[#F3EFE6] uppercase backdrop-blur-md">
                  {project.indexLabel} / FLAGSHIP
                </span>
              </div>
            </Link>
          </ClipReveal>
        </div>

        {/* Architectural Narrative Column */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">FLAGSHIP · {project.year}</Badge>
              <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                {project.category}
              </span>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
                <Link
                  to={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1.5 font-[family-name:var(--font-sans)] text-sm font-medium text-[var(--accent-text)]">
                {project.tagline}
              </p>
            </div>

            <p className="text-sm leading-[1.65] text-[var(--text-secondary)] sm:text-[15px]">
              {project.summary}
            </p>
          </div>

          {/* Verified Engineering Metrics */}
          {project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {project.metrics.slice(0, 4).map((metric) => (
                <div
                  key={`${metric.label}-${metric.value}`}
                  className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 px-3 py-2"
                >
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-normal text-[var(--text-primary)] tabular-nums sm:text-[13px]">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Core Stack Pills */}
          <ul
            aria-label={`${project.title} technologies`}
            className="flex flex-wrap gap-1.5"
          >
            {project.techStack.slice(0, 6).map((tech) => (
              <li
                key={tech}
                className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Actions — single clean horizontal row on desktop */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
            <Magnetic strength={0.18}>
              <Button
                variant="primary"
                size="sm"
                to={`/projects/${project.slug}`}
                className="h-10 px-4"
              >
                <span>Read Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Magnetic>

            <Button
              variant="secondary"
              size="sm"
              href={project.liveUrl}
              external
              className="h-10 px-3.5"
            >
              <span>Live App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              href={project.repoUrl}
              external
              className="h-10 px-3"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

interface EditorialProjectCardProps {
  readonly project: Project;
  readonly fullWidth?: boolean;
}

function EditorialProjectCard({
  project,
  fullWidth = false,
}: EditorialProjectCardProps) {
  const metadataRow = (
    <>
      <div className="flex items-center gap-2.5">
        <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--accent-text)] tabular-nums">
          {project.indexLabel}
        </span>
        <span aria-hidden="true" className="text-[var(--text-tertiary)]">
          /
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
          {project.category}
        </span>
      </div>

      <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-tertiary)] tabular-nums">
        {project.year}
      </span>
    </>
  );

  const mediaFrame = (
    <ClipReveal
      direction="up"
      className={fullWidth ? 'mb-5 lg:mb-0' : 'mb-5'}
    >
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`Read ${project.title} case study`}
        data-cursor="case"
        className="relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        <HoverVideoPreview
          imageSrc={project.image}
          imageAlt={project.imageAlt}
          videoSrc={project.previewVideo}
          loading="lazy"
          imgClassName="js-work-parallax scale-[1.06] object-top transition-transform duration-700 ease-out group-hover:scale-[1.11]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09181D]/45 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-35"
        />
        {project.previewVideo && (
          <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full border border-[rgba(235,177,70,0.34)] bg-[#09181D]/82 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium tracking-[0.14em] text-[#F3EFE6] uppercase backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            />
            <span>REEL</span>
          </div>
        )}
      </Link>
    </ClipReveal>
  );

  const titleAndSummary = (
    <>
      <h3
        className={cn(
          'font-[family-name:var(--font-display)] font-bold tracking-[-0.02em] text-[var(--text-primary)]',
          fullWidth
            ? 'text-[length:var(--text-h3)] lg:text-[length:var(--text-h2)] lg:leading-[1.1]'
            : 'text-[length:var(--text-h3)]',
        )}
      >
        <Link
          to={`/projects/${project.slug}`}
          className="transition-colors hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-[1.68] text-[var(--text-secondary)]">
        {project.summary}
      </p>
    </>
  );

  const footerBlock = (
    <div className="mt-6 space-y-4">
      {/* Stack Pills */}
      <ul
        aria-label={`${project.title} stack`}
        className="flex flex-wrap gap-1.5"
      >
        {project.techStack.slice(0, fullWidth ? 6 : 4).map((tech) => (
          <li
            key={tech}
            className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)]"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
        <Link
          to={`/projects/${project.slug}`}
          data-cursor="pointer"
          className="group/link inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span>Case Study</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        <div className="flex items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span>Live</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span>Code</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <SpotlightCard
      as="article"
      className={cn(
        'group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-colors duration-300 hover:border-[var(--border-specular)] sm:p-6',
        fullWidth && 'lg:p-7',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {fullWidth ? (
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
            {metadataRow}
          </div>

          <div className="lg:col-span-6">{mediaFrame}</div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-4 hidden items-center justify-between gap-3 lg:flex">
                {metadataRow}
              </div>
              {titleAndSummary}
            </div>
            {footerBlock}
          </div>
        </div>
      ) : (
        <>
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              {metadataRow}
            </div>
            {mediaFrame}
            {titleAndSummary}
          </div>
          {footerBlock}
        </>
      )}
    </SpotlightCard>
  );
}

export function SelectedWorksSection() {
  const { featuredProject, filterGroups, getProjectsByFilter } =
    usePortfolioData();
  const { prefersReducedMotion } = useMotionPolicy();
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryFilter>('All');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleProjects = getProjectsByFilter(activeFilter);
  const showFlagship = Boolean(
    featuredProject &&
      visibleProjects.some((item) => item.id === featuredProject.id),
  );
  const gridProjects = showFlagship
    ? visibleProjects.filter((item) => item.id !== featuredProject?.id)
    : visibleProjects;

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const images = gsap.utils.toArray<HTMLElement>('.js-work-parallax');
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('a') ?? img.parentElement ?? img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const narrowCards =
          gsap.utils.toArray<HTMLElement>('.js-narrow-parallax');
        narrowCards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 0 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [activeFilter, prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  const filterBar = (
    <div
      role="tablist"
      aria-label="Filter selected works by category"
      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1"
    >
      {filterGroups.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-cursor="pointer"
            onClick={() => setActiveFilter(filter)}
            className={cn(
              'relative rounded-full px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
              isActive
                ? 'text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="selected-works-filter-pill"
                transition={SPRING.snappy}
                className="absolute inset-0 -z-0 rounded-full bg-[var(--accent)]"
              />
            )}
            <span className="relative z-10">{filter}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 border-t border-[var(--border-hairline)] pt-20 pb-24 lg:pt-28 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="SELECTED WORKS"
            title={<span id="projects-heading">Crafted in Production.</span>}
            description="End-to-end systems built with strict architecture, resilient data flows, and tactile interface engineering."
            align="between"
            rightSlot={filterBar}
          />
        </Reveal>

        <div className="mt-12 space-y-8 lg:mt-16 lg:space-y-10">
          {/* Flagship Full-Width Architectural Showcase */}
          <AnimatePresence mode="wait">
            {showFlagship && featuredProject && (
              <motion.div
                key={`flagship-${featuredProject.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: DURATION.fast, ease: EASE.expoOut }}
              >
                <FlagshipProjectCard project={featuredProject} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Staggered Asymmetric Editorial 12-Col Grid */}
          {gridProjects.length > 0 && (
            <motion.div
              layout={!prefersReducedMotion}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {gridProjects.map((project, idx) => {
                  const isLastOdd =
                    idx === gridProjects.length - 1 &&
                    gridProjects.length % 2 === 1;

                  return (
                    <motion.div
                      key={project.id}
                      layout={!prefersReducedMotion}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 20, scale: 0.985 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: -12, scale: 0.985 }
                      }
                      transition={{
                        duration: DURATION.fast,
                        delay: prefersReducedMotion ? 0 : idx * 0.04,
                        ease: EASE.expoOut,
                      }}
                      className={
                        isLastOdd
                          ? 'md:col-span-2 lg:col-span-12'
                          : cn('md:col-span-1', getEditorialSpanClass(idx))
                      }
                    >
                      <div
                        className={cn(
                          'h-full',
                          !isLastOdd &&
                            isNarrowEditorialCard(idx) &&
                            'js-narrow-parallax',
                        )}
                      >
                        <EditorialProjectCard
                          project={project}
                          fullWidth={isLastOdd}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
