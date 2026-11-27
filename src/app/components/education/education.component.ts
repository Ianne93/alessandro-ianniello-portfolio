import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-education',
  imports: [TranslatePipe],
  template: `
    <section id="education" class="border-t border-[var(--border-subtle)] bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            {{ 'EDUCATION.EYEBROW' | translate }}
          </p>
          <h2 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {{ 'EDUCATION.TITLE' | translate }}
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {{ 'EDUCATION.SUBTITLE' | translate }}
          </p>
        </div>

        <div class="card-row">
          @for (item of educationItems(); track item.institution + item.title) {
            <article
              class="flex w-[82vw] max-w-[21rem] shrink-0 snap-start flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 transition-colors duration-[140ms] hover:border-[var(--border-strong)] sm:w-[22rem]"
            >
              <div>
                <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {{ item.typeLabel }}
                </p>

                <h3 class="mt-3 text-base font-bold text-[var(--text-primary)]">
                  {{ item.title }}
                </h3>
              </div>

              <p class="mt-3 flex items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
                <svg class="h-4 w-4 shrink-0 text-[var(--text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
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
  private readonly languageService = inject(LanguageService);
  readonly educationItems = this.languageService.education;
}