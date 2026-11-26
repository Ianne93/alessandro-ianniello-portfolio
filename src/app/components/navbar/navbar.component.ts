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
      class="sticky top-0 z-50 border-b bg-[var(--bg-canvas)]/90 backdrop-blur-sm transition-colors duration-[140ms]"
      [class]="isScrolled() ? 'border-[var(--border-subtle)]' : 'border-transparent'"
    >
      <nav
        class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a
          routerLink="/"
          aria-label="Home"
          class="tap-y ui-control group inline-flex items-center gap-2.5 rounded-sm text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs font-bold text-[var(--text-primary)] transition-colors duration-[140ms] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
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
              class="ui-control rounded-sm px-3 py-2 text-sm font-medium"
              [class]="
                rla.isActive
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]'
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
            class="tap-xy ui-control inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
            class="tap-y ui-control inline-flex items-center rounded-sm bg-[var(--accent)] px-3 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] sm:hidden"
          >
            Contact
          </a>

          <a
            [href]="profile.cvDownloadUrl"
            [attr.download]="profile.cvFileName"
            class="ui-control group hidden sm:inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <svg class="ui-icon h-3.5 w-3.5 group-hover:translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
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
            class="tap-xy ui-control inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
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
          class="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 lg:hidden"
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
                class="tap-y ui-control flex items-center rounded-sm px-3 py-2.5 text-sm font-medium"
                [class]="
                  mrla.isActive
                    ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]'
                "
              >
                {{ link.label }}
              </a>
            }
            <a
              [href]="profile.cvDownloadUrl"
              [attr.download]="profile.cvFileName"
              (click)="mobileOpen.set(false)"
              class="tap-y ui-control mt-2 inline-flex items-center justify-center gap-2 rounded-sm border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-2.5 text-sm font-semibold text-[var(--accent)]"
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
