import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'between';
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  rightSlot,
  className,
}: SectionHeaderProps) {
  const isBetween = align === 'between' || Boolean(rightSlot);

  return (
    <header
      className={cn(
        'flex flex-col gap-5',
        isBetween && 'lg:flex-row lg:items-end lg:justify-between lg:gap-8',
        className
      )}
    >
      <div className="flex flex-col gap-3.5 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="tabular-nums-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-text)]">
            {index} /
          </span>
          <span
            className="h-px w-8 bg-[var(--border-specular)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            {eyebrow}
          </span>
        </div>

        <h2
          className="font-editorial font-bold text-[var(--text-primary)] leading-[1.03]"
          style={{ fontSize: 'var(--text-display)' }}
        >
          {title}
        </h2>

        {description && (
          <p
            className="text-[var(--text-secondary)] max-w-2xl leading-[1.65]"
            style={{ fontSize: 'var(--text-lead)' }}
          >
            {description}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </header>
  );
}
