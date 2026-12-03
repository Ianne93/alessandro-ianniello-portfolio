import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { ProjectCategory } from '../../models/portfolio.model';
import { ProjectCardComponent } from './project-card.component';
import { ProjectModalComponent } from './project-modal.component';

type FilterOption = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects',
  imports: [TranslatePipe, ProjectCardComponent, ProjectModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    app-project-card {
      animation: filter-enter 160ms var(--ease-crisp) both;
    }

    .card-row {
      display: flex;
      gap: 1rem;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 0.5rem;
    }
    @media (min-width: 768px) {
      .card-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        overflow: visible;
      }
    }
    @media (min-width: 1024px) {
      .card-row { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }

    @keyframes filter-enter {
      from {
        opacity: 0.72;
      }
      to {
        opacity: 1;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      app-project-card {
        animation-duration: 100ms;
        animation-timing-function: linear;
      }
    }
  `,
  template: `
    <section id="projects" class="bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            {{ 'PROJECTS.EYEBROW' | translate }}
          </p>
          <h1 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {{ 'PROJECTS.TITLE' | translate }}
          </h1>
        </div>

        <div
          class="mb-10 inline-flex gap-5 border-b border-[var(--border-subtle)]"
          role="group"
          [attr.aria-label]="'PROJECTS.FILTER_ARIA' | translate"
        >
          @for (f of filters; track f.id) {
            <button
              type="button"
              (click)="activeFilter.set(f.id)"
              [attr.aria-pressed]="activeFilter() === f.id"
              class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
              [class]="
                activeFilter() === f.id
                  ? 'border-[var(--accent)] text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              "
            >
              {{ f.label | translate }}
            </button>
          }
        </div>

        <div class="card-row">
          @for (project of filteredProjects(); track project.id) {
            <app-project-card [project]="project" (details)="selectedId.set($event.id)" />
          }
        </div>
      </div>

      <app-project-modal [project]="selectedProject()" (closed)="selectedId.set(null)" />
    </section>
  `,
})
export class ProjectsComponent {
  private readonly languageService = inject(LanguageService);

  protected readonly filters: { id: FilterOption; label: string }[] = [
    { id: 'all', label: 'PROJECTS.FILTER_ALL' },
    { id: 'enterprise', label: 'PROJECTS.FILTER_ENTERPRISE' },
    { id: 'independent', label: 'PROJECTS.FILTER_INDEPENDENT' },
  ];

  private readonly projects = this.languageService.projects;
  readonly activeFilter = signal<FilterOption>('all');
  protected readonly selectedId = signal<string | null>(null);

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? this.projects()
      : this.projects().filter((p) => p.category === filter);
  });

  protected readonly selectedProject = computed(() => {
    const id = this.selectedId();
    return id ? (this.projects().find((p) => p.id === id) ?? null) : null;
  });
}