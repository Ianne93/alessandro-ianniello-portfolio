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
    <section id="projects" class="bg-slate-100/50 py-12 sm:py-16 dark:bg-[#0b101b]">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div class="max-w-2xl">
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Projects
            </p>
            <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Selected enterprise &amp; independent work
            </h1>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Enterprise modules delivered for production environments alongside independent full stack projects.
            </p>
          </div>

          <!-- Filter Tabs -->
          <div class="inline-flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
            <button
              type="button"
              (click)="activeFilter.set('all')"
              [attr.aria-pressed]="activeFilter() === 'all'"
              class="tap-y rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
              [class]="
                activeFilter() === 'all'
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
              "
            >
              All ({{ projects.length }})
            </button>
            <button
              type="button"
              (click)="activeFilter.set('enterprise')"
              [attr.aria-pressed]="activeFilter() === 'enterprise'"
              class="tap-y rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
              [class]="
                activeFilter() === 'enterprise'
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
              "
            >
              Enterprise ({{ enterpriseCount() }})
            </button>
            <button
              type="button"
              (click)="activeFilter.set('independent')"
              [attr.aria-pressed]="activeFilter() === 'independent'"
              class="tap-y rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
              [class]="
                activeFilter() === 'independent'
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
              "
            >
              Independent ({{ independentCount() }})
            </button>
          </div>
        </div>

        <!-- Projects Grid -->
        <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          @for (project of filteredProjects(); track project.id) {
            <article
              class="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-[#0f1624] dark:hover:border-sky-400/40"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-medium"
                    [class]="
                      project.category === 'enterprise'
                        ? 'bg-sky-500/10 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300'
                        : 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300'
                    "
                  >
                    {{ project.categoryLabel }}
                  </span>
                </div>

                <h2 class="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-300">
                  {{ project.title }}
                </h2>

                <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {{ project.shortDescription }}
                </p>
              </div>

              <div class="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                <div class="flex flex-wrap gap-1.5">
                  @for (tech of project.technologies; track tech) {
                    <span
                      class="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {{ tech }}
                    </span>
                  }
                </div>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    (click)="openProject(project, $event)"
                    aria-haspopup="dialog"
                    class="tap-y inline-flex items-center gap-1 text-xs font-semibold text-sky-600 transition-colors hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                  >
                    <span>Project details</span>
                    <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>

                  <div class="flex items-center gap-3">
                    @if (project.githubUrl) {
                      <a
                        [href]="project.githubUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="tap-y inline-flex items-center text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      >
                        GitHub
                      </a>
                    }
                    @if (project.liveDemoUrl) {
                      <a
                        [href]="project.liveDemoUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="tap-y inline-flex items-center text-xs font-medium text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        Live Demo
                      </a>
                    }
                  </div>
                </div>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Accessible Project Detail Modal -->
      @if (selectedProject(); as project) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="'modal-title-' + project.id"
          (click)="closeProject()"
          (keydown)="trapFocus($event)"
        >
          <div
            #dialogPanel
            tabindex="-1"
            class="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl outline-none sm:p-8 dark:border-slate-800 dark:bg-[#0f1624]"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <span
                  class="inline-flex rounded-md px-2.5 py-0.5 font-mono text-xs font-medium"
                  [class]="
                    project.category === 'enterprise'
                      ? 'bg-sky-500/10 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300'
                      : 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300'
                  "
                >
                  {{ project.categoryLabel }}
                </span>
                <h2
                  [id]="'modal-title-' + project.id"
                  class="mt-3 text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {{ project.title }}
                </h2>
              </div>

              <button
                type="button"
                (click)="closeProject()"
                aria-label="Close project details"
                class="tap-xy inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-500 transition-colors hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {{ project.shortDescription }}
            </p>

            <div class="mt-6">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Features &amp; Contributions
              </h3>
              <ul class="mt-3 space-y-2">
                @for (feat of project.features; track feat) {
                  <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{{ feat }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="mt-6">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Stack
              </h3>
              <div class="mt-2.5 flex flex-wrap gap-2">
                @for (tech of project.technologies; track tech) {
                  <span
                    class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

            <div class="mt-7 flex justify-end gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
              @if (project.githubUrl) {
                <a
                  [href]="project.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="tap-y inline-flex items-center rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-sky-500 dark:border-slate-700 dark:text-slate-200"
                >
                  View Repository
                </a>
              }
              @if (project.liveDemoUrl) {
                <a
                  [href]="project.liveDemoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="tap-y inline-flex items-center rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  Live Demo
                </a>
              }
              <button
                type="button"
                (click)="closeProject()"
                class="tap-y rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 cursor-pointer"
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
