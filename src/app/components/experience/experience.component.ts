import { Component, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-experience',
  imports: [TranslatePipe],
  template: `
    <section id="experience" class="border-t border-[var(--border-subtle)] bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Header: left-aligned with border -->
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            {{ 'EXPERIENCE.EYEBROW' | translate }}
          </p>
          <h2 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {{ 'EXPERIENCE.TITLE' | translate }}
          </h2>
        </div>

        <!-- Vertical timeline -->
        <div class="space-y-8">
          @for (exp of experiences(); track exp.company) {
            <article class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 sm:p-8">
              <!-- Header: role, company, period -->
              <div class="mb-4">
                <div class="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 class="text-xl font-bold text-[var(--text-primary)]">
                      {{ exp.role }}
                    </h3>
                    <p class="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                      {{ exp.company }}
                    </p>
                  </div>
                  <span class="font-mono text-xs text-[var(--text-muted)]">
                    {{ exp.period }}
                  </span>
                </div>
              </div>

              <!-- Summary -->
              <p class="text-sm leading-6 text-[var(--text-secondary)]">
                {{ exp.summary }}
              </p>

              <!-- Enterprise clients: inline metadata -->
              @if (exp.clients.length > 0) {
                <div class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                  <span class="font-mono font-medium uppercase tracking-wider">
                    {{ 'EXPERIENCE.CLIENTS' | translate }}
                  </span>
                  @for (client of exp.clients; track client) {
                    <span class="font-medium text-[var(--text-secondary)]">{{ client }}</span>
                  }
                </div>
              }

              <!-- Responsibilities: grid, selective visibility -->
              <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">
                @for (resp of exp.responsibilities; track resp; let i = $index) {
                  <li
                    class="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]"
                    [class.hidden]="i >= previewCount && !isExpanded(exp.company)"
                  >
                    <svg
                      class="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{{ resp }}</span>
                  </li>
                }
              </ul>

              <!-- Expand/collapse -->
              @if (exp.responsibilities.length > previewCount) {
                <div class="mt-5 inline-flex gap-5 border-b border-[var(--border-subtle)]">
                  <button
                    type="button"
                    (click)="toggle(exp.company)"
                    [attr.aria-expanded]="isExpanded(exp.company)"
                    class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
                    [class]="
                      isExpanded(exp.company)
                        ? 'border-[var(--accent)] text-[var(--text-primary)]'
                        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    "
                  >
                    {{
                      isExpanded(exp.company)
                        ? ('EXPERIENCE.HIDE' | translate)
                        : ('EXPERIENCE.SHOW_ALL' | translate:{ count: exp.responsibilities.length })
                    }}
                  </button>
                </div>
              }

              <!-- Tech stack: quiet inline monospace list without pill borders -->
              <div class="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <p class="mt-3 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {{ 'EXPERIENCE.STACK' | translate }}
                </p>
                <div class="flex flex-wrap gap-x-3 gap-y-1.5">
                  @for (tech of exp.technologies; track tech) {
                    <span class="font-mono text-xs text-[var(--text-secondary)]">
                      {{ tech }}
                    </span>
                  }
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
  private readonly languageService = inject(LanguageService);
  readonly experiences = this.languageService.experiences;
  readonly previewCount = 4;
  private readonly expandedCompany = signal<string | null>(null);

  isExpanded(company: string): boolean {
    return this.expandedCompany() === company;
  }

  toggle(company: string): void {
    this.expandedCompany.update((activeCompany) =>
      activeCompany === company ? null : company
    );
  }
}
