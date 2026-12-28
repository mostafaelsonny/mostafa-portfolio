import {
  DEFAULT_THEME_MODE,
  THEME_STORAGE_KEY,
  isThemeMode,
} from '@/domain';
import type { IThemeStorage, ThemeMode } from '@/domain';

export class LocalStorageThemeStorage implements IThemeStorage {
  private readonly storageKey: string;

  constructor(storageKey: string = THEME_STORAGE_KEY) {
    this.storageKey = storageKey;
  }

  read(): ThemeMode | null {
    if (typeof window === 'undefined') {
      return null;
    }

    try {
      const stored = window.localStorage.getItem(this.storageKey);
      return isThemeMode(stored) ? stored : null;
    } catch {
      return null;
    }
  }

  write(mode: ThemeMode): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(this.storageKey, mode);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }

  getSystemPreference(): ThemeMode {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return DEFAULT_THEME_MODE;
    }

    try {
      return window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : DEFAULT_THEME_MODE;
    } catch {
      return DEFAULT_THEME_MODE;
    }
  }
}
