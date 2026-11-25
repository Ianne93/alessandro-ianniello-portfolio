import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'ai-portfolio-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly theme = signal<ThemeMode>(this.getInitialTheme());

  constructor() {
    this.applyToDocument(this.theme());
  }

  toggle(): void {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;

    // Disable all transitions while colors flip, then restore them once the new frame is painted.
    root.classList.add('theme-switching');
    this.theme.set(next);
    this.applyToDocument(next);

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
        this.persist(next);
      }),
    );
  }

  private applyToDocument(mode: ThemeMode): void {
    const root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    root.style.colorScheme = mode;

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', mode === 'dark' ? '#090d16' : '#f8fafc');
  }

  private persist(mode: ThemeMode): void {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage restrictions in private browsing modes.
    }
  }

  private getInitialTheme(): ThemeMode {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage access errors.
    }
    return 'dark';
  }
}
