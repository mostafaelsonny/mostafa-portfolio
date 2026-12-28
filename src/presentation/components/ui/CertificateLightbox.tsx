import { Award, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useMotionPolicy } from '@/application';
import type { CertificationItem } from '@/domain';
import { Badge } from '@/presentation/components/ui/Badge';
import { EASE } from '@/presentation/motion/tokens';

export interface CertificateLightboxProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateLightbox({
  certificate,
  onClose,
}: CertificateLightboxProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const titleId = useId();
  const summaryId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = certificate !== null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="certificate-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={certificate.summary ? summaryId : undefined}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.24,
            ease: EASE.expoOut,
          }}
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-[#040D11]/85 p-4 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <motion.div
            key="certificate-lightbox-panel"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.95, y: 14 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.34,
              ease: EASE.expoOut,
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-specular)] bg-[var(--bg-elevated)] shadow-[0_32px_96px_-20px_rgba(2,10,14,0.9)]"
          >
            {/* Top 1px Specular Frame Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent"
            />

            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-6 sm:py-5">
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verified Credential</span>
                  </span>
                  <Badge variant="outline" className="py-0.5 text-[10px]">
                    {certificate.year}
                  </Badge>
                </div>

                <h3
                  id={titleId}
                  className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl"
                >
                  {certificate.title}
                </h3>

                <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
                  {certificate.issuer}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                data-cursor="pointer"
                aria-label="Close certificate viewer"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/80 text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-specular)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>

            {/* Full-Resolution Uncropped Certificate Stage */}
            <div
              data-lenis-prevent
              className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#061116]/90 p-4 sm:p-6"
            >
              <img
                src={certificate.image}
                alt={certificate.imageAlt}
                className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)] ring-1 ring-white/10"
              />
            </div>

            {/* Footer Summary & Highlights */}
            {(certificate.summary || certificate.highlights.length > 0) && (
              <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-4 sm:px-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <div className="space-y-3">
                    {certificate.summary && (
                      <p
                        id={summaryId}
                        className="max-w-3xl text-xs leading-[1.65] text-[var(--text-secondary)] sm:text-[13px]"
                      >
                        {certificate.summary}
                      </p>
                    )}

                    {certificate.highlights.length > 0 && (
                      <ul
                        aria-label={`${certificate.title} highlights`}
                        className="flex flex-wrap gap-1.5"
                      >
                        {certificate.highlights.map((highlight) => (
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

                  <span className="hidden shrink-0 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--text-tertiary)] uppercase sm:inline">
                    Press Esc to close
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
