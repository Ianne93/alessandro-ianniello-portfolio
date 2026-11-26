import { Component, signal } from '@angular/core';
import { SKILL_CATEGORIES } from '../../data/cv.data';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills" class="border-t border-[var(--border-subtle)] bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Header: left-aligned with border -->
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            Technical Stack
          </p>
          <h2 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Core competencies
          </h2>
        </div>

        <!-- Minimal category filter: metadata tier, hidden on small screens -->
        <div class="mb-10 hidden gap-2 sm:flex" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            (click)="selectedCategory.set('all')"
            [attr.aria-pressed]="selectedCategory() === 'all'"
            class="tap-y ui-control cursor-pointer rounded-sm border px-2.5 py-1 text-xs font-medium"
            [class]="
              selectedCategory() === 'all'
                ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            "
          >
            All
          </button>
          @for (cat of categories; track cat.id) {
            <button
              type="button"
              (click)="selectedCategory.set(cat.id)"
              [attr.aria-pressed]="selectedCategory() === cat.id"
              class="tap-y ui-control cursor-pointer rounded-sm border px-2.5 py-1 text-xs font-medium"
              [class]="
                selectedCategory() === cat.id
                  ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              "
            >
              {{ cat.title.split(' ')[0] }}
            </button>
          }
        </div>

        <!-- Horizontal scrollable row of uniform cards -->
        <div class="card-row">
          @for (cat of filteredCategories(); track cat.id) {
            <article
              class="flex w-[82vw] max-w-[21rem] shrink-0 snap-start flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 sm:w-[22rem]"
            >
              <h3 class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
                {{ cat.title }}
              </h3>
              <p class="mt-1.5 text-s text-[var(--text-muted)]">
                {{ cat.subtitle }}
              </p>

              <ul class="mt-5 flex flex-wrap gap-2">
                @for (skill of cat.skills; track skill.name) {
                  <li
                    class="inline-flex items-center gap-1.5 rounded-sm bg-[var(--bg-surface-2)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                  >
                    <span class="font-medium">{{ skill.name }}</span>
                    @if (skill.tag) {
                      <span class="font-mono text-[var(--text-muted)]">{{ skill.tag }}</span>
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
