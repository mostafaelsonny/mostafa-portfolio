import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'accent' | 'subtle' | 'status' | 'outline';

export interface BadgeProps {
  variant?: BadgeVariant;
  pulse?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  accent:
    'bg-[var(--accent)] text-[var(--accent-ink)] border border-transparent font-semibold',
  subtle:
    'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-hairline)]',
  status:
    'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-hairline)]',
  outline:
    'bg-transparent text-[var(--accent-text)] border border-[var(--border-specular)]',
};

export function Badge({
  variant = 'subtle',
  pulse = false,
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] leading-snug whitespace-nowrap select-none',
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {(variant === 'status' || pulse) && (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          {pulse && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-online)] opacity-75 motion-reduce:hidden" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-online)]" />
        </span>
      )}
      {children}
    </span>
  );
}
