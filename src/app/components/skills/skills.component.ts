import { Component, signal } from '@angular/core';
import { SKILL_CATEGORIES } from '../../data/cv.data';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills" class="bg-slate-100/50 py-12 sm:py-16 dark:bg-[#0b101b]">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-2xl">
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              03 / Technical Skills
            </p>
            <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Core stack &amp; engineering toolkit
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Technologies and practices applied across enterprise .NET and Angular delivery.
            </p>
          </div>

          <!-- Category Filter Pills -->
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              (click)="selectedCategory.set('all')"
              [attr.aria-pressed]="selectedCategory() === 'all'"
              class="tap-y rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
              [class]="
                selectedCategory() === 'all'
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400/50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
              "
            >
              All
            </button>
            @for (cat of categories; track cat.id) {
              <button
                type="button"
                (click)="selectedCategory.set(cat.id)"
                [attr.aria-pressed]="selectedCategory() === cat.id"
                class="tap-y rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                [class]="
                  selectedCategory() === cat.id
                    ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400/50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
                "
              >
                {{ cat.title.split(' ')[0] }}
              </button>
            }
          </div>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          @for (cat of filteredCategories(); track cat.id) {
            <article
              class="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-[#0f1624] dark:hover:border-sky-400/40"
              [class.md:col-span-2]="cat.id === 'tools' && selectedCategory() === 'all'"
            >
              <div class="flex items-start gap-3.5">
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400"
                >
                  @switch (cat.icon) {
                    @case ('frontend') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <rect width="18" height="14" x="3" y="4" rx="2" />
                        <path d="M8 20h8M12 18v2" />
                      </svg>
                    }
                    @case ('backend') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                      </svg>
                    }
                    @case ('database') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                        <path d="M3 12a9 3 0 0 0 18 0" />
                      </svg>
                    }
                    @case ('cloud') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                      </svg>
                    }
                    @case ('tools') {
                      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                    }
                  }
                </div>
                <div>
                  <h3 class="text-base font-semibold text-slate-900 dark:text-white">
                    {{ cat.title }}
                  </h3>
                  <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {{ cat.subtitle }}
                  </p>
                </div>
              </div>

              <ul class="mt-5 flex flex-wrap gap-2">
                @for (skill of cat.skills; track skill.name) {
                  <li
                    class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-400/50 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-300"
                  >
                    <span>{{ skill.name }}</span>
                    @if (skill.tag) {
                      <span
                        class="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {{ skill.tag }}
                      </span>
                    }
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly categories = SKILL_CATEGORIES;
  readonly selectedCategory = signal<string>('all');

  filteredCategories() {
    const selected = this.selectedCategory();
    if (selected === 'all') {
      return this.categories;
    }
    return this.categories.filter((c) => c.id === selected);
  }
}
