import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" class="py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            01 / About Me
          </p>
          <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Enterprise reliability meets full stack craft
          </h1>
        </div>

        <div class="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <!-- Narrative Summary -->
          <div class="space-y-5 lg:col-span-6">
            @for (paragraph of profile.aboutParagraphs; track paragraph) {
              <p class="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {{ paragraph }}
              </p>
            }

            <div class="pt-2 flex flex-wrap gap-3">
              @for (lang of profile.languages; track lang.name) {
                <div
                  class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-800 dark:bg-[#0f1624]"
                >
                  <span class="font-medium text-slate-900 dark:text-slate-100">{{ lang.name }}</span>
                  <span class="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {{ lang.level }}
                  </span>
                </div>
              }
            </div>
          </div>

          <!-- 4 Pillars Grid -->
          <div class="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            @for (item of profile.highlights; track item.title) {
              <div
                class="rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-[#0f1624] dark:hover:border-sky-400/40"
              >
                <div
                  class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400"
                >
                  @switch (item.icon) {
                    @case ('backend') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
                        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
                        <line x1="6" x2="6.01" y1="6" y2="6" />
                        <line x1="6" x2="6.01" y1="18" y2="18" />
                      </svg>
                    }
                    @case ('frontend') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    }
                    @case ('database') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                        <path d="M3 12a9 3 0 0 0 18 0" />
                      </svg>
                    }
                    @case ('agile') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    }
                  }
                </div>
                <h2 class="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {{ item.title }}
                </h2>
                <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {{ item.description }}
                </p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly profile = PROFILE_DATA;
}
