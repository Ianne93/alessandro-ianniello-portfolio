import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { DownloadCvComponent } from '../downloadCV/download-cv.component';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-about',
  imports: [DownloadCvComponent, SectionHeaderComponent],
  template: `
    <section id="about" class="scroll-mt-24 bg-[color-mix(in_srgb,var(--bg-canvas)_82%,transparent)] py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Section header: minimal, left-anchored -->
        <app-section-header
          class="mb-12 sm:mb-14"
          eyebrowKey="ABOUT.EYEBROW"
          titleKey="ABOUT.TITLE"
          [level]="1"
        />

        <!-- Full-width narrative, aligned with the other profile sections -->
        <div class="w-full">
          <div class="space-y-5">
            @for (paragraph of profile().aboutParagraphs; track paragraph) {
              <p class="max-w-[70ch] text-base leading-7 text-[var(--text-secondary)]">
                {{ paragraph }}
              </p>
            }

            <!-- Languages: minimal inline list, metadata tier -->
            <div class="mt-8 flex flex-wrap gap-4 border-t border-[var(--border-subtle)] pt-4">
              @for (lang of profile().languages; track lang.name) {
                <span class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {{ lang.name }} <span class="font-mono text-[var(--text-secondary)]">{{ lang.level }}</span>
                </span>
              }
              <app-download-cv class="about-cv-action" />
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  private readonly languageService = inject(LanguageService);
  readonly profile = this.languageService.profile;
}