import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const SITE_URL = 'https://alessandroianniello.dev';
export const SITE_NAME = 'Alessandro Ianniello';
export const DEFAULT_TITLE = 'Alessandro Ianniello | Full Stack Developer (.NET & Angular)';
export const DEFAULT_DESCRIPTION =
  'Portfolio of Alessandro Ianniello — Full Stack Developer specializing in C#, .NET, ASP.NET Web API, SQL Server, and Angular. 3 years of enterprise web application experience in Turin, Italy.';

@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    const title = pageTitle ? `${pageTitle} | ${SITE_NAME}` : DEFAULT_TITLE;
    const description = (this.deepest(snapshot.root).data['description'] as string) ?? DEFAULT_DESCRIPTION;
    // Pages serves each prerendered route as a folder, so the final URL ends with a slash.
    const path = snapshot.url.split(/[?#]/)[0].replace(/\/+$/, '');
    const url = path ? `${SITE_URL}${path}/` : SITE_URL;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.setCanonical(url);
  }

  private deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    let current = route;
    while (current.firstChild) {
      current = current.firstChild;
    }
    return current;
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
