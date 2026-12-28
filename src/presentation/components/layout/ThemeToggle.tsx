import type { MouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPolicy, useThemeController } from '@/application';
import { cn } from '@/lib/cn';
import { Magnetic } from '@/presentation/motion/Magnetic';
import { DURATION, EASE } from '@/presentation/motion/tokens';

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useThemeController();
  const { prefersReducedMotion } = useMotionPolicy();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const isKeyboardTrigger = event.clientX === 0 && event.clientY === 0;
    const origin = isKeyboardTrigger
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: event.clientX, y: event.clientY };

    toggleTheme(origin);
  };

  return (
    <Magnetic strength={0.22}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDark}
        data-cursor="pointer"
        className={cn(
          'relative inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer',
          'border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]',
          'transition-[border-color,color,background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'hover:border-[var(--border-specular)] hover:text-[var(--text-primary)] active:scale-[0.94]',
          className
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'dark' : 'light'}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, rotate: -45, scale: 0.7 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: 45, scale: 0.7 }
            }
            transition={{ duration: DURATION.micro, ease: EASE.quartOut }}
            className="flex items-center justify-center"
          >
            {isDark ? (
              <Sun size={15} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon size={15} strokeWidth={1.8} aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </Magnetic>
  );
}
