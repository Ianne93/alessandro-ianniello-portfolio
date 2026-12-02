import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';
import { ContrastTone, detectBackgroundContrast } from '../../utils/adaptive-contrast';

interface NavLink {
  readonly path: string;
  readonly labelKey: string;
}

const NAV_LINKS: readonly NavLink[] = [
  { path: '/', labelKey: 'NAV.HOME' },
  { path: '/profile', labelKey: 'NAV.ABOUT' },
  { path: '/projects', labelKey: 'NAV.PROJECTS' },
  { path: '/contact', labelKey: 'NAV.CONTACT' },
];

const SCROLL_THRESHOLD = 10;
const MENU_TRANSITION_MS = 210;
const MENU_PANEL_GAP_PX = 8;

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, TranslatePipe, NgTemplateOutlet],
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <header
      #navRoot
      class="nav-pill fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-5xl rounded-full md:top-0 md:left-0 md:translate-x-0 md:w-full md:max-w-none md:rounded-none md:border-x-0 md:border-t-0 md:border-b md:pt-[env(safe-area-inset-top)] z-50 border bg-white/10 dark:bg-white/5 backdrop-blur-xl backdrop-saturate-150 border-white/40 dark:border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] md:shadow-[0_8px_32px_rgba(0,0,0,0.12)] md:dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-[background-color,border-color,box-shadow] duration-200 [@supports_not_(backdrop-filter:blur(1px))]:bg-white/95 dark:[@supports_not_(backdrop-filter:blur(1px))]:bg-slate-900/95"
      [class]="headerDynamicClasses()"
      [class.mobile-menu-open]="menuOpen()"
    >
      <nav aria-label="Primary navigation" class="px-4 py-2 md:max-w-none md:px-6 lg:px-8">
        <div
          class="flex items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-3 lg:gap-4"
        >
          <a
            routerLink="/"
            aria-label="Home"
            class="flex items-center gap-2 shrink-0 md:justify-self-start"
          >
            <img
              [src]="logoSrc()"
              alt="Alessandro Ianniello"
              class="h-8 md:h-9 w-auto object-contain"
              (error)="onLogoError($event)"
            />
          </a>

          <ul
            class="hidden md:flex md:justify-self-center items-center justify-center gap-1 lg:gap-2"
          >
            @for (link of navLinks; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  routerLinkActive="bg-blue-600/10 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300 font-medium"
                  #rla="routerLinkActive"
                  [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                  [attr.aria-current]="rla.isActive ? 'page' : null"
                  class="nav-adaptive-text rounded-full px-3 py-1.5 text-xs lg:text-sm font-semibold transition-[background-color,color] duration-150 hover:bg-slate-900/5 dark:hover:bg-white/10"
                >
                  {{ link.labelKey | translate }}
                </a>
              </li>
            }
          </ul>

          <div
            class="hidden md:flex md:justify-self-end shrink-0 items-center gap-2"
            role="region"
            aria-label="Theme and language settings"
          >
            <button
              type="button"
              class="nav-adaptive-text inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 hover:text-[var(--accent)]"
              (click)="themeService.toggle()"
              [attr.aria-label]="themeAriaLabel()"
              [attr.aria-pressed]="isDark()"
            >
              <ng-container *ngTemplateOutlet="themeIcon" />
            </button>

            <button
              type="button"
              class="nav-adaptive-text inline-flex h-8 items-center gap-1 rounded-full px-2 text-xs font-bold transition-colors duration-150 hover:text-[var(--accent)]"
              (click)="toggleLanguage()"
              [attr.aria-label]="langAriaLabel()"
            >
              <span class="leading-none">{{ currentLangUpper() }}</span>
            </button>
          </div>

          <div class="flex items-center gap-2 md:hidden">
            <button
              type="button"
              [class]="mobileBtnClass"
              (click)="themeService.toggle()"
              [attr.aria-label]="themeAriaLabel()"
              [attr.aria-pressed]="isDark()"
            >
              <ng-container *ngTemplateOutlet="themeIcon" />
            </button>

            <button
              type="button"
              [class]="mobileBtnClass"
              (click)="toggleLanguage()"
              [attr.aria-label]="langAriaLabel()"
            >
              <span class="text-xs font-bold leading-none">{{ currentLangUpper() }}</span>
            </button>

            <button
              type="button"
              [class]="mobileBtnClass"
              (click)="toggleMenu()"
              [attr.aria-expanded]="menuOpen()"
              [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
            >
              <svg
                class="h-4 w-4 transition-[transform,opacity] duration-150"
                [class.opacity-0]="menuOpen()"
                [class.rotate-90]="menuOpen()"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg
                class="absolute h-4 w-4 transition-[transform,opacity] duration-150"
                [class.opacity-0]="!menuOpen()"
                [class.-rotate-90]="!menuOpen()"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>

    <nav
      #navDrawer
      aria-label="Mobile navigation"
      class="nav-drawer fixed left-1/2 z-40 grid w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-3xl border border-white/40 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-xl backdrop-saturate-150 transition-[grid-template-rows,opacity,background-color,border-color,box-shadow] duration-200 ease-out dark:border-white/15 dark:bg-white/5 dark:shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] md:hidden [@supports_not_(backdrop-filter:blur(1px))]:bg-white/95 dark:[@supports_not_(backdrop-filter:blur(1px))]:bg-slate-900/95"
      [class]="drawerDynamicClasses()"
      [class.grid-rows-[0fr]]="!menuOpen()"
      [class.grid-rows-[1fr]]="menuOpen()"
      [class.opacity-0]="!menuOpen()"
      [class.opacity-100]="menuOpen()"
      [class.pointer-events-none]="!menuOpen()"
      [style.top.px]="menuTop()"
    >
      <div
        class="min-h-0 overflow-hidden p-2 transition-opacity duration-150"
        [class.opacity-0]="!menuOpen()"
        [class.opacity-100]="menuOpen()"
      >
        <ul class="flex flex-col gap-1">
          @for (link of navLinks; track link.path) {
            <li>
              <a
                [routerLink]="link.path"
                routerLinkActive="bg-blue-600/10 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300 font-medium"
                #rlaMobile="routerLinkActive"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                [attr.aria-current]="rlaMobile.isActive ? 'page' : null"
                class="nav-adaptive-text flex min-h-[44px] items-center rounded-full px-4 text-sm font-semibold transition-[background-color,color] duration-150 hover:bg-slate-900/5 dark:hover:bg-white/10"
              >
                {{ link.labelKey | translate }}
              </a>
            </li>
          }
        </ul>
      </div>
    </nav>

    <ng-template #themeIcon>
      @if (isDark()) {
        <svg
          class="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
          />
        </svg>
      } @else {
        <svg
          class="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      }
    </ng-template>

    @if (scrolled()) {
      <button
        #topBtn
        type="button"
        class="floating-top-btn fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-6 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border bg-transparent transition-colors duration-150"
        [class]="'contrast-' + btnTone()"
        (click)="scrollToTop()"
        [attr.aria-label]="'FOOTER.BACK_TO_TOP' | translate"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="h-4 w-4"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"
          />
        </svg>
      </button>
    }
  `,
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  readonly themeService = inject(ThemeService);
  readonly languageService = inject(LanguageService);

  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly navRoot = viewChild<ElementRef<HTMLElement>>('navRoot');
  readonly navDrawer = viewChild<ElementRef<HTMLElement>>('navDrawer');
  readonly topBtn = viewChild<ElementRef<HTMLElement>>('topBtn');

  readonly navLinks = NAV_LINKS;
  readonly mobileBtnClass =
    "relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 dark:bg-white/10 border border-white/40 dark:border-white/15 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] text-[var(--text-primary)] hover:bg-white/25 dark:hover:bg-white/20 active:scale-95 transition-[background-color,transform,color] duration-150 before:absolute before:-inset-1 before:content-['']";

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly contrastTone = signal<ContrastTone>('light');
  readonly drawerTone = signal<ContrastTone>('light');
  readonly btnTone = signal<ContrastTone>('light');
  readonly menuTop = signal(0);

  readonly isDark = computed(() => this.themeService.theme() === 'dark');
  readonly logoSrc = computed(() =>
    this.isDark() ? '/assets/widemarkLIGHT.png' : '/assets/widemarkDARK.png',
  );
  readonly currentLangUpper = computed(() => this.languageService.currentLang().toUpperCase());
  readonly themeAriaLabel = computed(() =>
    this.isDark() ? 'Switch to light mode' : 'Switch to dark mode',
  );
  readonly langAriaLabel = computed(() =>
    this.languageService.currentLang() === 'it' ? 'Switch to English' : "Passa all'italiano",
  );
  readonly headerDynamicClasses = computed(() => `contrast-${this.contrastTone()}`);
  readonly drawerDynamicClasses = computed(() => `contrast-${this.drawerTone()}`);

  private scrollRafId: number | null = null;
  private contrastRafId: number | null = null;
  private menuTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      this.themeService.theme();
      this.scheduleContrastUpdate();
    });

    effect(() => {
      if (this.scrolled()) {
        this.scheduleContrastUpdate();
      }
    });

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.menuOpen.set(false);
        this.scheduleContrastUpdate();
      });

    this.destroyRef.onDestroy(() => this.clearPendingTimers());
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    const onViewportChange = () => {
      if (this.scrollRafId !== null) return;
      this.scrollRafId = requestAnimationFrame(() => {
        this.scrollRafId = null;
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        this.scrolled.set(y > SCROLL_THRESHOLD);
        this.updateContrast();
      });
    };

    window.addEventListener('scroll', onViewportChange, { passive: true });
    window.addEventListener('resize', onViewportChange, { passive: true });

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.scheduleContrastUpdate();

    if (this.isBrowser) {
      if (this.menuTimeoutId !== null) clearTimeout(this.menuTimeoutId);
      this.menuTimeoutId = setTimeout(() => {
        this.menuTimeoutId = null;
        this.updateContrast();
      }, MENU_TRANSITION_MS);
    }
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleLanguage(): void {
    const nextLang = this.languageService.currentLang() === 'it' ? 'en' : 'it';
    this.languageService.setLanguage(nextLang);
  }

  scrollToTop(): void {
    if (this.isBrowser) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  onLogoError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    console.error('Widemark image not found:', img?.src);
  }

  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node;
    const insideHeader = this.navRoot()?.nativeElement.contains(target);
    const insideDrawer = this.navDrawer()?.nativeElement.contains(target);

    if (this.menuOpen() && !insideHeader && !insideDrawer) {
      this.menuOpen.set(false);
    }
  }

  private scheduleContrastUpdate(): void {
    if (!this.isBrowser) return;
    if (this.contrastRafId !== null) cancelAnimationFrame(this.contrastRafId);
    this.contrastRafId = requestAnimationFrame(() => {
      this.contrastRafId = null;
      this.updateContrast();
    });
  }

  private updateContrast(): void {
    const navEl = this.navRoot()?.nativeElement;
    if (navEl) {
      this.contrastTone.set(detectBackgroundContrast(navEl));
      this.menuTop.set(navEl.getBoundingClientRect().bottom + MENU_PANEL_GAP_PX);
    }

    const drawerEl = this.navDrawer()?.nativeElement;
    if (this.isDark()) {
      if (drawerEl) this.drawerTone.set(detectBackgroundContrast(drawerEl));
    } else {
      this.drawerTone.set('light');
    }

    const btnEl = this.topBtn()?.nativeElement;
    if (btnEl) this.btnTone.set(detectBackgroundContrast(btnEl));
  }

  private clearPendingTimers(): void {
    if (this.scrollRafId !== null) cancelAnimationFrame(this.scrollRafId);
    if (this.contrastRafId !== null) cancelAnimationFrame(this.contrastRafId);
    if (this.menuTimeoutId !== null) clearTimeout(this.menuTimeoutId);
  }
}