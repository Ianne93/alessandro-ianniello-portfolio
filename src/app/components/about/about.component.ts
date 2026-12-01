import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe],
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

        <!-- Asymmetric 2-column: narrative left (wider), highlights right (narrower) -->
        <div class="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <!-- Left: Narrative anchor -->
          <div class="space-y-5 lg:col-span-7">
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
                <span class="sr-only">ETSSS</span>
              }
            </div>
          </div>

          <!-- Right: 2 highlights only, matching rounded-xl panel style -->
          <div class="space-y-4 lg:col-span-5">
            @for (item of profile().highlights.slice(0, 2); track item.title) {
              <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-5">
                <h2 class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {{ item.title }}
                </h2>
                <p class="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {{ item.description }}
                </p>
              </div>
            }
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