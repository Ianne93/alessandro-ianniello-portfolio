import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  template: `
    <section
      id="top"
      class="flex flex-1 items-center bg-transparent py-[clamp(2.5rem,5vw,5.5rem)]"
    >
      <div class="mx-auto w-full max-w-[min(80rem,92vw)] px-2 sm:px-4 lg:px-6">
        <div class="grid items-center gap-[clamp(2rem,4vw,5rem)] lg:grid-cols-12">
          <!-- LEFT: Large rounded profile card with personal photo, name, role & social icons -->
          <div class="min-w-0 lg:col-span-5">
            <article
              class="mx-auto max-w-md overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 lg:mx-0 lg:max-w-none"
            >
              <div class="aspect-[4/5] w-full overflow-hidden bg-[var(--bg-surface-2)]">
                <img
                  src="assets/profile-photo.jpg"
                  alt="Alessandro Ianniello"
                  loading="eager"
                  decoding="async"
                  class="h-full w-full object-cover object-center"
                />
              </div>

              <div
                class="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] p-[clamp(1.125rem,2vw,1.625rem)]"
              >
                <div class="min-w-0">
                  <p
                    class="truncate text-[clamp(1.125rem,1.4vw,1.375rem)] font-bold tracking-tight text-[var(--text-primary)]"
                  >
                    {{ profile.name }}
                  </p>
                  <p
                    class="mt-2 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold tracking-widest text-[var(--accent)]"
                  >
                    > Developer.Initialize();
                  </p>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                  <a
                    [href]="profile.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    class="tap-xy ui-control inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path
                        d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                      />
                    </svg>
                  </a>

                  <!-- <a
                    [href]="profile.githubUrl || 'https://github.com'"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    class="tap-xy ui-control inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path
                        d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"
                      />
                    </svg>
                  </a> -->
                </div>
              </div>
            </article>
          </div>

          <!-- RIGHT: Concise introduction and Resume / Projects CTAs -->
          <div class="min-w-0 lg:col-span-7">
            <p class="inline-flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
              <span class="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true"></span>
              <span class="text-[clamp(0.8125rem,1.05vw,1rem)]">{{ profile.location }}</span>
            </p>

            <h1
              class="mt-5 text-[clamp(2.25rem,4.5vw,4.5rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              {{ profile.name }}
            </h1>

            <p
              class="mt-4 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest text-[var(--accent)]"
            >
              {{ profile.roleTitle }}
            </p>

            <p
              class="mt-6 max-w-2xl text-[clamp(1rem,1.25vw,1.25rem)] leading-relaxed text-[var(--text-secondary)]"
            >
              3 years of experience building enterprise web applications.
            </p>

            <div class="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                routerLink="/profile"
                class="tap-y ui-control inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
              >
                Resume
              </a>

              <a
                routerLink="/projects"
                class="tap-y ui-control group inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Projects</span>
                <svg class="ui-icon h-4 w-4 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div class="mt-8 flex flex-wrap items-center gap-6 text-sm text-[var(--text-muted)]">
              <a
                [href]="profile.cvDownloadUrl"
                [attr.download]="profile.cvFileName"
                class="tap-y ui-control inline-flex items-center gap-2 font-medium underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.6" stroke="currentColor" class="size-5 shrink-0" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Download CV</span>
              </a>

              <a
                routerLink="/contact"
                class="tap-y ui-control inline-flex items-center gap-2 font-medium underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.6" stroke="currentColor" class="size-5 shrink-0" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25" />
                </svg>
                <span>Contact</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly profile = PROFILE_DATA;
}
