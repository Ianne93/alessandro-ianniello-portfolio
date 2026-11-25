import { Routes } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HeroComponent,
  },
  {
    path: 'about',
    title: 'About Me',
    data: {
      description:
        'Background of Alessandro Ianniello: enterprise full stack developer in Turin working with C#, .NET, SQL Server and Angular.',
    },
    loadComponent: () => import('./components/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'experience',
    title: 'Experience',
    data: {
      description:
        'Professional experience of Alessandro Ianniello: enterprise .NET and Angular modules, API integrations and production maintenance in Agile teams.',
    },
    loadComponent: () =>
      import('./components/experience/experience.component').then((m) => m.ExperienceComponent),
  },
  {
    path: 'skills',
    title: 'Skills',
    data: {
      description:
        'Technical skills of Alessandro Ianniello: C#, .NET, ASP.NET Web API, SQL Server, Angular, TypeScript, Azure, Docker and Git.',
    },
    loadComponent: () => import('./components/skills/skills.component').then((m) => m.SkillsComponent),
  },
  {
    path: 'projects',
    title: 'Projects',
    data: {
      description:
        'Selected enterprise and independent projects by Alessandro Ianniello, full stack developer specialized in .NET and Angular.',
    },
    loadComponent: () =>
      import('./components/projects/projects.component').then((m) => m.ProjectsComponent),
  },
  {
    path: 'education',
    title: 'Education',
    data: {
      description:
        'Education, academies and courses of Alessandro Ianniello across .NET, Angular, Java and cloud-native fundamentals.',
    },
    loadComponent: () =>
      import('./components/education/education.component').then((m) => m.EducationComponent),
  },
  {
    path: 'contact',
    title: 'Contact',
    data: {
      description:
        'Get in touch with Alessandro Ianniello to discuss Full Stack Developer opportunities in .NET, C#, Angular and enterprise web development.',
    },
    loadComponent: () => import('./components/contact/contact.component').then((m) => m.ContactComponent),
  },
  { path: '**', redirectTo: '' },
];
