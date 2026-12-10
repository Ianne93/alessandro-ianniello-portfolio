import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  template: `
    <footer
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-6"
    >
      <div
        class="flex w-full flex-col items-center justify-center gap-3 px-4 text-center text-xs text-[var(--text-muted)] sm:flex-row sm:flex-wrap sm:justify-start sm:gap-4 sm:px-6 sm:text-left lg:px-8"
      >
        <p class="min-w-0">
          © {{ currentYear }} {{ profile().name }}.
          {{ profile().allRightsReserved }}
        </p>

        <a
          routerLink="/privacy"
          class="transition-colors hover:text-[var(--accent)]"
        >
          {{ 'FOOTER.PRIVACY' | translate }}
        </a>

        <p class="min-w-0">
          {{ 'FOOTER.NO_VAT' | translate }}
        </p>

        <a
          [href]="linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          class="transition-colors hover:text-[var(--accent)]"
        >
          <img src="assets/linkedin.png" alt="LinkedIn" class="h-7 w-7 object-contain dark:invert transition-all duration-200" />
        </a>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly languageService = inject(LanguageService);
  readonly profile = this.languageService.profile;
  readonly currentYear = new Date().getFullYear();

  // Sostituisci con lo stesso URL LinkedIn usato nella Hero
  readonly linkedinUrl = 'https://www.linkedin.com/in/a-ianniello/';

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
