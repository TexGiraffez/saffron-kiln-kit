import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme';

/**
 * Light / dark mode. Puts `light` or `dark` on <html> (no class = follow the OS)
 * and remembers the choice. Colors themselves live in `_tokens.scss`.
 *
 *   theme = inject(ThemeService);
 *   theme.set('dark');      // always dark
 *   theme.set('light');     // always light
 *   theme.set('system');    // follow the OS setting
 *   theme.toggle();         // light <-> dark
 *   theme.isDark();         // true when dark is showing right now
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly media = this.browser ? matchMedia('(prefers-color-scheme: dark)') : null;
  private readonly systemDark = signal(this.media?.matches ?? false);

  /** The user's choice: `light`, `dark` or `system`. */
  readonly theme = signal<Theme>(this.load());

  /** What is on screen right now (`system` resolved). */
  readonly isDark = computed(
    () => this.theme() === 'dark' || (this.theme() === 'system' && this.systemDark()),
  );

  constructor() {
    this.media?.addEventListener('change', (e) => this.systemDark.set(e.matches));

    effect(() => {
      const theme = this.theme();
      const root = this.doc.documentElement;
      root.classList.remove('light', 'dark');
      if (theme !== 'system') root.classList.add(theme);
      this.save(theme);
    });
  }

  set(theme: Theme): void {
    this.theme.set(theme);
  }

  toggle(): void {
    this.theme.set(this.isDark() ? 'light' : 'dark');
  }

  private load(): Theme {
    if (!this.browser) return 'system';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'system';
    } catch {
      return 'system';
    }
  }

  private save(theme: Theme): void {
    if (!this.browser) return;
    try {
      if (theme === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage blocked (private mode): theme still works for this visit.
    }
  }
}
