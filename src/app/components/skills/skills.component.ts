import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionHeaderComponent } from '../section-header/section-header.component';

interface TechBadge {
  readonly label: string;
  readonly variant?: 'muted' | 'dashed';
}

interface TechRow {
  readonly titleKey: string;
  readonly icon: 'frontend' | 'backend' | 'database' | 'cloud' | 'tools' | 'learning';
  readonly badges: readonly TechBadge[];
}

@Component({
  selector: 'app-skills',
  imports: [TranslatePipe, SectionHeaderComponent],
  template: `
    <section id="skills" class="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-canvas)_82%,transparent)] py-16 sm:py-20 lg:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <app-section-header
          class="mb-12 sm:mb-14"
          eyebrowKey="SKILLS.EYEBROW"
          titleKey="SKILLS.TITLE"
        />

        <div>
          @for (row of techRows; track row.titleKey) {
            <article class="py-4 sm:py-5">
              <div class="flex items-center gap-2 text-[var(--accent)]">
                @switch (row.icon) {
                  @case ('frontend') {
                    <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m6.75 7.5-4.5 4.5 4.5 4.5m10.5-9 4.5 4.5-4.5 4.5m-3.75-11.25-3 14.5" />
                    </svg>
                  }
                  @case ('backend') {
                    <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m6.75 7.5-4.5 4.5 4.5 4.5m10.5-9 4.5 4.5-4.5 4.5m-3.75-11.25-3 14.5" />
                    </svg>
                  }
                  @case ('database') {
                    <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <ellipse cx="12" cy="5" rx="7.5" ry="3" />
                      <path stroke-linecap="round" d="M4.5 5v6c0 1.65 3.36 3 7.5 3s7.5-1.35 7.5-3V5m-15 6v6c0 1.65 3.36 3 7.5 3s7.5-1.35 7.5-3v-6" />
                    </svg>
                  }
                  @case ('cloud') {
                    <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 14.25A4.5 4.5 0 0 1 8 7.28 6 6 0 0 1 19.5 9.5a3.75 3.75 0 0 1-3.75 4.75H3.75Zm11.5-5.75L12 11.75m3.25-3.25-3.25-3.25m3.25 3.25H9.5" />
                    </svg>
                  }
                  @case ('tools') {
                    <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21l3.75-3.75-5.83-5.83m-3.75 3.75L7.5 20.25 3.75 16.5l5.83-5.83M15.75 3.75l3 3-4.5 4.5-3-3 4.5-4.5ZM9 9.75l-1.5-1.5-3.75 3.75 1.5 1.5" />
                    </svg>
                  }
                  @case ('learning') {
                    <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25 12 3l9.75 5.25L12 13.5 2.25 8.25Zm3 2.25v5.25c2.25 2 10.5 2 12.75 0V10.5M21.75 8.25v6" />
                    </svg>
                  }
                }
                <h3 class="font-mono text-[clamp(0.8125rem,1.05vw,1rem)] font-semibold uppercase tracking-widest">
                  {{ row.titleKey | translate }}
                </h3>
              </div>

              <div class="mt-4 flex flex-wrap gap-2">
                @for (badge of row.badges; track badge.label) {
                  <span
                    class="badge"
                    [class.badge--muted]="badge.variant"
                    [class.badge--dashed]="badge.variant === 'dashed'"
                  >
                    {{ badge.label }}
                  </span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly techRows: readonly TechRow[] = [
    {
      titleKey: 'SKILLS.FRONTEND',
      icon: 'frontend',
      badges: [
        { label: 'Angular' },
        { label: 'TypeScript' },
        { label: 'JavaScript (ES6+)' },
        { label: 'RxJS' },
        { label: 'HTML5' },
        { label: 'CSS3' },
        { label: 'Bootstrap' },
        { label: 'Tailwind CSS' },
        { label: 'React (basics)', variant: 'muted' },
      ],
    },
    {
      titleKey: 'SKILLS.BACKEND',
      icon: 'backend',
      badges: [
        { label: 'C#' },
        { label: '.NET' },
        { label: 'ASP.NET Core' },
        { label: 'ASP.NET Web API' },
        { label: 'REST API' },
        { label: '.NET Framework' },
        { label: 'Windows Forms' },
      ],
    },
    {
      titleKey: 'SKILLS.DATABASE',
      icon: 'database',
      badges: [
        { label: 'SQL Server' },
        { label: 'MySQL' },
        { label: 'T-SQL' },
        { label: 'CRUD' },
        { label: 'Query Optimization' },
      ],
    },
    {
      titleKey: 'SKILLS.DEVOPS',
      icon: 'cloud',
      badges: [
        { label: 'Git' },
        { label: 'GitHub' },
        { label: 'Azure Cloud' },
        { label: 'Docker' },
      ],
    },
    {
      titleKey: 'SKILLS.TOOLS',
      icon: 'tools',
      badges: [
        { label: 'Visual Studio' },
        { label: 'VS Code' },
        { label: 'ServiceNow' },
        { label: 'PowerApps' },
        { label: 'Node.js' },
        { label: 'Playwright' },
        { label: 'Figma' },
      ],
    },
    {
      titleKey: 'SKILLS.LEARNING',
      icon: 'learning',
      badges: [{ label: 'Kubernetes (CKAD)', variant: 'dashed' }],
    },
  ];
}