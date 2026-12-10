import { Component, computed, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-download-cv',
  imports: [TranslatePipe],
  styleUrl: './download-cv.component.css',
  template: `
    <a
      [href]="profile().cvDownloadUrl"
      [attr.download]="profile().cvFileName"
      [class]="btnClass()"
    >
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
          d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
      <span>{{ 'HERO.DOWNLOAD_CV' | translate }}</span>
    </a>
  `,
})
export class DownloadCvComponent {
  readonly profile = inject(LanguageService).profile;

  readonly variant = input<'primary' | 'glass'>('primary');

  private readonly btnBase = 'tap-y ui-control btn h-12 w-44 px-4 text-sm font-semibold';

  protected readonly primaryBtn = `${this.btnBase} btn--primary`;

  // Glassmorphism secondary button, used only in the Hero (variant="glass").
  protected readonly glassBtn =
    'tap-y ui-control btn h-12 w-fit px-4 text-sm font-semibold active:scale-[0.98] border border-white/15 bg-white/5 text-[var(--text-primary)] backdrop-blur-md hover:bg-white/10 hover:text-[var(--text-primary)]';

  protected readonly btnClass = computed(() =>
    this.variant() === 'glass' ? this.glassBtn : this.primaryBtn,
  );

  protected readonly iconClass = 'h-5 w-5 shrink-0';
}
