import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { DownloadCvComponent } from '../downloadCV/download-cv.component';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe, DownloadCvComponent],
  template: `
    <section id="about" class="bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Section header: minimal, left-anchored -->
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            {{ 'ABOUT.EYEBROW' | translate }}
          </p>
          <h1 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {{ 'ABOUT.TITLE' | translate }}
          </h1>
        </div>

        <!-- Full-width narrative, aligned with the other profile sections -->
        <div class="w-full">
          <div class="space-y-5">
            @for (paragraph of profile().aboutParagraphs; track paragraph) {
              <p class="text-base leading-7 text-[var(--text-secondary)]">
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