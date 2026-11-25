import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE_DATA } from '../../data/cv.data';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  template: `
    <section id="top" class="relative overflow-hidden bg-tech-grid">
      <!-- Subtle top ambient glow -->
      <div
        class="hero-glow pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div class="grid items-center gap-12 lg:grid-cols-12">
          <!-- Intro Column -->
          <div class="min-w-0 lg:col-span-7 animate-fade-up">
            <div
              class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
            >
              <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
              <span>{{ profile.location }}</span>
              <span class="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
              <span class="font-mono text-sky-600 dark:text-sky-400">3 yrs Enterprise Experience</span>
            </div>

            <h1
              class="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              {{ profile.name }}
            </h1>

            <p
              class="mt-3 font-mono text-base font-semibold text-sky-600 sm:text-lg dark:text-sky-400"
            >
              {{ profile.roleTitle }}
            </p>

            <p
              class="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
            >
              {{ profile.tagline }}
            </p>

            <!-- Primary CTAs -->
            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                [href]="profile.cvDownloadUrl"
                [attr.download]="profile.cvFileName"
                class="tap-y inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-600/20 transition-all hover:-translate-y-0.5 hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>

              <a
                routerLink="/projects"
                class="tap-y inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                <span>View My Projects</span>
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a
                routerLink="/contact"
                class="tap-y inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <span>Contact Me</span>
              </a>
            </div>

            <!-- Verified Quick Links -->
            <div class="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
              <a
                [href]="profile.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="tap-y inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                <span>{{ profile.linkedinLabel }}</span>
              </a>

              <a
                [href]="'mailto:' + profile.email"
                class="tap-y inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{{ profile.email }}</span>
              </a>
            </div>
          </div>

          <!-- Developer Architecture Card -->
          <div class="min-w-0 lg:col-span-5 animate-fade-up" style="animation-delay: 80ms">
            <div
              class="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0f1624] dark:shadow-black/30"
            >
              <!-- Window Chrome & File Tabs -->
              <div
                class="flex items-center justify-between border-b border-slate-200/80 bg-slate-100/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div class="flex items-center gap-1.5" aria-hidden="true">
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                </div>

                <div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 font-mono text-xs dark:bg-slate-800/90">
                  <button
                    type="button"
                    (click)="activeTab.set('backend')"
                    [attr.aria-pressed]="activeTab() === 'backend'"
                    class="tap-y rounded-md px-2.5 py-1 transition-colors cursor-pointer"
                    [class]="
                      activeTab() === 'backend'
                        ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-950 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    "
                  >
                    Profile.cs
                  </button>
                  <button
                    type="button"
                    (click)="activeTab.set('frontend')"
                    [attr.aria-pressed]="activeTab() === 'frontend'"
                    class="tap-y rounded-md px-2.5 py-1 transition-colors cursor-pointer"
                    [class]="
                      activeTab() === 'frontend'
                        ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-950 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    "
                  >
                    stack.ts
                  </button>
                </div>
              </div>

              <!-- Code Preview -->
              <div class="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                @if (activeTab() === 'backend') {
                  <pre class="whitespace-pre-wrap break-words text-slate-700 dark:text-slate-300"><code><span class="text-indigo-600 dark:text-indigo-400">public sealed class</span> <span class="text-sky-600 dark:text-sky-300">DeveloperProfile</span>
&#123;
  <span class="text-indigo-600 dark:text-indigo-400">public string</span> Name =&gt; <span class="text-emerald-600 dark:text-emerald-400">"Alessandro Ianniello"</span>;
  <span class="text-indigo-600 dark:text-indigo-400">public string</span> Role =&gt; <span class="text-emerald-600 dark:text-emerald-400">"Full Stack Developer"</span>;
  <span class="text-indigo-600 dark:text-indigo-400">public string</span> Base =&gt; <span class="text-emerald-600 dark:text-emerald-400">"Turin, Italy"</span>;

  <span class="text-indigo-600 dark:text-indigo-400">public string[]</span> CoreBackend =&gt;
  [
    <span class="text-emerald-600 dark:text-emerald-400">"C#"</span>, <span class="text-emerald-600 dark:text-emerald-400">".NET"</span>, <span class="text-emerald-600 dark:text-emerald-400">"ASP.NET Web API"</span>,
    <span class="text-emerald-600 dark:text-emerald-400">"SQL Server"</span>, <span class="text-emerald-600 dark:text-emerald-400">"T-SQL"</span>
  ];
&#125;</code></pre>
                } @else {
                  <pre class="whitespace-pre-wrap break-words text-slate-700 dark:text-slate-300"><code><span class="text-indigo-600 dark:text-indigo-400">export const</span> <span class="text-sky-600 dark:text-sky-300">frontendStack</span> = &#123;
  framework: <span class="text-emerald-600 dark:text-emerald-400">'Angular'</span>,
  language: <span class="text-emerald-600 dark:text-emerald-400">'TypeScript'</span>,
  reactive: <span class="text-emerald-600 dark:text-emerald-400">'RxJS'</span>,
  ui: [<span class="text-emerald-600 dark:text-emerald-400">'HTML5'</span>, <span class="text-emerald-600 dark:text-emerald-400">'CSS3'</span>, <span class="text-emerald-600 dark:text-emerald-400">'Bootstrap'</span>, <span class="text-emerald-600 dark:text-emerald-400">'Figma'</span>],
  cloudAndOps: [<span class="text-emerald-600 dark:text-emerald-400">'Azure Cloud'</span>, <span class="text-emerald-600 dark:text-emerald-400">'Docker'</span>, <span class="text-emerald-600 dark:text-emerald-400">'Git'</span>],
  exploring: [<span class="text-emerald-600 dark:text-emerald-400">'React'</span>, <span class="text-emerald-600 dark:text-emerald-400">'CKAD'</span>]
&#125;;</code></pre>
                }
              </div>

              <!-- Footer Status Bar -->
              <div
                class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/90 px-5 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400"
              >
                <span class="font-mono">BETACOM srl • 2023–2026</span>
                <span class="inline-flex items-center gap-1.5 font-medium text-sky-600 dark:text-sky-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                  Enterprise .NET &amp; Angular
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly profile = PROFILE_DATA;
  readonly activeTab = signal<'backend' | 'frontend'>('backend');
}
