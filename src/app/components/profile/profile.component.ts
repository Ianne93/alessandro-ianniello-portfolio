import { Component } from '@angular/core';
import { AboutComponent } from '../about/about.component';
import { EducationComponent } from '../education/education.component';
import { ExperienceComponent } from '../experience/experience.component';
import { SkillsComponent } from '../skills/skills.component';

@Component({
  selector: 'app-profile',
  imports: [AboutComponent, ExperienceComponent, SkillsComponent, EducationComponent],
  template: `
    <app-about />
    <app-experience />
    <app-skills />
    <app-education />
  `,
})
export class ProfileComponent {}
