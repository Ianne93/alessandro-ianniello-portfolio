import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, TranslatePipe],
  template: `
    <section id="contact" class="bg-transparent py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5 sm:mb-14 sm:pl-6">
          <p
            class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]"
          >
            {{ 'CONTACT.EYEBROW' | translate }}
          </p>
          <h1
            class="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            {{ 'CONTACT.TITLE' | translate }}
          </h1>
          <p class="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {{ 'CONTACT.SUBTITLE' | translate }}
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
                [href]="'mailto:' + profile().email"
                class="ui-control mt-2 block break-all text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                {{ profile().email }}
              </a>
              <div class="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  (click)="copyEmail()"
                  aria-live="polite"
                  class="tap-y ui-control inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  @if (copiedEmail()) {
                    <span>{{ 'CONTACT.COPIED' | translate }}</span>
                  } @else if (copyFailed()) {
                    <span>{{ 'CONTACT.COPY_FAILED' | translate }}</span>
                  } @else {
                    <span>{{ 'CONTACT.COPY_EMAIL' | translate }}</span>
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
                {{ 'CONTACT.TELEPHONE' | translate }}
              </p>
              <a
                [href]="'tel:' + profile().telephone"
                target="_self"
                rel="noopener noreferrer"
                class="ui-control group mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <span>{{ profile().telephone }}</span>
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
                [href]="profile().linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ui-control group mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                <span>{{ profile().linkedinLabel }}</span>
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

            @if (profile().githubUrl) {
              <div
                class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6"
              >
                <p
                  class="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  GitHub
                </p>
                <a
                  [href]="profile().githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ui-control mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <span>{{ profile().githubLabel || profile().githubUrl }}</span>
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
              class="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-0"
            >
              <fieldset disabled aria-label="Contact form unavailable" class="block p-6 opacity-60 sm:p-8">
              <div class="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    for="contact-name"
                    class="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
                  >
                    {{ 'CONTACT.NAME_LABEL' | translate }}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    formControlName="name"
                    autocomplete="name"
                    [placeholder]="'CONTACT.NAME_PLACEHOLDER' | translate"
                    [attr.aria-invalid]="hasError('name')"
                    [attr.aria-describedby]="hasError('name') ? 'contact-name-error' : null"
                    class="ui-control mt-2 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  />
                  @if (hasError('name')) {
                    <p
                      id="contact-name-error"
                      class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {{ 'CONTACT.NAME_ERROR' | translate }}
                    </p>
                  }
                </div>

                <div>
                  <label
                    for="contact-email"
                    class="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
                  >
                    {{ 'CONTACT.EMAIL_LABEL' | translate }}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    formControlName="email"
                    autocomplete="email"
                    [placeholder]="'CONTACT.EMAIL_PLACEHOLDER' | translate"
                    [attr.aria-invalid]="hasError('email')"
                    [attr.aria-describedby]="hasError('email') ? 'contact-email-error' : null"
                    class="ui-control mt-2 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                  />
                  @if (hasError('email')) {
                    <p
                      id="contact-email-error"
                      class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {{ 'CONTACT.EMAIL_ERROR' | translate }}
                    </p>
                  }
                </div>
              </div>

              <div class="mt-5">
                <label
                  for="contact-message"
                  class="block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
                >
                  {{ 'CONTACT.MESSAGE_LABEL' | translate }}
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  formControlName="message"
                  [placeholder]="'CONTACT.MESSAGE_PLACEHOLDER' | translate"
                  [attr.aria-invalid]="hasError('message')"
                  [attr.aria-describedby]="hasError('message') ? 'contact-message-error' : null"
                  class="ui-control mt-2 w-full resize-y rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none"
                ></textarea>
                @if (hasError('message')) {
                  <p
                    id="contact-message-error"
                    class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {{ 'CONTACT.MESSAGE_ERROR' | translate }}
                  </p>
                }
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  class="tap-y ui-control group inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
                >
                  <span>{{ 'CONTACT.SEND_BUTTON' | translate }}</span>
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
                  <p class="font-semibold">{{ 'CONTACT.SUBMITTED_TITLE' | translate }}</p>
                  <p class="mt-1 text-xs opacity-90">
                    {{ 'CONTACT.SUBMITTED_TEXT_1' | translate }}
                    <span class="font-mono">{{ profile().email }}</span>
                    {{ 'CONTACT.SUBMITTED_TEXT_2' | translate }}
                    <a [href]="lastMailtoUrl()" class="underline font-semibold"
                      >{{ 'CONTACT.SUBMITTED_LINK' | translate }}</a
                    >.
                  </p>
                </div>
              }
              </fieldset>

              <div
                role="status"
                aria-live="polite"
                class="absolute inset-0 z-10 flex min-h-[25rem] items-center justify-center overflow-hidden"
              >              
                <div class="relative mx-6 rounded-sm border border-white/20 bg-[#070b14]/80 px-5 py-3 text-center backdrop-blur-sm">
                  <p class="font-mono text-sm font-semibold uppercase tracking-[0.24em] text-white">
                    Work in progress
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly languageService = inject(LanguageService);
  readonly profile = this.languageService.profile;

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
    clipboard.writeText(this.profile().email).then(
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
    const mailto = `mailto:${this.profile().email}?subject=${subject}&body=${body}`;

    this.lastMailtoUrl.set(mailto);
    this.submitted.set(true);
    window.location.href = mailto;
  }
}