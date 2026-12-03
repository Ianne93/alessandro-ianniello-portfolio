import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionHeaderComponent } from '../section-header/section-header.component';

interface EducationEntry {
  readonly titleKey: string;
  readonly organizationKey?: string;
  readonly detailsKey: string;
  readonly descriptionKey: string;
  readonly tags?: readonly string[];
  readonly inProgress?: boolean;
}

@Component({
  selector: 'app-education',
  imports: [TranslatePipe, SectionHeaderComponent],
  template: `
    <section id="education" class="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-surface)_82%,transparent)] py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 sm:mb-14">
          <app-section-header eyebrowKey="EDUCATION.EYEBROW" titleKey="EDUCATION.TITLE" />
          <p class="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {{ 'EDUCATION.SUBTITLE' | translate }}
          </p>
          <p class="mt-3 max-w-[70ch] text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
            {{ 'EDUCATION.NARRATIVE' | translate }}
          </p>
        </div>

        <div class="border-y border-[var(--border-subtle)]">
          <article class="py-7 sm:py-9">
            <div class="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] lg:gap-14">
              <div class="flex items-start gap-3">
                <svg class="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <div class="min-w-0">
                  <h3 class="text-xl font-bold leading-snug text-[var(--text-primary)]">
                    {{ featuredEntry.titleKey | translate }}
                    @if (featuredEntry.organizationKey) {
                      <span class="text-sm font-semibold text-[var(--text-secondary)]">
                        — {{ featuredEntry.organizationKey | translate }}
                      </span>
                    }
                  </h3>
                  <p class="mt-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                    {{ featuredEntry.detailsKey | translate }}
                  </p>
                </div>
              </div>

              <div>
                <p class="max-w-[70ch] text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
                  {{ featuredEntry.descriptionKey | translate }}
                </p>
                @if (featuredEntry.tags; as tags) {
                  <div class="mt-4 flex flex-wrap gap-2">
                    @for (tag of tags; track tag) {
                      <span class="badge">{{ tag }}</span>
                    }
                  </div>
                }
              </div>
            </div>
          </article>

          <div class="grid divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            @for (entry of secondaryEntries; track entry.titleKey) {
              <article class="py-6 md:px-7 md:first:pl-0 md:last:pr-0">
                <div class="flex items-start gap-3">
                  <svg class="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--text-secondary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  <div class="min-w-0">
                    <h3
                      class="text-base font-bold leading-snug"
                      [class]="entry.inProgress ? 'text-[var(--text-secondary)]' : 'text-[var(--text-primary)]'"
                    >
                      {{ entry.titleKey | translate }}
                      @if (entry.organizationKey) {
                        <span class="text-sm font-semibold text-[var(--text-secondary)]">
                          — {{ entry.organizationKey | translate }}
                        </span>
                      }
                    </h3>
                    <p class="mt-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                      {{ entry.detailsKey | translate }}
                    </p>
                    <p class="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                      {{ entry.descriptionKey | translate }}
                    </p>
                  </div>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  readonly featuredEntry: EducationEntry = {
    titleKey: 'EDUCATION.ACADEMY_TITLE',
    organizationKey: 'EDUCATION.ACADEMY_ORGANIZATION',
    detailsKey: 'EDUCATION.ACADEMY_DETAILS',
    descriptionKey: 'EDUCATION.ACADEMY_DESCRIPTION',
    tags: ['Agile/Scrum'],
  };

  readonly secondaryEntries: readonly EducationEntry[] = [
    {
      titleKey: 'EDUCATION.DIPLOMA_TITLE',
      detailsKey: 'EDUCATION.DIPLOMA_DETAILS',
      descriptionKey: 'EDUCATION.DIPLOMA_DESCRIPTION',
    },
    {
      titleKey: 'EDUCATION.CKAD_TITLE',
      organizationKey: 'EDUCATION.CKAD_ORGANIZATION',
      detailsKey: 'EDUCATION.CKAD_DETAILS',
      descriptionKey: 'EDUCATION.CKAD_DESCRIPTION',
      inProgress: true,
    },
  ];
}