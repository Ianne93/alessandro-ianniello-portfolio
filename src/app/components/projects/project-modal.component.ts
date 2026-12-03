import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProjectItem } from '../../models/portfolio.model';
import { ProjectLinksComponent } from './project-links.component';

@Component({
  selector: 'app-project-modal',
  imports: [TranslatePipe, ProjectLinksComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    dialog[open] {
      animation: dialog-enter 220ms var(--ease-crisp) both;
    }

    dialog[open]::backdrop {
      animation: backdrop-enter 180ms ease-out both;
    }

    @keyframes dialog-enter {
      from {
        opacity: 0.76;
        transform: translateY(8px) scale(0.985);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes backdrop-enter {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      dialog[open] {
        animation: backdrop-enter 120ms linear both;
      }

      dialog[open]::backdrop {
        animation-duration: 120ms;
      }
    }
  `,
  host: {
    '(document:keydown.escape)': 'requestClose()',
  },
  template: `
    <dialog
      #dialog
      role="dialog"
      class="m-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-left backdrop:bg-[var(--bg-canvas)]/75"
      [attr.aria-labelledby]="project() ? 'modal-title-' + project()!.id : null"
      [attr.aria-describedby]="project() ? 'modal-desc-' + project()!.id : null"
      (close)="closed.emit()"
      (click)="onBackdropClick($event)"
      (keydown)="onDialogKeydown($event)"
    >
      @if (project(); as p) {
        <div class="p-6 sm:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 [id]="'modal-title-' + p.id" class="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                {{ p.title }}
              </h2>
            </div>

            <button
              type="button"
              (click)="requestClose()"
              [attr.aria-label]="'PROJECTS.CLOSE' | translate"
              class="tap-xy ui-control inline-flex cursor-pointer items-center justify-center h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] p-0 text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <svg class="h-5 w-5 " viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <p [id]="'modal-desc-' + p.id" class="mt-4 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
            {{ p.shortDescription }}
          </p>
          @if (p.shortDescriptionAdditional) {
            <p class="mt-2 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
              {{ p.shortDescriptionAdditional }}
            </p>
          }

          <div class="mt-6">
            <h3 class="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {{ 'PROJECTS.KEY_FEATURES' | translate }}
            </h3>
            <ul class="mt-3 space-y-2">
              @for (feat of p.features; track feat) {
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
            <h3 class="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-secondary)]">
              {{ 'PROJECTS.STACK' | translate }}
            </h3>
            <div class="mt-2.5 flex flex-wrap gap-2">
              @for (tech of p.technologies; track tech) {
                <span class="badge">{{ tech }}</span>
              }
            </div>
          </div>

          <div class="mt-7 flex flex-wrap justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
            <app-project-links
              [project]="p"
              [repositoryClass]="repositoryLinkClass"
              [liveDemoClass]="liveDemoLinkClass"
            />            
          </div>
        </div>
      }
    </dialog>
  `,
})
export class ProjectModalComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private previouslyFocused: HTMLElement | null = null;

  readonly project = input<ProjectItem | null>(null);
  readonly closed = output<void>();
  protected readonly repositoryLinkClass =
    'tap-y ui-control inline-flex items-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]';
  protected readonly liveDemoLinkClass =
    'tap-y ui-control inline-flex items-center rounded-sm bg-[var(--accent-fill)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-fill-hover)]';

  constructor() {
    effect(() => {
      const dialog = this.dialogRef().nativeElement;
      const isOpen = this.project() !== null;

      if (isOpen && !dialog.open && typeof dialog.showModal === 'function') {
        this.previouslyFocused =
          this.document.activeElement instanceof HTMLElement
            ? this.document.activeElement
            : null;
        dialog.showModal();
        this.document.body.classList.add('overflow-hidden');
        queueMicrotask(() => {
          dialog.querySelector<HTMLElement>('button, a[href]')?.focus();
        });
      } else if (!isOpen && dialog.open) {
        dialog.close();
      }
      if (!isOpen) {
        this.document.body.classList.remove('overflow-hidden');
        if (this.previouslyFocused?.isConnected) {
          this.previouslyFocused.focus();
          this.previouslyFocused = null;
        }
      }
    });
  }

  protected requestClose(): void {
    this.dialogRef().nativeElement.close();
  }

  protected onDialogKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.requestClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const dialog = this.dialogRef().nativeElement;
    const controls = Array.from(
      dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    );
    if (!controls.length) return;

    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef().nativeElement) {
      this.requestClose();
    }
  }

  ngOnDestroy(): void {
    this.document.body.classList.remove('overflow-hidden');
  }
}