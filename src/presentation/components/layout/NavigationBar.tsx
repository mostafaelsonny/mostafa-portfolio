import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  useMotionPolicy,
  useNavigation,
  usePortfolioData,
} from '@/application';
import { cn } from '@/lib/cn';
import { Button, SocialIcon } from '@/presentation/components/ui';
import { Magnetic } from '@/presentation/motion/Magnetic';
import { DURATION, EASE, SPRING } from '@/presentation/motion/tokens';
import { ThemeToggle } from './ThemeToggle';
import { useLocalTime } from './useLocalTime';

export interface NavigationBarProps {
  activeSection?: string;
}

interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly index: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'projects', label: 'Work', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Capabilities', index: '03' },
  { id: 'contact', label: 'Contact', index: '04' },
];

export function NavigationBar({ activeSection }: NavigationBarProps) {
  const { profile } = usePortfolioData();
  const navigation = useNavigation();
  const { prefersReducedMotion } = useMotionPolicy();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const localTime = useLocalTime(profile.contact.timezone);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleSectionNavigate = (sectionId: string) => {
    setMobileOpen(false);

    if (isHome) {
      navigation.scrollToSection(sectionId, { offset: -88 });
      return;
    }

    navigate('/');
    window.setTimeout(() => {
      navigation.scrollToSection(sectionId, { offset: -88 });
    }, 120);
  };

  const handleBrandClick = () => {
    setMobileOpen(false);
    if (isHome) {
      navigation.scrollToTop(false);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 pointer-events-none px-4 sm:px-6 pt-4"
        style={{ zIndex: 'var(--z-nav)' }}
      >
        <div
          className={cn(
            'pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-full px-3 sm:px-4',
            'border transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            scrolled
              ? 'border-[var(--border-hairline)] bg-[var(--bg-glass)] shadow-[var(--shadow-nav)] backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          )}
        >
          {/* Left: Monogram + Live Cairo Studio Telemetry */}
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={handleBrandClick}
              data-cursor="pointer"
              aria-label={`${profile.displayName} — Back to top`}
              className="group inline-flex items-center gap-1 rounded-full px-2 py-1 font-editorial text-[17px] font-extrabold tracking-[-0.04em] text-[var(--text-primary)] cursor-pointer transition-opacity hover:opacity-85"
            >
              <span>{profile.monogram}</span>
              <span className="text-[var(--accent-text)] dark:text-[var(--accent)]">
                .
              </span>
            </button>

            <span
              className="hidden lg:block h-4 w-px bg-[var(--border-hairline)]"
              aria-hidden="true"
            />

            <div className="hidden lg:flex items-center gap-2 text-[var(--text-secondary)]">
              <span
                className="relative flex h-2 w-2 shrink-0"
                aria-hidden="true"
              >
                {profile.contact.isAvailable && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-online)] opacity-70 motion-reduce:hidden" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-online)]" />
              </span>
              <span className="tabular-nums-mono text-[11px] uppercase tracking-[0.12em]">
                CAIRO · {localTime}
              </span>
            </div>
          </div>

          {/* Center: Minimal Architectural Section Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 p-1 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionNavigate(item.id)}
                  data-cursor="pointer"
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] transition-colors duration-200 cursor-pointer',
                    isActive
                      ? 'text-[var(--accent-ink)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING.snappy
                      }
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      style={{ zIndex: 0 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + CV CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Magnetic strength={0.2} className="hidden sm:inline-flex">
              <Button
                variant="secondary"
                size="sm"
                href={profile.cvUrl}
                download
                aria-label="Download Resume PDF"
                className="h-9 px-3.5"
              >
                <span>CV</span>
                <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
              </Button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              data-cursor="pointer"
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--border-specular)]"
            >
              {mobileOpen ? (
                <X size={16} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu size={16} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Kinetic Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
            }
            transition={{ duration: DURATION.fast, ease: EASE.editorial }}
            className="fixed inset-0 flex flex-col justify-between bg-[var(--bg-canvas)] px-6 pt-24 pb-10 md:hidden"
            style={{ zIndex: 35 }}
          >
            <nav aria-label="Mobile sections" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionNavigate(item.id)}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: DURATION.fast,
                    delay: prefersReducedMotion ? 0 : 0.05 * idx,
                    ease: EASE.expoOut,
                  }}
                  className="flex items-baseline justify-between border-b border-[var(--border-hairline)] py-5 text-left cursor-pointer group"
                >
                  <span className="font-editorial text-3xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {item.label}
                  </span>
                  <span className="tabular-nums-mono text-xs text-[var(--text-secondary)]">
                    {item.index} /
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col gap-5 border-t border-[var(--border-hairline)] pt-6">
              <div className="flex items-center justify-between">
                <span className="tabular-nums-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  CAIRO · {localTime}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  href={profile.cvUrl}
                  download
                >
                  <span>Download CV</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </Button>
              </div>

              <div className="flex items-center gap-2.5">
                {profile.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target={social.platform === 'email' ? undefined : '_blank'}
                    rel={
                      social.platform === 'email'
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-specular)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <SocialIcon platform={social.platform} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
