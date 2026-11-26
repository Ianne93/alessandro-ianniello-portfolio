import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p
            class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]"
          >
            Contact
          </p>
          <h1
            class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            Let&apos;s connect
          </h1>
          <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Open to discussing Full Stack Developer opportunities in .NET, C#, Angular, and
            enterprise web development.
          </p>
        </div>

        <div class="grid gap-8 lg:grid-cols-12">
          <!-- Direct Contact Cards -->
          <div class="space-y-4 lg:col-span-5">
            <div
              class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6"
            >
              <p
                class="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
              >
                Email
              </p>
              <a
                [href]="'mailto:' + profile.email"
                class="ui-control mt-2 block break-all text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                {{ profile.email }}
              </a>
              <div class="mt-4 flex flex-wrap gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184"
                  />
                </svg>
                <button
                  type="button"
                  (click)="copyEmail()"
                  aria-live="polite"
                  class="tap-y ui-control inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  @if (copiedEmail()) {
                    <span>Copied to clipboard</span>
                  } @else if (copyFailed()) {
                    <span>Copy failed: select the address above</span>
                  } @else {
                    <span>Copy email</span>
                  }
                </button>
              </div>
            </div>
            <div
              class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6"
            >
              <p
                class="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
              >
                Telephone
              </p>
              <a
                [href]="'tel:' + profile.telephone"
                target="_self"
                rel="noopener noreferrer"
                class="ui-control group mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <span>{{ profile.telephone }}</span>
              </a>
            </div>

            <div
              class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6"
            >
              <p
                class="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
              >
                LinkedIn
              </p>
              <a
                [href]="profile.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ui-control group mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <span>{{ profile.linkedinLabel }}</span>
                <svg
                  class="ui-icon h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
              </a>
            </div>

            @if (profile.githubUrl) {
              <div
                class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6"
              >
                <p
                  class="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  GitHub
                </p>
                <a
                  [href]="profile.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ui-control mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <span>{{ profile.githubLabel || profile.githubUrl }}</span>
                </a>
              </div>
            }
          </div>

          <!-- Contact Form -->
          <div class="lg:col-span-7">
            <form
              [formGroup]="contactForm"
              (ngSubmit)="onSubmit()"
              novalidate
              class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 sm:p-8"
            >
              <div class="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    for="contact-name"
                    class="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    formControlName="name"
                    autocomplete="name"
                    placeholder="Your name"
                    [attr.aria-invalid]="hasError('name')"
                    [attr.aria-describedby]="hasError('name') ? 'contact-name-error' : null"
                    class="ui-control mt-2 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  />
                  @if (hasError('name')) {
                    <p
                      id="contact-name-error"
                      class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      Please enter your name (at least 2 characters).
                    </p>
                  }
                </div>

                <div>
                  <label
                    for="contact-email"
                    class="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    formControlName="email"
                    autocomplete="email"
                    placeholder="you@company.com"
                    [attr.aria-invalid]="hasError('email')"
                    [attr.aria-describedby]="hasError('email') ? 'contact-email-error' : null"
                    class="ui-control mt-2 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  />
                  @if (hasError('email')) {
                    <p
                      id="contact-email-error"
                      class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      Please enter a valid email address.
                    </p>
                  }
                </div>
              </div>

              <div class="mt-5">
                <label
                  for="contact-message"
                  class="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  formControlName="message"
                  placeholder="Tell me about the role, team, or project..."
                  [attr.aria-invalid]="hasError('message')"
                  [attr.aria-describedby]="hasError('message') ? 'contact-message-error' : null"
                  class="ui-control mt-2 w-full resize-y rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                ></textarea>
                @if (hasError('message')) {
                  <p
                    id="contact-message-error"
                    class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    Please enter a message (at least 10 characters).
                  </p>
                }
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  class="tap-y ui-control group inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
                >
                  <span>Send Message</span>
                  <svg
                    class="ui-icon h-4 w-4 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    aria-hidden="true"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </button>
              </div>

              @if (submitted()) {
                <div
                  role="status"
                  class="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200"
                >
                  <p class="font-semibold">Opening your email app…</p>
                  <p class="mt-1 text-xs opacity-90">
                    Nothing happened? Send it to
                    <span class="font-mono">{{ profile.email }}</span> or
                    <a [href]="lastMailtoUrl()" class="underline font-semibold"
                      >click here to launch your email app</a
                    >.
                  </p>
                </div>
              }
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  readonly profile = PROFILE_DATA;

  readonly copiedEmail = signal(false);
  readonly copyFailed = signal(false);
  readonly submitted = signal(false);
  readonly lastMailtoUrl = signal('');

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  hasError(field: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  copyEmail(): void {
    const clipboard = navigator.clipboard;
    if (!clipboard) {
      this.showCopyResult(false);
      return;
    }
    clipboard.writeText(this.profile.email).then(
      () => this.showCopyResult(true),
      () => this.showCopyResult(false),
    );
  }

  private showCopyResult(success: boolean): void {
    (success ? this.copiedEmail : this.copyFailed).set(true);
    setTimeout(() => (success ? this.copiedEmail : this.copyFailed).set(false), 2500);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, email, message } = this.contactForm.getRawValue();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailto = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;

    this.lastMailtoUrl.set(mailto);
    this.submitted.set(true);
    window.location.href = mailto;
  }
}
