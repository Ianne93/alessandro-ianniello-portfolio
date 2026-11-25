import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="border-t border-slate-200/80 bg-white py-8 dark:border-slate-800/80 dark:bg-[#090d16]">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          &copy; {{ currentYear }} {{ profile.name }}. Built with Angular, TypeScript &amp; Tailwind CSS.
        </p>

        <div class="flex items-center gap-5">
          <a
            [href]="profile.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="tap-y inline-flex items-center transition-colors hover:text-sky-600 dark:hover:text-sky-300"
          >
            LinkedIn
          </a>
          <a
            [href]="'mailto:' + profile.email"
            class="tap-y inline-flex items-center transition-colors hover:text-sky-600 dark:hover:text-sky-300"
          >
            Email
          </a>
          <a
            [href]="profile.cvDownloadUrl"
            [attr.download]="profile.cvFileName"
            class="tap-y inline-flex items-center transition-colors hover:text-sky-600 dark:hover:text-sky-300"
          >
            Download CV
          </a>
          <button
            type="button"
            (click)="scrollToTop()"
            class="tap-y cursor-pointer font-semibold text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            Back to top &uarr;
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
