import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly languageService = inject(LanguageService);
  private successToastTimer: ReturnType<typeof setTimeout> | undefined;
  private copyToastTimer: ReturnType<typeof setTimeout> | undefined;
  readonly profile = this.languageService.profile;

  readonly copyToastVisible = signal(false);
  readonly copiedText = signal(false);
  readonly isSubmitting = signal(false);
  readonly submitStatus = signal<'idle' | 'success' | 'error'>('idle');

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.successToastTimer);
      clearTimeout(this.copyToastTimer);
    });
  }

  hasError(field: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  copyText(text: string): void {
    const clipboard = navigator.clipboard;
    if (clipboard?.writeText) {
      clipboard.writeText(text).then(
        () => this.showCopyToast(),
        () => this.fallbackCopy(text),
      );
      return;
    }
    this.fallbackCopy(text);
  }

  private fallbackCopy(text: string): void {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) this.showCopyToast();
    } catch {
      // Clipboard copying is unavailable in this environment.
    }
  }

  private showCopyToast(): void {
    clearTimeout(this.copyToastTimer);
    this.copiedText.set(true);
    this.copyToastVisible.set(true);
    this.copyToastTimer = setTimeout(() => {
      this.copyToastVisible.set(false);
      this.copyToastTimer = setTimeout(() => {
        this.copiedText.set(false);
        this.copyToastTimer = undefined;
      }, 200);
    }, 2300);
  }

  onSubmit(): void {
    if (this.isSubmitting()) {
      return;
    }
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    clearTimeout(this.successToastTimer);
    this.isSubmitting.set(true);
    this.submitStatus.set('idle');
    this.http
      .post<{ success: boolean } | null>('https://api.web3forms.com/submit', {
        access_key: '9e8cc340-c70d-4bf7-9140-e13ffd07135c',
        subject: 'Get in touch! - New message from site',
        ...this.contactForm.getRawValue(),
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (response?.success === true) {
            this.contactForm.reset();
            this.submitStatus.set('success');
            this.successToastTimer = setTimeout(() => this.submitStatus.set('idle'), 5000);
          } else {
            this.submitStatus.set('error');
          }
        },
        error: () => this.submitStatus.set('error'),
      });
  }
}
