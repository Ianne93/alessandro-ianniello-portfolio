import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { TypewriterComponent } from '../typewriter/typewriter.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { DownloadCvComponent } from '../downloadCV/download-cv.component';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, NgOptimizedImage, RouterLink, TypewriterComponent, DownloadCvComponent],
  template: `
    <section
      id="top"
      aria-labelledby="hero-title"
      class="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-transparent pt-28 pb-12 lg:pt-24 lg:pb-8"
    >
      <div
        class="mx-auto w-full max-w-[min(80rem,92vw)] px-2 sm:px-4 lg:max-w-[min(100rem,94vw)] lg:px-8"
      >
        <div
          class="grid items-center gap-7 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[clamp(2rem,4vw,5rem)]"
        >
          <!-- Text content -->
          <div
            class="relative z-10 order-2 min-w-0 text-center lg:order-1 lg:max-w-[56rem] lg:text-left"
          >
            <h1
              id="hero-title"
              class="min-h-[3.2em] text-[clamp(2rem,4.8vw,4.25rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] lg:text-[clamp(2.5rem,3.6vw,4rem)]"
            >
              <app-typewriter [lines]="typewriterLines()" />
              <span class="sr-only">{{ profile().roleTitle }}</span>
            </h1>

            @for (paragraph of profile().homeParagraphs; track paragraph) {
              <p
                class="mx-auto mt-5 max-w-2xl text-[clamp(0.95rem,1.2vw,1.15rem)] leading-relaxed text-[var(--text-secondary)] lg:mx-0 lg:max-w-[48rem]"
              >
                {{ paragraph }}
              </p>
            }

            <!-- Actions -->
            <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <a routerLink="/projects" [class]="primaryBtn">
                <svg
                  [class]="iconClass"
                  [attr.stroke-width]="1.8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5 12h14M13 6l6 6-6 6"
                  />
                </svg>
                <span>{{ 'HERO.VIEW_PROJECTS' | translate }}</span>
              </a>

              <app-download-cv class="hero-cv-action" />
            </div>

            <div class="mt-5 text-center lg:text-left">
              <a
                routerLink="/contact"
                class="text-sm font-medium text-[var(--text-secondary)] underline hover:text-[var(--accent)]"
              >
                {{ 'HERO.OR_WRITE_ME' | translate }} →
              </a>
            </div>
          </div>

          <!-- Hero image -->
          <figure
            class="relative order-1 mx-auto flex w-full max-w-[31rem] items-end justify-center lg:order-2 lg:-translate-y-4 lg:max-w-[42rem] lg:items-center lg:justify-self-end"
          >
            <img
              ngSrc="assets/profile-photo2.png"
              [alt]="profile().name"
              width="800"
              height="1000"
              priority
              class="relative z-10 max-h-[43svh] w-auto max-w-full object-contain object-bottom sm:max-h-[50svh] lg:max-h-[min(78svh,58rem)] lg:w-full lg:max-w-[42rem] lg:object-center"
            />
          </figure>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly profile = inject(LanguageService).profile;
  private readonly translate = inject(TranslateService);

  protected readonly typewriterLines = toSignal(
    this.translate.stream(['HERO.TYPEWRITER_CODE', 'HERO.INTRO']).pipe(
      map((t): readonly string[] => [t['HERO.TYPEWRITER_CODE'], t['HERO.INTRO']]),
    ),
    { initialValue: [] as readonly string[] },
  );

  private readonly btnBase = 'tap-y ui-control btn h-12 w-44 px-4 text-sm font-semibold';

  protected readonly primaryBtn = `${this.btnBase} btn--primary`;
  protected readonly iconClass = 'h-5 w-5 shrink-0';
}

