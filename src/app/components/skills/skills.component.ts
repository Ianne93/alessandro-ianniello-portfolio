import { Component, computed, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-skills',
  imports: [TranslatePipe],
  template: `
    <section id="skills" class="border-t border-[var(--border-subtle)] bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Header: left-aligned with border -->
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            {{ 'SKILLS.EYEBROW' | translate }}
          </p>
          <h2 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {{ 'SKILLS.TITLE' | translate }}
          </h2>
        </div>

        <!-- Minimal category filter -->
        <div
          class="mb-10 flex max-w-full flex-wrap gap-x-5 gap-y-2 border-b border-[var(--border-subtle)]"
          role="group"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            (click)="selectedCategory.set('all')"
            [attr.aria-pressed]="selectedCategory() === 'all'"
            class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
            [class]="
              selectedCategory() === 'all'
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            "
          >
            {{ 'SKILLS.FILTER_ALL' | translate }}
          </button>
          @for (cat of categories(); track cat.id) {
            <button
              type="button"
              (click)="selectedCategory.set(cat.id)"
              [attr.aria-pressed]="selectedCategory() === cat.id"
              class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
              [class]="
                selectedCategory() === cat.id
                  ? 'border-[var(--accent)] text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              "
            >
              {{
                cat.id === 'frontend'
                  ? 'Frontend'
                  : cat.id === 'backend'
                    ? 'Backend'
                    : cat.title.split(' ')[0]
              }}
            </button>
          }
        </div>

        <!-- Compact, uniform category grid -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          @for (cat of filteredCategories(); track cat.id) {
            <article
              class="flex h-full min-h-[17.5rem] flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-5"
            >
              <div class="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-primary)]">
                @switch (cat.icon) {
                  @case ('frontend') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m6.75 7.5-4.5 4.5 4.5 4.5m10.5-9 4.5 4.5-4.5 4.5m-3.75-11.25-3 14.5" />
                    </svg>
                  }
                  @case ('backend') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m6.75 7.5-4.5 4.5 4.5 4.5m10.5-9 4.5 4.5-4.5 4.5m-3.75-11.25-3 14.5" />
                    </svg>
                  }
                  @case ('database') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <ellipse cx="12" cy="5" rx="7.5" ry="3" />
                      <path stroke-linecap="round" d="M4.5 5v6c0 1.65 3.36 3 7.5 3s7.5-1.35 7.5-3V5m-15 6v6c0 1.65 3.36 3 7.5 3s7.5-1.35 7.5-3v-6" />
                    </svg>
                  }
                  @case ('cloud') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 14.25A4.5 4.5 0 0 1 8 7.28 6 6 0 0 1 19.5 9.5a3.75 3.75 0 0 1-3.75 4.75H3.75Zm11.5-5.75L12 11.75m3.25-3.25-3.25-3.25m3.25 3.25H9.5" />
                    </svg>
                  }
                  @case ('tools') {
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21l3.75-3.75-5.83-5.83m-3.75 3.75L7.5 20.25 3.75 16.5l5.83-5.83M15.75 3.75l3 3-4.5 4.5-3-3 4.5-4.5ZM9 9.75l-1.5-1.5-3.75 3.75 1.5 1.5" />
                    </svg>
                  }
                }
              </div>

              <h3 class="text-lg font-bold leading-snug text-[var(--text-primary)]">
                {{ cat.title }}
              </h3>
              <p class="mt-1.5 text-sm leading-5 text-[var(--text-muted)]">
                {{ cat.subtitle }}
              </p>

              <ul class="mt-5 space-y-2">
                @for (skill of cat.skills; track skill.name) {
                  <li class="flex items-start gap-2 text-sm leading-5 text-[var(--text-secondary)]">
                    <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"></span>
                    <span>{{ skill.name }}</span>
                    @if (skill.tag) {
                      <span class="ml-1 font-mono text-xs text-[var(--text-muted)]">{{ skill.tag }}</span>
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
  private readonly languageService = inject(LanguageService);
  readonly categories = this.languageService.skills;
  readonly selectedCategory = signal<string>('all');

  readonly filteredCategories = computed(() => {
    const selected = this.selectedCategory();
    if (selected === 'all') {
      return this.categories();
    }
    return this.categories().filter((c) => c.id === selected);
  });
}