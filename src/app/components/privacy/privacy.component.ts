import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-privacy',
  imports: [TranslatePipe],
  template: `
    <section class="bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p
            class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]"
          >
            {{ 'PRIVACY.EYEBROW' | translate }}
          </p>
          <h1
            class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            {{ 'PRIVACY.TITLE' | translate }}
          </h1>
          <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {{ 'PRIVACY.UPDATED' | translate }}
          </p>
        </div>

        <div class="max-w-3xl space-y-10">
          <p class="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {{ 'PRIVACY.INTRO' | translate }}
          </p>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.CONTROLLER_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.CONTROLLER_TEXT' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.DATA_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.DATA_TEXT' | translate }}
            </p>
            <ul
              class="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              <li>{{ 'PRIVACY.DATA_ITEM_NAME' | translate }}</li>
              <li>{{ 'PRIVACY.DATA_ITEM_EMAIL' | translate }}</li>
              <li>{{ 'PRIVACY.DATA_ITEM_MESSAGE' | translate }}</li>
            </ul>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.DATA_NOTE' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.PURPOSE_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.PURPOSE_TEXT' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.RECIPIENTS_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.RECIPIENTS_TEXT' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.RETENTION_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.RETENTION_TEXT' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.STORAGE_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.STORAGE_TEXT' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.TRACKING_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.TRACKING_TEXT' | translate }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {{ 'PRIVACY.RIGHTS_TITLE' | translate }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.RIGHTS_TEXT' | translate }}
            </p>
            <ul
              class="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              <li>{{ 'PRIVACY.RIGHTS_ITEM_ACCESS' | translate }}</li>
              <li>{{ 'PRIVACY.RIGHTS_ITEM_RECTIFY' | translate }}</li>
              <li>{{ 'PRIVACY.RIGHTS_ITEM_ERASE' | translate }}</li>
              <li>{{ 'PRIVACY.RIGHTS_ITEM_RESTRICT' | translate }}</li>
              <li>{{ 'PRIVACY.RIGHTS_ITEM_PORTABILITY' | translate }}</li>
              <li>{{ 'PRIVACY.RIGHTS_ITEM_OBJECT' | translate }}</li>
            </ul>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.RIGHTS_CONTACT' | translate }}
            </p>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {{ 'PRIVACY.RIGHTS_COMPLAINT' | translate }}
            </p>
          </section>
        </div>
      </div>
    </section>
  `,
})
export class PrivacyComponent {}
