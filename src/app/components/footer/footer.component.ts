import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 py-8 backdrop-blur-xs">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; {{ currentYear }} {{ profile.name }}.
        </p>

        <div class="flex items-center gap-5">          
          <button
            type="button"
            (click)="scrollToTop()"
            class="tap-y ui-control group inline-flex cursor-pointer items-center gap-1 font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            <span>Back to top</span>
            <span class="ui-icon inline-block group-hover:-translate-y-0.5" aria-hidden="true">&uarr;</span>
          </button>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly profile = PROFILE_DATA;
  readonly currentYear = new Date().getFullYear();

  scrollToTop(): void {
    window.scrollTo({ top: 0 });
  }
}
