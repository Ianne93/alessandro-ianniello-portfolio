import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { AppLang, CV_DATA, DEFAULT_LANG, SUPPORTED_LANGS } from '../data/cv_data';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly storageKey = 'lang';

  readonly currentLang = signal<AppLang>(DEFAULT_LANG);

  private readonly data = computed(() => CV_DATA[this.currentLang()]);
  readonly profile = computed(() => this.data().profile);
  readonly skills = computed(() => this.data().skills);
  readonly experiences = computed(() => this.data().experiences);
  readonly projects = computed(() => this.data().projects);
  readonly education = computed(() => this.data().education);

  constructor() {
    this.translate.setFallbackLang(DEFAULT_LANG); // v17+; nelle versioni precedenti: setDefaultLang
    this.apply(this.detectLanguage());
  }

  /** Scelta esplicita dell'utente: viene ricordata. */
  setLanguage(lang: AppLang): void {
    this.apply(lang);
    this.store(lang);
  }

  /** Applica la lingua senza salvarla. */
  private apply(lang: AppLang): void {
    this.currentLang.set(lang);
    this.translate.use(lang);
    if (this.isBrowser) {
      document.documentElement.lang = lang;
    }
  }

  private detectLanguage(): AppLang {
    if (!this.isBrowser) return DEFAULT_LANG;

    const saved = this.read();
    if (this.isSupported(saved)) return saved;

    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const l of preferred) {
      const code = l?.slice(0, 2).toLowerCase();
      if (this.isSupported(code)) return code;
    }
    return DEFAULT_LANG;
  }

  private isSupported(lang: string | null | undefined): lang is AppLang {
    return !!lang && (SUPPORTED_LANGS as string[]).includes(lang);
  }

  private read(): string | null {
    try { return localStorage.getItem(this.storageKey); } catch { return null; }
  }

  private store(lang: AppLang): void {
    if (!this.isBrowser) return;
    try { localStorage.setItem(this.storageKey, lang); } catch { /* storage non disponibile */ }
  }
}