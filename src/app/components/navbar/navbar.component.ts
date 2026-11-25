import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PROFILE_DATA } from '../../data/cv.data';
import { ThemeService } from '../../services/theme.service';

interface NavLink {
  path: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header
      class="sticky top-0 z-50 border-b transition-colors md:backdrop-blur-md"
      [class]="
        isScrolled()
          ? 'border-slate-200/80 bg-white/95 shadow-sm md:bg-white/85 dark:border-slate-800/80 dark:bg-[#090d16]/95 dark:md:bg-[#090d16]/85'
          : 'border-transparent bg-slate-50/95 md:bg-slate-50/70 dark:bg-[#090d16]/95 dark:md:bg-[#090d16]/70'
      "
    >
      <nav
        class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a
          routerLink="/"
          aria-label="Home"
          class="tap-y group flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 font-mono text-xs font-bold text-sky-600 transition-transform duration-200 group-hover:scale-105 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300"
          >
            {{ profile.initials }}
          </span>
          <span class="hidden sm:inline font-semibold">{{ profile.name }}</span>
        </a>

        <!-- Desktop links -->
        <div class="hidden lg:flex items-center gap-1">
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive
              #rla="routerLinkActive"
              [routerLinkActiveOptions]="{ exact: true }"
              ariaCurrentWhenActive="page"
              class="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              [class]="
                rla.isActive
                  ? 'bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
              "
            >
              {{ link.label }}
            </a>
          }
        </div>

        <div class="flex items-center gap-2">
          <!-- Theme Toggle -->
          <button
            type="button"
            (click)="themeService.toggle()"
            [attr.aria-label]="
              themeService.theme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            "
            [attr.aria-pressed]="themeService.theme() === 'dark'"
            class="tap-xy inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-400/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300 cursor-pointer"
          >
            @if (themeService.theme() === 'dark') {
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            } @else {
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          </button>

          <!-- Always-visible Contact entry on phones (CV lives in the menu) -->
          <a
            routerLink="/contact"
            class="tap-y inline-flex items-center rounded-lg bg-sky-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-sky-800 sm:hidden dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            Contact
          </a>

          <a
            [href]="profile.cvDownloadUrl"
            [attr.download]="profile.cvFileName"
            class="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            CV
          </a>

          <!-- Mobile menu button -->
          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="mobile-nav-menu"
            aria-label="Toggle navigation menu"
            class="tap-xy inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 cursor-pointer"
          >
            @if (mobileOpen()) {
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            } @else {
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            }
          </button>
        </div>
      </nav>

      <!-- Mobile menu drawer -->
      @if (mobileOpen()) {
        <div
          id="mobile-nav-menu"
          class="border-t border-slate-200/80 bg-white px-4 py-3 lg:hidden dark:border-slate-800/80 dark:bg-[#090d16]"
        >
          <div class="flex flex-col gap-1">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive
                #mrla="routerLinkActive"
                [routerLinkActiveOptions]="{ exact: true }"
                ariaCurrentWhenActive="page"
                (click)="mobileOpen.set(false)"
                class="tap-y flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                [class]="
                  mrla.isActive
                    ? 'bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                "
              >
                {{ link.label }}
              </a>
            }
            <a
              [href]="profile.cvDownloadUrl"
              [attr.download]="profile.cvFileName"
              (click)="mobileOpen.set(false)"
              class="tap-y mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2.5 text-sm font-semibold text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);
  readonly profile = PROFILE_DATA;

  readonly isScrolled = signal(false);
  readonly mobileOpen = signal(false);

  readonly navLinks: NavLink[] = [
    { path: '/', label: 'Home' },
    { path: '/profile', label: 'Resume' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  // Reading scrollY does not force layout; the signal only notifies when the value changes.
  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 16);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileOpen.set(false);
  }
}
