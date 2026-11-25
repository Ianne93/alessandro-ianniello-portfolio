import { Component } from '@angular/core';
import { EDUCATION_LIST } from '../../data/cv.data';

@Component({
  selector: 'app-education',
  template: `
    <section id="education" class="py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            05 / Education &amp; Training
          </p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academies, courses &amp; qualifications
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Continuous technical training across .NET, Angular, Java, and cloud-native fundamentals.
          </p>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          @for (item of educationItems; track item.institution + item.title) {
            <article
              class="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-[#0f1624] dark:hover:border-sky-400/40"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="inline-flex rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    [class]="
                      item.type === 'certification'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'
                        : item.type === 'diploma'
                          ? 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300'
                          : 'bg-sky-500/10 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300'
                    "
                  >
                    {{ item.typeLabel }}
                  </span>
                </div>

                <h3 class="mt-3.5 text-base font-bold text-slate-900 dark:text-white">
                  {{ item.title }}
                </h3>
              </div>

              <p class="mt-3 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <svg class="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <span>{{ item.institution }}</span>
              </p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  readonly educationItems = EDUCATION_LIST;
}
