import { Routes } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HeroComponent,
  },
  {
    path: 'profile',
    title: 'Profile',
    data: {
      description:
        'Discover Alessandro Ianniello’s background, professional experience, technical skills and education in enterprise .NET and Angular development.',
    },
    loadComponent: () =>
      import('./components/profile/profile.component').then((m) => m.ProfileComponent),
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
    path: 'contact',
    title: 'Contact',
    data: {
      description:
        'Get in touch with Alessandro Ianniello to discuss Full Stack Developer opportunities in .NET, C#, Angular and enterprise web development.',
    },
    loadComponent: () => import('./components/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'privacy',
    title: 'Privacy Policy',
    data: {
      description:
        'Privacy Policy of alessandroianniello.dev: what data the contact form collects, how it is used, and your rights under the GDPR.',
    },
    loadComponent: () =>
      import('./components/privacy/privacy.component').then((m) => m.PrivacyComponent),
  },
  { path: 'about', redirectTo: 'profile', pathMatch: 'full' },
  { path: 'experience', redirectTo: 'profile', pathMatch: 'full' },
  { path: 'skills', redirectTo: 'profile', pathMatch: 'full' },
  { path: 'education', redirectTo: 'profile', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
