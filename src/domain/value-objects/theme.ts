export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'portfolio-theme' as const;
export const DEFAULT_THEME_MODE: ThemeMode = 'dark';

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light';
}
