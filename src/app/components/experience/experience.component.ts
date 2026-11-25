import { Component, signal } from '@angular/core';
import { EXPERIENCE_LIST } from '../../data/cv.data';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience" class="py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            02 / Professional Experience
          </p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Career timeline
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Delivering full stack enterprise modules, API integrations, and production maintenance in Agile teams.
          </p>
        </div>

        <div class="mt-12 space-y-8">
          @for (exp of experiences; track exp.company) {
            <article class="relative pl-6 sm:pl-10">
              <!-- Timeline vertical line -->
              <div
                class="absolute top-2 bottom-2 left-1.5 w-px bg-slate-200 sm:left-3 dark:bg-slate-800"
                aria-hidden="true"
              ></div>
              <!-- Timeline dot -->
              <div
                class="absolute top-2 left-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sky-500 bg-white sm:left-1.5 dark:border-sky-400 dark:bg-[#090d16]"
                aria-hidden="true"
              ></div>

              <div
                class="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800/90 dark:bg-[#0f1624]"
              >
                <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 class="text-xl font-bold text-slate-900 dark:text-white">
                      {{ exp.role }}
                    </h3>
                    <p class="mt-1 text-base font-semibold text-sky-600 dark:text-sky-400">
                      {{ exp.company }}
                    </p>
                  </div>
                  <span
                    class="inline-flex w-fit items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {{ exp.period }}
                  </span>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {{ exp.summary }}
                </p>

                <!-- Enterprise Clients -->
                <div class="mt-5 flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Enterprise Clients:
                  </span>
                  @for (client of exp.clients; track client) {
                    <span
                      class="rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300"
                    >
                      {{ client }}
                    </span>
                  }
                </div>

                <!-- Responsibilities: all stay in the DOM; the rest are visually collapsed -->
                <ul class="mt-6 grid gap-2.5 sm:grid-cols-2">
                  @for (resp of exp.responsibilities; track resp; let i = $index) {
                    <li
                      class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      [class.hidden]="i >= previewCount && !isExpanded(exp.company)"
                    >
                      <svg
                        class="mt-1 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        aria-hidden="true"
                      >
                        <polyline points="9 11 12 14 22 4" />
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                      </svg>
                      <span>{{ resp }}</span>
                    </li>
                  }
                </ul>

                @if (exp.responsibilities.length > previewCount) {
                  <button
                    type="button"
                    (click)="toggle(exp.company)"
                    [attr.aria-expanded]="isExpanded(exp.company)"
                    class="tap-y mt-4 inline-flex items-center text-sm font-semibold text-sky-600 transition-colors hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                  >
                    {{
                      isExpanded(exp.company)
                        ? 'Show fewer responsibilities'
                        : 'Show all ' + exp.responsibilities.length + ' responsibilities'
                    }}
                  </button>
                }

                <!-- Technologies Used -->
                <div class="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                  <p class="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Technologies Used
                  </p>
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of exp.technologies; track tech) {
                      <span
                        class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {{ tech }}
                      </span>
                    }
                  </div>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCE_LIST;
  readonly previewCount = 4;
  private readonly expanded = signal<readonly string[]>([]);

  isExpanded(company: string): boolean {
    return this.expanded().includes(company);
  }

  toggle(company: string): void {
    this.expanded.update((list) =>
      list.includes(company) ? list.filter((c) => c !== company) : [...list, company]
    );
  }
}
