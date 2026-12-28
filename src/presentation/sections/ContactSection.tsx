import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useContactForm, usePortfolioData } from '@/application';
import { cn } from '@/lib/cn';
import {
  Badge,
  Button,
  SectionHeader,
  SocialIcon,
} from '@/presentation/components/ui';
import { Magnetic, Reveal, SpotlightCard } from '@/presentation/motion';
import { DURATION, EASE, SPRING } from '@/presentation/motion/tokens';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { profile } = usePortfolioData();
  const { status, errorMessage, submit, reset } = useContactForm();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const directSocials = profile.socials.filter(
    (social) => social.platform !== 'email',
  );

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.contact.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = profile.contact.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  const validate = (): FormErrors => {
    const errors: FormErrors = {};
    if (name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      errors.message = 'Please share at least a brief note (10+ characters).';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    await submit({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setFieldErrors({});
    reset();
  };

  const isSubmitting = status === 'submitting';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 border-t border-[var(--border-hairline)] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="INITIATE A CONVERSATION"
            title={
              <span id="contact-heading">
                Let&apos;s build something remarkable.
              </span>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Contact & Direct Channels */}
          <div className="space-y-8 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="space-y-4">
                <Badge variant="status" pulse={profile.contact.isAvailable}>
                  {profile.contact.availabilityLabel}
                </Badge>
                <p className="text-[length:var(--text-lead)] leading-[1.65] text-[var(--text-secondary)]">
                  Open to senior frontend and full-stack engineering roles,
                  product architecture collaborations, and ambitious web builds.
                  Direct inquiries typically receive a response within 24 hours.
                </p>
              </div>
            </Reveal>

            {/* One-Click Copy Email Interactive Pill */}
            <Reveal delay={0.12}>
              <div className="space-y-2.5">
                <p className="font-[family-name:var(--font-mono)] text-[length:var(--text-mono-label)] tracking-[0.14em] text-[var(--text-tertiary)] uppercase">
                  Direct Email
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="pointer"
                  aria-label={`Copy email address ${profile.contact.email}`}
                  className="group relative flex w-full flex-col items-start justify-between gap-2.5 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3.5 text-left transition-all duration-200 hover:border-[var(--border-specular)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:flex-row sm:items-center sm:gap-3"
                >
                  <span className="break-all font-[family-name:var(--font-mono)] text-xs font-medium tracking-normal text-[var(--text-primary)] sm:break-normal sm:text-[13px]">
                    {profile.contact.email}
                  </span>

                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={SPRING.snappy}
                        className="inline-flex min-w-[92px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-ink)] uppercase"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={SPRING.snappy}
                        className="inline-flex min-w-[92px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.06em] text-[var(--text-secondary)] uppercase transition-colors group-hover:border-[var(--border-specular)] group-hover:text-[var(--text-primary)]"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>
            </Reveal>

            {/* Hairline Metadata Channels */}
            <Reveal delay={0.16}>
              <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                <a
                  href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`}
                  data-cursor="pointer"
                  className="group flex items-center justify-between py-4 transition-colors hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-3 font-[family-name:var(--font-mono)] text-xs tracking-[0.1em] text-[var(--text-tertiary)] uppercase">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Phone</span>
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-sm text-[var(--text-primary)] tabular-nums transition-colors group-hover:text-[var(--accent-text)]">
                    {profile.contact.phone}
                  </span>
                </a>

                <div className="flex items-center justify-between py-4">
                  <span className="inline-flex items-center gap-3 font-[family-name:var(--font-mono)] text-xs tracking-[0.1em] text-[var(--text-tertiary)] uppercase">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Location</span>
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-sm text-[var(--text-primary)]">
                    {profile.contact.location} · Remote Worldwide
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Social Links */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3">
                {directSocials.map((social) => (
                  <Magnetic key={social.platform} strength={0.18}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      aria-label={`${social.label} (${social.handle})`}
                      className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-specular)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      <SocialIcon
                        platform={social.platform}
                        size={15}
                        className="text-[var(--text-tertiary)] transition-colors group-hover:text-[var(--accent-text)]"
                      />
                      <span>{social.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Contact Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <SpotlightCard className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-specular)] to-transparent"
                />

                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: DURATION.fast, ease: EASE.expoOut }}
                      className="flex flex-col items-start space-y-5 py-8"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-specular)] bg-[var(--accent-glow)] text-[var(--accent-text)]">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                          Message received.
                        </h3>
                        <p className="max-w-md text-[length:var(--text-body)] leading-relaxed text-[var(--text-secondary)]">
                          Thank you for reaching out. Your note is in my inbox
                          and I will follow up shortly.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="secondary"
                        size="md"
                        onClick={handleReset}
                      >
                        Send another message
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: DURATION.micro }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                          Send a direct note
                        </h3>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] text-[var(--text-tertiary)] uppercase">
                          Encrypted Delivery
                        </span>
                      </div>

                      {status === 'error' && errorMessage && (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-[var(--radius-md)] border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errorMessage}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* Name */}
                        <div className="space-y-2">
                          <label
                            htmlFor="contact-name"
                            className="block font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            disabled={isSubmitting}
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (fieldErrors.name) {
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  name: undefined,
                                }));
                              }
                            }}
                            aria-invalid={Boolean(fieldErrors.name)}
                            aria-describedby={
                              fieldErrors.name
                                ? 'contact-name-error'
                                : undefined
                            }
                            placeholder="Alex Morgan"
                            className={cn(
                              'w-full rounded-[var(--radius-md)] border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60',
                              fieldErrors.name
                                ? 'border-red-500/60'
                                : 'border-[var(--border-hairline)] hover:border-[var(--border-specular)]',
                            )}
                          />
                          {fieldErrors.name && (
                            <p
                              id="contact-name-error"
                              className="text-xs text-red-400"
                            >
                              {fieldErrors.name}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <label
                            htmlFor="contact-email"
                            className="block font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            disabled={isSubmitting}
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (fieldErrors.email) {
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  email: undefined,
                                }));
                              }
                            }}
                            aria-invalid={Boolean(fieldErrors.email)}
                            aria-describedby={
                              fieldErrors.email
                                ? 'contact-email-error'
                                : undefined
                            }
                            placeholder="alex@company.com"
                            className={cn(
                              'w-full rounded-[var(--radius-md)] border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60',
                              fieldErrors.email
                                ? 'border-red-500/60'
                                : 'border-[var(--border-hairline)] hover:border-[var(--border-specular)]',
                            )}
                          />
                          {fieldErrors.email && (
                            <p
                              id="contact-email-error"
                              className="text-xs text-red-400"
                            >
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-message"
                          className="block font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase"
                        >
                          Project or Role Details
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          required
                          disabled={isSubmitting}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (fieldErrors.message) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                message: undefined,
                              }));
                            }
                          }}
                          aria-invalid={Boolean(fieldErrors.message)}
                          aria-describedby={
                            fieldErrors.message
                              ? 'contact-message-error'
                              : undefined
                          }
                          placeholder="Tell me about the product, team, or timeline..."
                          className={cn(
                            'w-full resize-y rounded-[var(--radius-md)] border bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:border-[var(--accent)] focus:outline-none disabled:opacity-60',
                            fieldErrors.message
                              ? 'border-red-500/60'
                              : 'border-[var(--border-hairline)] hover:border-[var(--border-specular)]',
                          )}
                        />
                        {fieldErrors.message && (
                          <p
                            id="contact-message-error"
                            className="text-xs text-red-400"
                          >
                            {fieldErrors.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)]">
                          Direct to {profile.contact.email}
                        </p>

                        <Magnetic strength={0.2}>
                          <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2
                                  className="h-4 w-4 animate-spin"
                                  aria-hidden="true"
                                />
                                <span>Sending...</span>
                              </>
                            ) : (
                              <>
                                <span>Send Message</span>
                                <Send className="h-4 w-4" aria-hidden="true" />
                              </>
                            )}
                          </Button>
                        </Magnetic>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
