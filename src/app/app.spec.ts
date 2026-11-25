import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { App } from './app';
import { routes } from './app.routes';
import { ContactComponent } from './components/contact/contact.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SeoTitleStrategy } from './services/seo-title.strategy';
import { ThemeService } from './services/theme.service';
import { TitleStrategy } from '@angular/router';

async function renderAt(url: string) {
  const fixture = TestBed.createComponent(App);
  await TestBed.inject(Router).navigateByUrl(url);
  fixture.detectChanges();
  await fixture.whenStable();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe('Portfolio App', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.classList.remove('dark', 'theme-switching');
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), { provide: TitleStrategy, useClass: SeoTitleStrategy }],
    }).compileComponents();
  });

  it('should render the Alessandro Ianniello hero on the home route', async () => {
    const { el } = await renderAt('/');

    expect(el.querySelector('h1')?.textContent).toContain('Alessandro Ianniello');
    expect(el.textContent).toContain('Full Stack Developer | .NET & Angular');
    expect(el.textContent).toContain('BETACOM srl');

    const cvLink = el.querySelector('a[download="Alessandro_Ianniello_CV.pdf"]');
    expect(cvLink?.getAttribute('href')).toBe('assets/Alessandro_Ianniello_CV.pdf');
  });

  it('should render only the requested page instead of the full CV', async () => {
    const { el } = await renderAt('/experience');
    const main = el.querySelector('main') as HTMLElement;

    expect(main.textContent).toContain('Career timeline');
    expect(main.querySelector('h1')).toBeNull();
    expect(main.textContent).not.toContain('Core stack');
    expect(main.textContent).not.toContain("Let's connect");
  });

  it('should not expose sensitive personal details like date of birth or phone number', async () => {
    for (const url of ['/', '/about', '/contact']) {
      const { el } = await renderAt(url);
      const text = el.textContent ?? '';

      expect(text).not.toContain('1993');
      expect(text).not.toContain('8369205');
    }
  });

  it('should expose a navigation link for every page and mark the active one', async () => {
    const { el } = await renderAt('/skills');
    const desktopLinks = Array.from(el.querySelectorAll<HTMLAnchorElement>('nav a[href^="/"]'));
    const hrefs = desktopLinks.map((a) => a.getAttribute('href'));

    for (const path of ['/', '/about', '/experience', '/skills', '/projects', '/education', '/contact']) {
      expect(hrefs).toContain(path);
    }

    const current = el.querySelectorAll('nav a[aria-current="page"]');
    expect(current.length).toBe(1);
    expect(current[0].getAttribute('href')).toBe('/skills');
  });

  it('should set a distinct title, description and canonical URL for each page', async () => {
    await renderAt('/projects');
    expect(TestBed.inject(Title).getTitle()).toBe('Projects | Alessandro Ianniello');
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'projects',
    );
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://alessandroianniello.dev/projects',
    );

    await TestBed.inject(Router).navigateByUrl('/');
    expect(TestBed.inject(Title).getTitle()).toBe(
      'Alessandro Ianniello | Full Stack Developer (.NET & Angular)',
    );
  });

  it('should redirect unknown routes to home', async () => {
    await renderAt('/does-not-exist');
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('should default to dark theme and toggle cleanly to light and back', async () => {
    const themeService = TestBed.inject(ThemeService);

    expect(themeService.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    themeService.toggle();
    expect(themeService.theme()).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(document.documentElement.classList.contains('theme-switching')).toBe(true);

    themeService.toggle();
    expect(themeService.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(document.documentElement.classList.contains('theme-switching')).toBe(false);
    expect(localStorage.getItem('ai-portfolio-theme')).toBe('dark');
  });

  it('should filter projects between all, enterprise, and independent', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const component = fixture.componentInstance;

    expect(component.filteredProjects().length).toBe(8);

    component.activeFilter.set('enterprise');
    expect(component.filteredProjects().length).toBe(6);

    component.activeFilter.set('independent');
    expect(component.filteredProjects().length).toBe(2);
  });

  it('should validate contact form fields before submission', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;

    expect(component.contactForm.valid).toBe(false);

    component.contactForm.setValue({
      name: 'Recruiter Name',
      email: 'invalid-email',
      message: 'Short',
    });
    expect(component.contactForm.valid).toBe(false);

    component.contactForm.setValue({
      name: 'Recruiter Name',
      email: 'recruiter@company.com',
      message: 'We would love to discuss a .NET and Angular role.',
    });
    expect(component.contactForm.valid).toBe(true);
  });
});
