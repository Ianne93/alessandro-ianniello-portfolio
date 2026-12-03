import { Component, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-experience',
  imports: [TranslatePipe, SectionHeaderComponent],
  template: `
    <section id="experience" class="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-surface)_82%,transparent)] py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Header: left-aligned with border -->
        <app-section-header
          class="mb-12 sm:mb-14"
          eyebrowKey="EXPERIENCE.EYEBROW"
          titleKey="EXPERIENCE.TITLE"
        />

        <!-- Card-less editorial experience entry -->
        <div class="space-y-8">
          @for (exp of experiences(); track exp.company) {
            <article class="border-y border-[var(--border-subtle)] py-7 sm:py-9">
              <div class="grid gap-9 lg:grid-cols-[minmax(0,1.8fr)_minmax(15rem,0.7fr)] lg:gap-14">
                <div class="min-w-0">
                  <div>
                    <h3 class="text-xl font-bold text-[var(--text-primary)]">
                      {{ exp.role }}
                    </h3>
                    <p class="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                      {{ exp.company }}
                    </p>
                  </div>

                  <p class="mt-4 max-w-[70ch] text-sm leading-6 text-[var(--text-secondary)]">
                    {{ exp.summary }}
                  </p>

                  <ul class="mt-6 grid gap-3">
                    @for (resp of exp.responsibilities; track resp; let i = $index) {
                      @if (i < previewCount) {
                        <li class="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]">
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
                    }
                  </ul>

                  @if (exp.responsibilities.length > previewCount) {
                    <div
                      class="experience-collapse"
                      [class.is-open]="isExpanded(exp.company)"
                      [attr.aria-hidden]="isExpanded(exp.company) ? null : 'true'"
                    >
                      <div>
                        <ul class="mt-3 grid gap-3">
                          @for (resp of exp.responsibilities; track resp; let i = $index) {
                            @if (i >= previewCount) {
                              <li class="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]">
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
                          }
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="toggle(exp.company)"
                      [attr.aria-expanded]="isExpanded(exp.company)"
                      class="tap-y ui-control mt-4 inline-flex scroll-mt-24 cursor-pointer items-center text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                    >
                      {{
                        isExpanded(exp.company)
                          ? ('EXPERIENCE.HIDE' | translate)
                          : ('EXPERIENCE.SHOW_ALL' | translate:{ count: exp.responsibilities.length })
                      }}
                    </button>
                  }
                </div>

                <aside class="space-y-8" aria-label="{{ exp.company }}">
                  @if (exp.clients.length > 0) {
                    <div>
                      <p class="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                        {{ 'EXPERIENCE.CLIENTS' | translate }}
                      </p>
                      <div class="mt-3 flex flex-wrap gap-2">
                        @for (client of exp.clients; track client) {
                          <span class="badge">{{ client }}</span>
                        }
                      </div>
                    </div>
                  }

                  <div>
                    <p class="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      {{ 'EXPERIENCE.STACK' | translate }}
                    </p>
                    <div class="mt-3 flex flex-wrap gap-2">
                      @for (tech of exp.technologies; track tech) {
                        <span class="badge">{{ tech }}</span>
                      }
                    </div>
                  </div>
                </aside>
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
