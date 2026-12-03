import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/** Shared section header: the rule covers only the eyebrow and the heading. */
@Component({
  selector: 'app-section-header',
  imports: [TranslatePipe],
  host: { class: 'block max-w-2xl' },
  template: `
    <div class="border-l-2 border-[var(--border-strong)] pl-5 sm:pl-6">
      <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
        {{ eyebrowKey() | translate }}
      </p>
      @if (level() === 1) {
        <h1 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
          {{ titleKey() | translate }}
        </h1>
      } @else {
        <h2 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
          {{ titleKey() | translate }}
        </h2>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly eyebrowKey = input.required<string>();
  readonly titleKey = input.required<string>();
  readonly level = input<1 | 2>(2);
}
