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
  styles: [
    `
      .hero-photo {
        -webkit-mask-image: linear-gradient(to bottom, black 78%, transparent 100%);
        mask-image: linear-gradient(to bottom, black 78%, transparent 100%);
      }
    `,
  ],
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
            <div class="mt-8 flex flex-col flex-wrap items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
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

              <app-download-cv variant="glass" />

              <a routerLink="/contact" [class]="tertiaryBtn">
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
                    d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                  />
                </svg>
                <span>{{ 'HERO.GET_IN_TOUCH' | translate }}</span>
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
              class="hero-photo relative z-10 max-h-[43svh] w-auto max-w-full object-contain object-bottom sm:max-h-[50svh] lg:max-h-[min(78svh,58rem)] lg:w-full lg:max-w-[42rem] lg:object-center"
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

  private readonly btnBase = 'tap-y ui-control btn h-12 w-fit px-4 text-sm font-semibold active:scale-[0.98]';

  protected readonly primaryBtn = `${this.btnBase} btn--primary shadow-lg shadow-blue-500/25`;
  protected readonly tertiaryBtn = `${this.btnBase} border-transparent bg-transparent hover:border-transparent`;
  protected readonly iconClass = 'h-5 w-5 shrink-0';
}
