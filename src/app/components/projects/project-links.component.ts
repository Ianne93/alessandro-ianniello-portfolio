import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProjectItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-project-links',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'contents',
  },
  template: `
    @let p = project();
    @if (p.githubUrl) {
      <a [href]="p.githubUrl" target="_blank" rel="noopener noreferrer" [class]="repositoryClass()">
        {{ 'PROJECTS.REPOSITORY' | translate }}
      </a>
    }
    @if (p.liveDemoUrl) {
      <a [href]="p.liveDemoUrl" target="_blank" rel="noopener noreferrer" [class]="liveDemoClass()">
        {{ 'PROJECTS.LIVE_DEMO' | translate }}
      </a>
    }
  `,
})
export class ProjectLinksComponent {
  readonly project = input.required<ProjectItem>();
  readonly repositoryClass = input.required<string>();
  readonly liveDemoClass = input.required<string>();
}
