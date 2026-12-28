import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useNavigation, usePortfolioData } from '@/application';
import { SocialIcon } from '@/presentation/components/ui';
import { Magnetic } from '@/presentation/motion/Magnetic';
import { useLocalTime } from './useLocalTime';

const QUICK_LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Footer() {
  const { profile } = usePortfolioData();
  const navigation = useNavigation();
  const location = useLocation();
  const navigate = useNavigate();
  const localTime = useLocalTime(profile.contact.timezone);

  const currentYear = new Date().getFullYear();

  const handleSectionClick = (sectionId: string) => {
    if (location.pathname === '/') {
      navigation.scrollToSection(sectionId, { offset: -88 });
      return;
    }
    navigate('/');
    window.setTimeout(() => {
      navigation.scrollToSection(sectionId, { offset: -88 });
    }, 120);
  };

  return (
    <footer className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] pt-16 pb-10 overflow-x-clip">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-10">
        {/* Top Row: Telemetry, Quick Links, Socials & Back to Top */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          {/* Status & Location */}
          <div className="flex flex-col gap-2 md:col-span-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--status-online)]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)]">
                {profile.contact.availabilityLabel}
              </span>
            </div>
            <p className="tabular-nums-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              {profile.contact.location} · Local Time {localTime}
            </p>
          </div>

          {/* Quick Section Anchors */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-4 md:justify-center"
          >
            {QUICK_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSectionClick(link.id)}
                data-cursor="pointer"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Socials & Back-to-top */}
          <div className="flex items-center justify-between gap-4 md:col-span-4 md:justify-end">
            <div className="flex items-center gap-2">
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
                  data-cursor="pointer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-[border-color,color] duration-200 hover:border-[var(--border-specular)] hover:text-[var(--text-primary)]"
                >
                  <SocialIcon platform={social.platform} size={15} />
                </a>
              ))}
            </div>

            <Magnetic strength={0.24}>
              <button
                type="button"
                onClick={() => navigation.scrollToTop(false)}
                aria-label="Back to top"
                data-cursor="pointer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-specular)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer transition-[background-color,color,border-color,transform] duration-200 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] hover:border-transparent active:scale-[0.95]"
              >
                <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Monumental Editorial Signature Wordmark (SVG guarantees zero clipping at every viewport) */}
        <div
          aria-hidden="true"
          className="select-none border-y border-[var(--border-hairline)] py-6 sm:py-8"
        >
          <svg
            viewBox="0 0 1200 124"
            className="block w-full h-auto select-none text-[var(--text-primary)] opacity-[0.12]"
            role="presentation"
            focusable="false"
          >
            <text
              x="600"
              y="66"
              textAnchor="middle"
              dominantBaseline="central"
              fill="currentColor"
              fontWeight={800}
              letterSpacing="-0.04em"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '104px',
                textTransform: 'uppercase',
              }}
            >
              {profile.displayName}
            </text>
          </svg>
        </div>

        {/* Bottom Copyright & Direct Links */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[var(--text-secondary)]">
          <p className="font-mono text-[11px] tracking-[0.06em]">
            © {currentYear} {profile.displayName}. Engineered with React, TypeScript &amp; GLSL.
          </p>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em]">
            <a
              href={`mailto:${profile.contact.email}`}
              data-cursor="pointer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {profile.contact.email}
            </a>
            <a
              href={profile.cvUrl}
              download
              data-cursor="pointer"
              className="inline-flex items-center gap-1 text-[var(--accent-text)] dark:text-[var(--accent)] hover:opacity-80 transition-opacity"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
