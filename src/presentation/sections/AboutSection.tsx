import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Download, MapPin, Maximize2 } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { useMotionPolicy, usePortfolioData } from '@/application';
import type { CertificationItem } from '@/domain';
import {
  Badge,
  Button,
  CertificateLightbox,
  SectionHeader,
} from '@/presentation/components/ui';
import {
  Magnetic,
  Reveal,
  ScrubTextReveal,
  SpotlightCard,
} from '@/presentation/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function renderArchitecturalBullet(highlight: string) {
  const separatorIndex = highlight.indexOf(': ');
  if (separatorIndex === -1) {
    return highlight;
  }

  const lead = highlight.slice(0, separatorIndex);
  const body = highlight.slice(separatorIndex + 2);

  return (
    <>
      <span className="font-semibold text-[var(--text-primary)]">{lead}:</span>{' '}
      <span>{body}</span>
    </>
  );
}

export function AboutSection() {
  const { profile } = usePortfolioData();
  const { prefersReducedMotion } = useMotionPolicy();
  const sectionRef = useRef<HTMLElement>(null);
  const spineTrackRef = useRef<HTMLDivElement>(null);
  const spineProgressRef = useRef<HTMLDivElement>(null);
  const [activeCertificate, setActiveCertificate] =
    useState<CertificationItem | null>(null);

  const handleCloseLightbox = useCallback(() => {
    setActiveCertificate(null);
  }, []);

  useGSAP(
    () => {
      if (
        prefersReducedMotion ||
        !spineTrackRef.current ||
        !spineProgressRef.current
      ) {
        return;
      }

      gsap.fromTo(
        spineProgressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: spineTrackRef.current,
            start: 'top 72%',
            end: 'bottom 60%',
            scrub: 0.55,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 border-t border-[var(--border-hairline)] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Left Editorial Rail */}
          <div className="space-y-8 lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="02"
                eyebrow="ABOUT & APPROACH"
                title={
                  <span id="about-heading">
                    {profile.aboutHeadline[0]}
                    <br />
                    {profile.aboutHeadline[1]}
                  </span>
                }
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-[length:var(--text-lead)] leading-[1.68] text-[var(--text-secondary)]">
                {profile.bio}
              </p>
            </Reveal>

            {/* Architectural Pull Quote — Scrubbed Word-by-Word Luminance Fill */}
            <blockquote className="relative rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent"
              />
              <div className="border-l-2 border-[var(--accent)] pl-4">
                <ScrubTextReveal
                  text={`\u201C${profile.quote}\u201D`}
                  as="p"
                  start="top 88%"
                  end="top 32%"
                  className="font-[family-name:var(--font-sans)] text-sm leading-[1.7] font-medium text-[var(--text-primary)] sm:text-[15px]"
                />
                <footer className="mt-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[var(--text-tertiary)] uppercase">
                  — {profile.quoteCaption}
                </footer>
              </div>
            </blockquote>

            {/* Location & CV Action */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)]">
                    <MapPin
                      className="h-3.5 w-3.5 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <span>{profile.contact.location}</span>
                  </div>
                  <Badge variant="subtle">Remote &amp; On-Site Worldwide</Badge>
                </div>

                <Magnetic strength={0.2}>
                  <Button
                    variant="secondary"
                    size="md"
                    href={profile.cvUrl}
                    download
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </Button>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          {/* Right Scrolling Narrative Column */}
          <div className="space-y-16 lg:col-span-7 lg:space-y-20">
            {/* Scroll-Scrubbed Engineering Process Spine */}
            <div>
              <Reveal>
                <div className="mb-8 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <h3 className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] font-medium tracking-[0.16em] text-[var(--accent-text)] uppercase">
                    Engineering Process
                  </h3>
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-normal text-[var(--text-tertiary)] tabular-nums">
                    01 — {String(profile.processSteps.length).padStart(2, '0')}
                  </span>
                </div>
              </Reveal>

              <div ref={spineTrackRef} className="relative pl-8 sm:pl-10">
                {/* Base Hairline Rail */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[11px] w-px bg-[var(--border-hairline)]"
                />

                {/* GSAP Scroll-Scrubbed Molten Amber Spine */}
                <div
                  ref={spineProgressRef}
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[11px] w-[2px] -translate-x-[0.5px] origin-top bg-[var(--accent)]"
                  style={
                    prefersReducedMotion
                      ? { transform: 'scaleY(1)' }
                      : undefined
                  }
                />

                <ol className="space-y-6">
                  {profile.processSteps.map((step, index) => (
                    <li key={step.index} className="relative">
                      {/* Spine Node */}
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-8 flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[var(--border-specular)] bg-[var(--bg-canvas)] sm:-left-10"
                      >
                        <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                      </span>

                      <Reveal delay={index * 0.06}>
                        <SpotlightCard className="rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[var(--border-specular)]">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                              {step.title}
                            </h4>
                            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-normal text-[var(--accent-text)] tabular-nums">
                              {step.index}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[length:var(--text-body)] leading-[1.68] text-[var(--text-secondary)]">
                            {step.summary}
                          </p>
                        </SpotlightCard>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Engineering Principles Grid (Zero Skill Percentage Bars) */}
            <div>
              <Reveal>
                <div className="mb-8 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <h3 className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] font-medium tracking-[0.16em] text-[var(--accent-text)] uppercase">
                    Engineering Principles
                  </h3>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-tertiary)] uppercase">
                    Non-Negotiables
                  </span>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {profile.principles.map((principle, index) => (
                  <Reveal key={principle.index} delay={index * 0.06}>
                    <SpotlightCard className="relative h-full rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[var(--border-specular)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-60"
                      />
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-normal text-[var(--accent-text)] tabular-nums">
                        {principle.index} /
                      </span>
                      <h4 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                        {principle.title}
                      </h4>
                      <p className="mt-2 text-sm leading-[1.68] text-[var(--text-secondary)]">
                        {principle.description}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Credentials & Background — Verified CV Record */}
            <div>
              <Reveal>
                <div className="mb-8 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <h3 className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] font-medium tracking-[0.16em] text-[var(--accent-text)] uppercase">
                    Credentials &amp; Background
                  </h3>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-tertiary)] uppercase">
                    Verified Record
                  </span>
                </div>
              </Reveal>

              <div className="space-y-5">
                {/* Experience */}
                {profile.experience.map((item) => (
                  <Reveal key={`${item.role}-${item.period}`}>
                    <SpotlightCard className="relative rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[var(--border-specular)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-60"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                          Experience
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-tertiary)] tabular-nums">
                          {item.period}
                        </span>
                      </div>

                      <h4 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
                        {item.context ?? item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-[1.68] text-[var(--text-secondary)]">
                        {item.summary}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="border-l border-[var(--border-specular)] pl-3.5 text-xs leading-[1.68] text-[var(--text-secondary)] sm:text-[13px]"
                            >
                              {renderArchitecturalBullet(highlight)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </SpotlightCard>
                  </Reveal>
                ))}

                {/* CS & Engineering Foundations */}
                {profile.education.map((edu) => (
                  <Reveal
                    key={`${edu.institution}-${edu.degree}`}
                    delay={0.04}
                  >
                    <SpotlightCard className="relative rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[var(--border-specular)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-60"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                          CS &amp; Engineering Foundations
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)]">
                          {edu.period
                            ? `${edu.location} · ${edu.period}`
                            : edu.location}
                        </span>
                      </div>

                      <h4 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                        {edu.institution}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                        {edu.degree}
                      </p>

                      {edu.coursework.length > 0 && (
                        <ul
                          aria-label={`${edu.institution} core computer science disciplines`}
                          className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4"
                        >
                          {edu.coursework.map((discipline) => (
                            <li
                              key={discipline}
                              className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[var(--text-primary)]"
                            >
                              {discipline}
                            </li>
                          ))}
                        </ul>
                      )}
                    </SpotlightCard>
                  </Reveal>
                ))}

                {/* Technical Leadership */}
                {profile.leadership.map((item) => (
                  <Reveal key={item.title} delay={0.06}>
                    <SpotlightCard className="relative rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[var(--border-specular)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-60"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-1">
                          <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                            Technical Leadership
                          </span>
                          <h4 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                            {item.title}
                          </h4>
                        </div>
                        {typeof item.teamsCount === 'number' &&
                          item.teamsCount > 0 && (
                            <Badge variant="accent">
                              {item.teamsCount} Engineering Teams
                            </Badge>
                          )}
                      </div>
                      <p className="mt-3 text-sm leading-[1.68] text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                ))}

                {/* Certifications Showcase Grid */}
                {profile.certifications.length > 0 && (
                  <div className="pt-2">
                    <Reveal delay={0.08}>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                          Certifications &amp; Intensive Tracks
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] uppercase">
                          Click to inspect
                        </span>
                      </div>
                    </Reveal>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {profile.certifications.map((cert, index) => (
                        <Reveal
                          key={`${cert.title}-${cert.year}`}
                          delay={0.08 + index * 0.06}
                        >
                          <SpotlightCard className="relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] transition-colors duration-300 hover:border-[var(--border-specular)]">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent opacity-60"
                            />

                            {/* Clickable Framed Certificate Thumbnail */}
                            <button
                              type="button"
                              onClick={() => setActiveCertificate(cert)}
                              data-cursor="pointer"
                              aria-label={`View full resolution ${cert.title} certificate`}
                              className="group/thumb relative block w-full cursor-pointer overflow-hidden border-b border-[var(--border-hairline)] bg-[#061116] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                            >
                              <div className="relative aspect-[16/11] w-full overflow-hidden">
                                <img
                                  src={cert.image}
                                  alt={cert.imageAlt}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/thumb:scale-100"
                                />
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D11]/80 via-[#040D11]/15 to-transparent opacity-35 transition-opacity duration-300 group-hover/thumb:opacity-90"
                                />
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute right-3 bottom-3 inline-flex translate-y-1 items-center gap-1.5 rounded-full border border-[var(--border-specular)] bg-[#040D11]/85 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium tracking-[0.12em] text-[#f3efe6] uppercase opacity-0 backdrop-blur-md transition-all duration-300 group-hover/thumb:translate-y-0 group-hover/thumb:opacity-100 group-focus-visible/thumb:translate-y-0 group-focus-visible/thumb:opacity-100"
                                >
                                  <span>View Full</span>
                                  <ArrowUpRight className="h-3 w-3 text-[var(--accent)]" />
                                </span>
                              </div>
                            </button>

                            {/* Certificate Metadata & Highlights */}
                            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                              <div>
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                                    Certificate
                                  </span>
                                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tabular-nums">
                                    {cert.year}
                                  </span>
                                </div>

                                <h4 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-lg">
                                  {cert.title}
                                </h4>
                                <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] leading-relaxed text-[var(--text-secondary)]">
                                  {cert.issuer}
                                </p>

                                {cert.summary && (
                                  <p className="mt-3 text-xs leading-[1.65] text-[var(--text-secondary)] sm:text-[13px]">
                                    {cert.summary}
                                  </p>
                                )}

                                {cert.highlights.length > 0 && (
                                  <ul
                                    aria-label={`${cert.title} highlights`}
                                    className="mt-4 flex flex-wrap gap-1.5"
                                  >
                                    {cert.highlights.map((highlight) => (
                                      <li
                                        key={highlight}
                                        className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)]"
                                      >
                                        {highlight}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>

                              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                                <button
                                  type="button"
                                  onClick={() => setActiveCertificate(cert)}
                                  data-cursor="pointer"
                                  className="group/cert inline-flex cursor-pointer items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.1em] text-[var(--accent-text)] uppercase transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                                >
                                  <Maximize2
                                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cert:scale-110"
                                    aria-hidden="true"
                                  />
                                  <span>View Certificate</span>
                                </button>
                              </div>
                            </div>
                          </SpotlightCard>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CertificateLightbox
        certificate={activeCertificate}
        onClose={handleCloseLightbox}
      />
    </section>
  );
}
