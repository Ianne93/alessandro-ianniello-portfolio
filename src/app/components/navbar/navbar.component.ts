import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';
import { TranslatePipe } from '@ngx-translate/core';

interface NavLink {
  path: string;
  labelKey: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <!-- Pillola superiore: solo navigazione -->
    <div class="nav-container">
      <nav class="navbar" aria-label="Primary navigation">
        <div
          class="nav-background"
          [class.scrolled]="isScrolled()"
          [class.dark]="themeService.theme() === 'dark'"
        >
          <ul class="nav-list">
            @for (link of navLinks; track link.path) {
              <li
                class="nav-item"
                routerLinkActive="active"
                #rla="routerLinkActive"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
              >
                <a
                  [routerLink]="link.path"
                  [attr.aria-current]="rla.isActive ? 'page' : null"
                >{{ link.labelKey | translate }}</a>
              </li>
            }
          </ul>
        </div>
      </nav>
    </div>

    <!-- Pillola flottante in basso a sinistra: Torna su (appare allo scroll) -->
    @if (isScrolled()) {
      <button
        type="button"
        class="floating-controls floating-top-btn"
        [class.scrolled]="isScrolled()"
        [class.dark]="themeService.theme() === 'dark'"
        (click)="scrollToTop()"
        [attr.aria-label]="'FOOTER.BACK_TO_TOP' | translate"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="control-icon"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
        </svg>
      </button>
    }

    <!-- Pillola flottante in basso a destra: tema + lingua -->
    <div
      class="floating-controls"
      [class.scrolled]="isScrolled()"
      [class.dark]="themeService.theme() === 'dark'"
      role="region"
      aria-label="Theme and language settings"
    >
      <!-- Pulsante Tema -->
      <button
        type="button"
        class="control-btn"
        (click)="themeService.toggle()"
        [attr.aria-label]="
          themeService.theme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
        "
        [attr.aria-pressed]="themeService.theme() === 'dark'"
      >
        @if (themeService.theme() === 'dark') {
          <svg class="control-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        } @else {
          <svg class="control-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        }
      </button>

      <span class="control-divider" aria-hidden="true"></span>

      <!-- Pulsante Lingua -->
      <button
        type="button"
        class="control-btn lang-btn"
        (click)="toggleLanguage()"
        [attr.aria-label]="
          languageService.currentLang() === 'it' ? 'Switch to English' : 'Passa all\\'italiano'
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="control-icon"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802"
          />
        </svg>
        <span class="lang-code">{{ languageService.currentLang().toUpperCase() }}</span>
      </button>
    </div>
  `,
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);
  readonly languageService = inject(LanguageService);

  readonly isScrolled = signal(false);

  readonly navLinks: NavLink[] = [
    { path: '/', labelKey: 'NAV.HOME' },
    { path: '/profile', labelKey: 'NAV.RESUME' },
    { path: '/projects', labelKey: 'NAV.PROJECTS' },
    { path: '/contact', labelKey: 'NAV.CONTACT' },
  ];

  toggleLanguage(): void {
    const nextLang = this.languageService.currentLang() === 'it' ? 'en' : 'it';
    this.languageService.setLanguage(nextLang);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollPosition =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    this.isScrolled.set(scrollPosition > 16);
  }
}