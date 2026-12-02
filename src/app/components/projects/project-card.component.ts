import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProjectItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-project-card',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-[82vw] max-w-[21rem] shrink-0 snap-start md:w-auto md:max-w-none',
  },
  template: `
    @let p = project();
    <article
      class="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 shadow-lg transition-colors duration-[140ms] hover:border-[var(--border-strong)]"
    >
      @if (!logoFailed()) {
        <img
          class="aspect-[16/9] w-full"
          [class.object-cover]="p.id !== 'axium'"
          [class.object-contain]="p.id === 'axium'"
          [class.px-4]="p.id === 'axium'"
          [class.bg-white]="p.id === 'axium'"
          [src]="'assets/loghi/' + p.id + '.jpg'"
          [alt]="p.title"
          width="352"
          height="198"
          loading="lazy"
          (error)="logoFailed.set(true)"
        />
      }

      <div class="px-6 py-4">       
        <h2 class="mb-2 mt-2 text-xl font-bold text-[var(--text-primary)]">{{ p.title }}</h2>
        <p class="text-base text-[var(--text-secondary)]">{{ p.shortDescription }}</p>
      </div>

      <div class="mt-auto px-6 pb-2 pt-2">
        @for (tech of p.technologies; track tech) {
          <span
            class="mb-2 mr-2 inline-block rounded-full bg-[var(--bg-surface-2)] px-3 py-1 text-sm font-semibold text-[var(--text-secondary)]"
          >
            {{ tech }}
          </span>
        }
      </div>

      <div class="px-6 pb-6 pt-2">
        <button
          type="button"
          (click)="details.emit(p)"
          aria-haspopup="dialog"
          class="tap-y ui-control inline-flex cursor-pointer items-center text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
        >
          {{ 'PROJECTS.DETAILS' | translate }}
        </button>
      </div>
    </article>
  `,
})
export class ProjectCardComponent {
  readonly project = input.required<ProjectItem>();
  readonly details = output<ProjectItem>();
  protected readonly logoFailed = signal(false);
}
