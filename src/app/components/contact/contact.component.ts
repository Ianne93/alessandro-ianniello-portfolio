import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="bg-slate-100/50 py-12 sm:py-16 dark:bg-[#0b101b]">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Contact
          </p>
          <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Let&apos;s connect
          </h1>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Open to discussing Full Stack Developer opportunities in .NET, C#, Angular, and enterprise web development.
          </p>
        </div>

        <div class="mt-10 grid gap-8 lg:grid-cols-12">
          <!-- Direct Contact Cards -->
          <div class="space-y-4 lg:col-span-5">
            <div
              class="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0f1624]"
            >
              <p class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Email
              </p>
              <a
                [href]="'mailto:' + profile.email"
                class="mt-2 block break-all text-base font-semibold text-slate-900 transition-colors hover:text-sky-600 dark:text-white dark:hover:text-sky-300"
              >
                {{ profile.email }}
              </a>
              <div class="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  (click)="copyEmail()"
                  class="tap-y inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-sky-300 cursor-pointer"
                >
                  @if (copiedEmail()) {
                    <span>Copied to clipboard</span>
                  } @else if (copyFailed()) {
                    <span>Copy failed: select the address above</span>
                  } @else {
                    <span>Copy email</span>
                  }
                </button>
                <a
                  [href]="'mailto:' + profile.email"
                  class="tap-y inline-flex items-center gap-1.5 rounded-lg bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:bg-sky-400/10 dark:text-sky-300"
                >
                  Open mail client
                </a>
              </div>
            </div>

            <div
              class="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0f1624]"
            >
              <p class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                LinkedIn
              </p>
              <a
                [href]="profile.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-2 inline-flex items-center gap-2 text-base font-semibold text-slate-900 transition-colors hover:text-sky-600 dark:text-white dark:hover:text-sky-300"
              >
                <span>{{ profile.linkedinLabel }}</span>
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
              </a>
              <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Based in {{ profile.location }}
              </p>
            </div>

            @if (profile.githubUrl) {
              <div
                class="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800/90 dark:bg-[#0f1624]"
              >
                <p class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  GitHub
                </p>
                <a
                  [href]="profile.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-2 inline-flex items-center gap-2 text-base font-semibold text-slate-900 transition-colors hover:text-sky-600 dark:text-white dark:hover:text-sky-300"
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
              class="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800/90 dark:bg-[#0f1624]"
            >
              <div class="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    for="contact-name"
                    class="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
                    class="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                  @if (hasError('name')) {
                    <p id="contact-name-error" class="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      Please enter your name (at least 2 characters).
                    </p>
                  }
                </div>

                <div>
                  <label
                    for="contact-email"
                    class="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
                    class="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                  @if (hasError('email')) {
                    <p id="contact-email-error" class="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      Please enter a valid email address.
                    </p>
                  }
                </div>
              </div>

              <div class="mt-5">
                <label
                  for="contact-message"
                  class="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
                  class="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                ></textarea>
                @if (hasError('message')) {
                  <p id="contact-message-error" class="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    Please enter a message (at least 10 characters).
                  </p>
                }
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  class="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-600/20 transition-all hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
                >
                  <span>Send Message</span>
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </button>

                <span class="text-xs text-slate-500 dark:text-slate-400">
                  Opens your email app with the message ready to send
                </span>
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
                    <a [href]="lastMailtoUrl()" class="underline font-semibold">click here to launch your email app</a>.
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
