import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

import {
  PROFILE_DATA,
  SKILL_CATEGORIES,
  EXPERIENCE_LIST,
  PROJECTS_LIST,
  EDUCATION_LIST,
} from '../data/cv_data_en';

import {
  PROFILE_DATA_IT,
  SKILL_CATEGORIES_IT,
  EXPERIENCE_LIST_IT,
  PROJECTS_LIST_IT,
  EDUCATION_LIST_IT,
} from '../data/cv_data_it'; 

export type AppLang = 'en' | 'it';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private translate = inject(TranslateService);
  private platformId = inject(PLATFORM_ID);

  // Stato reattivo della lingua corrente
  currentLang = signal<AppLang>('en');

  // Dati del CV che cambiano automaticamente al variare di currentLang
  profile = computed(() =>
    this.currentLang() === 'it' ? PROFILE_DATA_IT : PROFILE_DATA
  );

  skills = computed(() =>
    this.currentLang() === 'it' ? SKILL_CATEGORIES_IT : SKILL_CATEGORIES
  );

  experiences = computed(() =>
    this.currentLang() === 'it' ? EXPERIENCE_LIST_IT : EXPERIENCE_LIST
  );

  projects = computed(() =>
    this.currentLang() === 'it' ? PROJECTS_LIST_IT : PROJECTS_LIST
  );

  education = computed(() =>
    this.currentLang() === 'it' ? EDUCATION_LIST_IT : EDUCATION_LIST
  );

  constructor() {
    // Leggiamo localStorage solo se siamo nel browser (evita errori con SSR/Hydration)
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem('lang') as AppLang | null;
      if (savedLang === 'it' || savedLang === 'en') {
        this.setLanguage(savedLang);
        return;
      }
    }
    this.setLanguage('en');
  }

  setLanguage(lang: AppLang): void {
    this.currentLang.set(lang);
    this.translate.use(lang);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
      document.documentElement.lang = lang;
    }
  }
}