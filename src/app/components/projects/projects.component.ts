import {
  Component,
  DOCUMENT,
  ElementRef,
  HostListener,
  Injector,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { PROJECTS_LIST } from '../../data/cv.data';
import { ProjectCategory, ProjectItem } from '../../models/portfolio.model';

type FilterOption = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects',
  template: `
    <section id="projects" class="bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Header: left-aligned with border -->
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
            Work
          </p>
          <h1 class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Enterprise &amp; independent projects
          </h1>
        </div>

        <!-- Minimal filter tabs: metadata tier, inline -->
        <div class="mb-10 inline-flex gap-5 border-b border-[var(--border-subtle)]" role="group" aria-label="Filter projects by category">
          <button
            type="button"
            (click)="activeFilter.set('all')"
            [attr.aria-pressed]="activeFilter() === 'all'"
            class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
            [class]="
              activeFilter() === 'all'
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            "
          >
            All
          </button>
          <button
            type="button"
            (click)="activeFilter.set('enterprise')"
            [attr.aria-pressed]="activeFilter() === 'enterprise'"
            class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
            [class]="
              activeFilter() === 'enterprise'
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            "
          >
            Enterprise
          </button>
          <button
            type="button"
            (click)="activeFilter.set('independent')"
            [attr.aria-pressed]="activeFilter() === 'independent'"
            class="tap-y ui-control -mb-px inline-flex cursor-pointer items-center border-b-2 pb-2.5 text-xs font-medium"
            [class]="
              activeFilter() === 'independent'
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            "
          >
            Independent
          </button>
        </div>

        <!-- Horizontal scrollable row of uniform cards -->
        <div class="card-row">
          @for (project of filteredProjects(); track project.id) {
            <article
              class="flex w-[82vw] max-w-[21rem] shrink-0 snap-start flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 transition-colors duration-[140ms] hover:border-[var(--border-strong)] sm:w-[22rem]"
            >
              <p class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]">
                {{ project.categoryLabel }}
              </p>

              <h2 class="mt-3 text-lg font-bold text-[var(--text-primary)]">
                {{ project.title }}
              </h2>

              <p class="mt-2.5 text-sm leading-6 text-[var(--text-secondary)]">
                {{ project.shortDescription }}
              </p>

              <!-- Tech stack: quiet inline monospace metadata -->
              <div class="mt-auto pt-5">
                <div class="flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border-subtle)] pt-4">
                  @for (tech of project.technologies; track tech) {
                    <span class="font-mono text-xs text-[var(--text-muted)]">
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>

              <!-- Actions: underlined links -->
              <div class="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  (click)="openProject(project, $event)"
                  aria-haspopup="dialog"
                  class="tap-y ui-control inline-flex cursor-pointer items-center text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  Details
                </button>

                @if (project.githubUrl) {
                  <a
                    [href]="project.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="tap-y ui-control inline-flex items-center text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    GitHub
                  </a>
                }
                @if (project.liveDemoUrl) {
                  <a
                    [href]="project.liveDemoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="tap-y ui-control inline-flex items-center text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    Live
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Accessible Project Detail Modal -->
      @if (selectedProject(); as project) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="'modal-title-' + project.id"
          (click)="closeProject()"
          (keydown)="trapFocus($event)"
        >
          <div
            #dialogPanel
            tabindex="-1"
            class="max-h-full w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 outline-none sm:p-8"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {{ project.categoryLabel }}
                </p>
                <h2
                  [id]="'modal-title-' + project.id"
                  class="mt-2 text-2xl font-bold text-[var(--text-primary)]"
                >
                  {{ project.title }}
                </h2>
              </div>

              <button
                type="button"
                (click)="closeProject()"
                aria-label="Close project details"
                class="tap-xy ui-control inline-flex cursor-pointer items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] p-1.5 text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p class="mt-4 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
              {{ project.shortDescription }}
            </p>

            <div class="mt-6">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Key Features
              </h3>
              <ul class="mt-3 space-y-2">
                @for (feat of project.features; track feat) {
                  <li class="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]">
                    <svg class="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{{ feat }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="mt-6">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Stack
              </h3>
              <div class="mt-2.5 flex flex-wrap gap-2">
                @for (tech of project.technologies; track tech) {
                  <span class="rounded-sm bg-[var(--bg-surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

            <div class="mt-7 flex justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              @if (project.githubUrl) {
                <a
                  [href]="project.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="tap-y ui-control inline-flex items-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Repository
                </a>
              }
              @if (project.liveDemoUrl) {
                <a
                  [href]="project.liveDemoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="tap-y ui-control inline-flex items-center rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
                >
                  Live Demo
                </a>
              }
              <button
                type="button"
                (click)="closeProject()"
                class="tap-y ui-control cursor-pointer rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class ProjectsComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly dialogPanel = viewChild<ElementRef<HTMLElement>>('dialogPanel');
  private trigger: HTMLElement | null = null;

  readonly projects = PROJECTS_LIST;
  readonly activeFilter = signal<FilterOption>('all');
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly enterpriseCount = computed(
    () => this.projects.filter((p) => p.category === 'enterprise').length
  );
  readonly independentCount = computed(
    () => this.projects.filter((p) => p.category === 'independent').length
  );
  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? this.projects
      : this.projects.filter((project) => project.category === filter);
  });

  openProject(project: ProjectItem, event: Event): void {
    this.trigger = event.currentTarget as HTMLElement;
    this.selectedProject.set(project);
    this.document.body.classList.add('overflow-hidden');
    afterNextRender(() => this.dialogPanel()?.nativeElement.focus(), { injector: this.injector });
  }

  closeProject(): void {
    if (!this.selectedProject()) {
      return;
    }
    this.selectedProject.set(null);
    this.document.body.classList.remove('overflow-hidden');
    this.trigger?.focus();
    this.trigger = null;
  }

  // Keeps Tab and Shift+Tab inside the open dialog.
  trapFocus(event: KeyboardEvent): void {
    const panel = this.dialogPanel()?.nativeElement;
    if (event.key !== 'Tab' || !panel) {
      return;
    }
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    );
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.document.activeElement;

    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeProject();
  }

  ngOnDestroy(): void {
    this.document.body.classList.remove('overflow-hidden');
  }
}
