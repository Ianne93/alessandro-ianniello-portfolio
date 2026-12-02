import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-typewriter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="font-mono" aria-hidden="true">{{ displayed() }}</span
    ><span class="caret" aria-hidden="true">|</span
    ><span class="sr-only">{{ finalText() }}</span>`,
  styles: `
    .caret {
      margin-left: 1px;
      animation: blink 1s steps(1) infinite;
    }
    @keyframes blink {
      50% {
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .caret {
        animation: none;
      }
    }
  `,
})
export class TypewriterComponent {
  readonly lines = input.required<readonly string[]>();
  readonly typeSpeed = input(55);
  readonly deleteSpeed = input(25);
  readonly pause = input(2000);
  readonly loop = input(true);
  readonly restartDelay = input(30000);

  protected readonly displayed = signal('');
  protected readonly finalText = computed(() => this.lines().at(-1) ?? '');

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private runId = 0;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.cancel());

    effect(() => {
      const lines = this.lines();
      untracked(() => this.start(lines));
    });
  }

  private start(lines: readonly string[]): void {
    this.cancel();
    const id = this.runId;

    if (!lines.length) {
      this.displayed.set('');
      return;
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!this.isBrowser || prefersReducedMotion) {
      this.displayed.set(lines.at(-1)!);
      return;
    }
    this.displayed.set('');
    void this.run(lines, id);
  }

  private async run(lines: readonly string[], id: number): Promise<void> {
    do {
      for (let i = 0; i < lines.length; i++) {
        await this.type(lines[i], id);
        if (id !== this.runId) return;

        const isLast = i === lines.length - 1;
        if (isLast && !this.loop()) return;

        await this.sleep(isLast ? this.restartDelay() : this.pause());
        if (id !== this.runId) return;

        await this.erase(id);
        if (id !== this.runId) return;
        await this.sleep(300);
      }
    } while (id === this.runId && this.loop());
  }

  private async type(text: string, id: number): Promise<void> {
    const chars = Array.from(text);
    for (let n = 1; n <= chars.length; n++) {
      if (id !== this.runId) return;
      this.displayed.set(chars.slice(0, n).join(''));
      await this.sleep(this.typeSpeed());
    }
  }

  private async erase(id: number): Promise<void> {
    const chars = Array.from(this.displayed());
    for (let n = chars.length - 1; n >= 0; n--) {
      if (id !== this.runId) return;
      this.displayed.set(chars.slice(0, n).join(''));
      await this.sleep(this.deleteSpeed());
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => {
      this.timer = setTimeout(resolve, ms);
    });
  }

  private cancel(): void {
    this.runId++;
    clearTimeout(this.timer);
  }
}