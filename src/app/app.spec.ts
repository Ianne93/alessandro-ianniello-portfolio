import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, TitleStrategy, provideRouter } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { of } from 'rxjs';

import { App } from './app';
import { routes } from './app.routes';
import { ContactComponent } from './components/contact/contact.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SeoTitleStrategy } from './services/seo-title.strategy';
import { ThemeService } from './services/theme.service';
import en from '../../public/i18n/en.json';

class FakeLoader implements TranslateLoader {
  getTranslation() {
    return of(en);
  }
}

async function renderAt(url: string) {
  const fixture = TestBed.createComponent(App);
  await TestBed.inject(Router).navigateByUrl(url);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges(); // ricalcola routerLinkActive dopo la navigazione
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe('Portfolio App', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.classList.remove('dark', 'theme-switching');
    document.body.classList.remove('overflow-hidden');

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => true,
      }),
    });

    if ('HTMLDialogElement' in globalThis) {
      HTMLDialogElement.prototype.showModal = function () {
        this.setAttribute('open', '');
      };
      HTMLDialogElement.prototype.close = function () {
        this.removeAttribute('open');
        this.dispatchEvent(new Event('close'));
      };
    }

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
        provideTranslateService({
          lang: 'en',
          fallbackLang: 'en',
          loader: { provide: TranslateLoader, useClass: FakeLoader },
        }),
      ],
    }).compileComponents();
  });

  it('should render the Alessandro Ianniello hero on the home route', async () => {
    const { el } = await renderAt('/');

    expect(el.querySelector('h1')?.textContent).toContain('Alessandro Ianniello');
    expect(el.textContent).toContain('Full Stack Developer | .NET & Angular');

    const cvLink = el.querySelector('a[download="Alessandro_Ianniello_CV.pdf"]');
    expect(cvLink?.getAttribute('href')).toBe('assets/Alessandro_Ianniello_CV.pdf?v=2');
  });

  it('should navigate from the hero to the contact page', async () => {
    const { fixture, el } = await renderAt('/');
    const hero = el.querySelector('#top')!;
    const contact = hero.querySelector<HTMLAnchorElement>('a[href="/contact"]');

    expect(hero.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(contact?.textContent?.trim()).toBe('Get in touch');

    contact!.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/contact');
    expect(el.querySelector('#contact')).not.toBeNull();
  });

  it('should group the CV sections on the profile page without projects or contact', async () => {
    const { el } = await renderAt('/profile');
    const main = el.querySelector('main') as HTMLElement;

    expect(main.querySelector('h1')?.textContent).toContain('Enterprise reliability');
    for (const id of ['about', 'experience', 'skills', 'education']) {
      expect(main.querySelector(`#${id}`), id).not.toBeNull();
    }
    expect(main.querySelector('#projects')).toBeNull();
    expect(main.textContent).not.toContain("Let's connect");
  });

  it('should expose exactly one h1 per page', async () => {
    for (const url of ['/', '/profile', '/projects', '/contact']) {
      const { fixture, el } = await renderAt(url);
      expect(el.querySelectorAll('h1').length, url).toBe(1);
      fixture.destroy();
    }
  });

  it('should not expose sensitive personal details like date of birth or phone number', async () => {
    for (const url of ['/', '/profile', '/contact']) {
      const { fixture, el } = await renderAt(url);
      const text = el.textContent ?? '';

      expect(text, url).not.toContain('1993');
      expect(text, url).not.toContain('8369205');
      fixture.destroy();
    }
  });

  it('should expose a navigation link for every page and mark the active one', async () => {
    const { el } = await renderAt('/profile');
    const nav = el.querySelector('nav[aria-label="Primary navigation"]')!;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('ul a[href^="/"]'));
    const hrefs = links.map((a) => a.getAttribute('href'));

    for (const path of ['/', '/profile', '/projects', '/contact']) {
      expect(hrefs).toContain(path);
    }
    for (const path of ['/about', '/experience', '/skills', '/education']) {
      expect(hrefs).not.toContain(path);
    }
    expect(
      links.find((link) => link.getAttribute('href') === '/profile')?.textContent?.trim(),
    ).toBe('Resume');

    const current = nav.querySelectorAll('a[aria-current="page"]');
    expect(current.length).toBe(1);
    expect(current[0].getAttribute('href')).toBe('/profile');
  });

  it('should provide the four pages in the navigation and navigate on click', async () => {
    const { fixture, el } = await renderAt('/profile');
    const links = Array.from(
      el.querySelectorAll<HTMLAnchorElement>(
        'nav[aria-label="Primary navigation"] ul a[href^="/"]',
      ),
    );

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/',
      '/profile',
      '/projects',
      '/contact',
    ]);
    expect(links[1].textContent?.trim()).toBe('Resume');

    links[2].click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/projects');
    expect(el.querySelector('nav a[aria-current="page"]')?.getAttribute('href')).toBe('/projects');
  });

  it('should show all skill categories without filters', async () => {
    const { el } = await renderAt('/profile');
    const skills = el.querySelector<HTMLElement>('#skills')!;
    const headings = Array.from(skills.querySelectorAll('article h3'), (heading) =>
      heading.textContent?.trim(),
    );

    expect(headings).toEqual([
      'Frontend',
      'Backend',
      'Database',
      'DevOps & Cloud',
      'Tools & Technologies',
      'Currently Learning',
    ]);
    expect(skills.querySelector('[aria-label="Filter skills by category"]')).toBeNull();
    expect(skills.querySelectorAll('button')).toHaveLength(0);
  });

  it('should set a distinct title, description and canonical URL for each page', async () => {
    const title = TestBed.inject(Title);

    await renderAt('/profile');
    expect(title.getTitle()).toBe('Profile | Alessandro Ianniello');
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toContain('professional experience');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://alessandroianniello.dev/profile/',
    );

    await renderAt('/projects');
    expect(title.getTitle()).toBe('Projects | Alessandro Ianniello');
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toContain('projects');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://alessandroianniello.dev/projects/',
    );

    await TestBed.inject(Router).navigateByUrl('/');
    expect(title.getTitle()).toBe('Alessandro Ianniello | Full Stack Developer (.NET & Angular)');
  });

  it('should redirect former CV routes to the profile', async () => {
    await renderAt('/');
    const router = TestBed.inject(Router);
    for (const path of ['/about', '/experience', '/skills', '/education']) {
      await router.navigateByUrl(path);
      expect(router.url, path).toBe('/profile');
    }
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

  it('should display Leonardo and Axium logos contained on a white background', async () => {
    const { el } = await renderAt('/projects');
    for (const id of ['leonardo', 'axium']) {
      const image = el.querySelector<HTMLImageElement>(`img[src="assets/loghi/${id}.jpg"]`)!;
      expect(image).not.toBeNull();
      expect(image.classList.contains('object-contain')).toBe(true);
      expect(image.classList.contains('px-4')).toBe(true);
      expect(image.classList.contains('bg-white')).toBe(true);
      expect(image.classList.contains('object-cover')).toBe(false);
    }

    const other = el.querySelector<HTMLImageElement>('img[src="assets/loghi/rai.jpg"]')!;
    expect(other.classList.contains('object-cover')).toBe(true);
    expect(other.classList.contains('object-contain')).toBe(false);
  });

  it('should filter projects between all, enterprise, and independent', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const component = fixture.componentInstance;

    const all = component.filteredProjects().length;
    expect(all).toBeGreaterThan(0);

    component.activeFilter.set('enterprise');
    const enterprise = component.filteredProjects().length;

    component.activeFilter.set('independent');
    const independent = component.filteredProjects().length;

    expect(enterprise + independent).toBe(all);
    expect(enterprise).toBeGreaterThan(0);
    expect(independent).toBeGreaterThan(0);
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

  it('should place the three direct contact links after the form', async () => {
    const { el } = await renderAt('/contact');
    const contact = el.querySelector<HTMLElement>('#contact')!;
    const form = contact.querySelector('form')!;
    const details = contact.querySelector('ul')!;
    const items = details.querySelectorAll(':scope > li');

    expect(items).toHaveLength(3);
    expect(form.compareDocumentPosition(details) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(details.querySelector('a[href^="mailto:"]')).not.toBeNull();
    expect(details.querySelector('a[href="https://wa.me/393478369205"]')).not.toBeNull();
    expect(details.querySelector('a[target="_blank"]')).not.toBeNull();
    expect(details.querySelector('a[href*="github"]')).toBeNull();
  });

  it('should submit the contact form and reset it only after success', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    const values = { name: 'A', email: 'a@example.com', message: 'Hello there!' };
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button[type="submit"]',
    ) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    component.onSubmit();
    http.expectNone('https://api.web3forms.com/submit');

    component.contactForm.setValue(values);
    fixture.detectChanges();
    expect(button.disabled).toBe(false);
    component.onSubmit();
    component.onSubmit();
    fixture.detectChanges();
    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Sending...');

    const request = http.expectOne('https://api.web3forms.com/submit');
    expect(request.request.method).toBe('POST');
    const { access_key, ...payload } = request.request.body;
    expect(typeof access_key).toBe('string');
    expect(access_key.trim().length).toBeGreaterThan(0);
    expect(payload).toEqual({
      subject: 'Get in touch! - New message from site',
      ...values,
    });
    request.flush({ success: true });
    fixture.detectChanges();
    expect(component.isSubmitting()).toBe(false);
    expect(component.submitStatus()).toBe('success');
    expect(component.contactForm.getRawValue()).toEqual({ name: '', email: '', message: '' });
    expect(fixture.nativeElement.textContent).toContain('Message sent successfully.');
    http.verify();
  });

  it('should retain form values and allow retry after API and network errors', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    const values = { name: 'A', email: 'a@example.com', message: 'Hello there!' };
    component.contactForm.setValue(values);

    component.onSubmit();
    http.expectOne('https://api.web3forms.com/submit').flush({ success: false });
    expect(component.submitStatus()).toBe('error');
    expect(component.isSubmitting()).toBe(false);
    expect(component.contactForm.getRawValue()).toEqual(values);

    component.onSubmit();
    expect(component.submitStatus()).toBe('idle');
    http
      .expectOne('https://api.web3forms.com/submit')
      .flush({ message: 'Unavailable' }, { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    expect(component.submitStatus()).toBe('error');
    expect(component.isSubmitting()).toBe(false);
    expect(component.contactForm.getRawValue()).toEqual(values);
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(
      'Could not send your message.',
    );
    http.verify();
  });

  it('should show a success toast for five seconds after each submission', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    const values = { name: 'A', email: 'a@example.com', message: 'Hello there!' };
    vi.useFakeTimers();
    try {
      component.contactForm.setValue(values);
      component.onSubmit();
      http.expectOne('https://api.web3forms.com/submit').flush({ success: true });
      fixture.detectChanges();
      const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
      const toast = form.querySelector('[role="status"]');
      expect(toast?.textContent).toContain('Message sent successfully.');
      expect(form.querySelector('button[type="submit"]')?.compareDocumentPosition(toast!)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );

      vi.advanceTimersByTime(4000);
      component.contactForm.setValue(values);
      component.onSubmit();
      http.expectOne('https://api.web3forms.com/submit').flush({ success: true });
      vi.advanceTimersByTime(1000);
      expect(component.submitStatus()).toBe('success');
      vi.advanceTimersByTime(4000);
      fixture.detectChanges();
      expect(component.submitStatus()).toBe('idle');
      expect(fixture.nativeElement.querySelector('[role="status"]')).toBeNull();
      http.verify();
    } finally {
      fixture.destroy();
      vi.useRealTimers();
    }
  });

  it('should open the project dialog, move focus into it, trap Tab, and restore focus on Escape', async () => {
    const { fixture, el } = await renderAt('/projects');
    const trigger = el.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;
    trigger.focus();
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const dialog = el.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog).not.toBeNull();
    expect(dialog.getAttribute('aria-labelledby')).toBeTruthy();
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(document.body.classList.contains('overflow-hidden')).toBe(true);

    // Tab dall'ultimo controllo deve tornare al primo senza uscire dal dialog.
    const controls = dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    const last = controls[controls.length - 1];
    last.focus();
    dialog.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }),
    );
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(document.activeElement).toBe(controls[0]);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(el.querySelector('[role="dialog"]')?.hasAttribute('open')).toBe(false);
    expect(document.body.classList.contains('overflow-hidden')).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('should expose pressed state on the project filters', async () => {
    const { fixture, el } = await renderAt('/projects');
    const group = el.querySelector('[aria-label="Filter projects by category"]')!;
    const buttons = Array.from(group.querySelectorAll('button'));

    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
  });

  it('should collapse long responsibility lists without removing them from the page', async () => {
    const { fixture, el } = await renderAt('/profile');
    const article = el.querySelector<HTMLElement>('#experience article')!;
    const items = Array.from(article.querySelectorAll('ul li'));
    const collapsed = article.querySelector<HTMLElement>('.experience-collapse')!;
    const extraItems = Array.from(collapsed.querySelectorAll('li'));
    const toggle = article.querySelector<HTMLButtonElement>('button[aria-expanded]')!;

    expect(items.length).toBeGreaterThan(4);
    expect(extraItems).toHaveLength(items.length - 4);
    expect(collapsed.getAttribute('aria-hidden')).toBe('true');
    expect(collapsed.classList.contains('is-open')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    fixture.detectChanges();
    expect(collapsed.hasAttribute('aria-hidden')).toBe(false);
    expect(collapsed.classList.contains('is-open')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    toggle.click();
    fixture.detectChanges();
    expect(collapsed.getAttribute('aria-hidden')).toBe('true');
    expect(collapsed.classList.contains('is-open')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(Array.from(article.querySelectorAll('ul li'))).toEqual(items);
  });

  it('should only reference error messages from inputs that are invalid', async () => {
    const { fixture, el } = await renderAt('/contact');
    const name = el.querySelector<HTMLInputElement>('#contact-name')!;

    expect(name.hasAttribute('aria-describedby')).toBe(false);
    expect(name.getAttribute('autocomplete')).toBe('name');

    name.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(name.getAttribute('aria-describedby')).toBe('contact-name-error');
    expect(el.querySelector('#contact-name-error')).not.toBeNull();
  });
});
