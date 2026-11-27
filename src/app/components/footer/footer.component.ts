import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  imports: [TranslatePipe],
  template: `
    <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 py-8 backdrop-blur-xs">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {{ currentYear }} {{ profile().name }}. {{ profile().allRightsReserved }}
        </p>    
       
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly languageService = inject(LanguageService);
  readonly profile = this.languageService.profile;
  readonly currentYear = new Date().getFullYear();

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}