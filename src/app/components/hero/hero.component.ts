import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  imports: [TranslatePipe],
  template: `
    <section
      id="top"
      class="flex flex-1 items-center bg-transparent pt-24 pb-[clamp(2.5rem,5vw,5.5rem)]"
    >
      <div class="mx-auto w-full max-w-[min(80rem,92vw)] px-2 sm:px-4 lg:px-6">
        <div class="grid items-center gap-[clamp(2rem,4vw,5rem)] lg:grid-cols-12">
          <!-- LEFT: Profile photo -->
          <div class="min-w-0 lg:col-span-5">
            <article
              class="mx-auto max-w-md overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 lg:mx-0 lg:max-w-none"
            >
              <div
                class="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-2)] lg:aspect-[4/5]"
              >
                <img
                  src="assets/profile-photo.jpg"
                  alt="Alessandro Ianniello"
                  loading="eager"
                  decoding="async"
                  class="h-full w-full object-cover object-center"
                />
              </div>
            </article>
          </div>

          <!-- RIGHT: Introduction, Download CV / Projects CTAs, Contact & LinkedIn -->
          <div class="min-w-0 lg:col-span-7">
            <h1
              class="mt-auto text-[clamp(2.25rem,4.5vw,4.5rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              {{ profile().name }}
            </h1>

            <p
              class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]"
            >
              {{ profile().roleTitle }}
            </p>

            <p
              class="mt-6 max-w-2xl text-[clamp(1rem,1.25vw,1.25rem)] leading-relaxed text-[var(--text-secondary)]"
            >
              {{ profile().homeParagraphs[0] }}
            </p>

            <div class="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                [href]="profile().cvDownloadUrl"
                [attr.download]="profile().cvFileName"
                class="tap-y ui-control inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.8"
                  stroke="currentColor"
                  class="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                <span>{{ 'HERO.DOWNLOAD_CV' | translate }}</span>
              </a>

              <a
                [href]="profile().linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="tap-y ui-control group inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <svg
                  class="size-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                  />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  private readonly languageService = inject(LanguageService);
  readonly profile = this.languageService.profile;
}