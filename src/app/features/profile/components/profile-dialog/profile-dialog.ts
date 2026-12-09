import { afterNextRender, Component, DestroyRef, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthUser } from '../../../../core/auth/auth.models';
import { AuthService } from '../../../../core/auth/auth.service';
import { ProfileUpdate } from '../../profile.models';
import { ProfileService } from '../../profile.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-profile-dialog',
  templateUrl: './profile-dialog.html',
})
export class ProfileDialog {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly profileService = inject(ProfileService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly closed = output<void>();
  readonly profile = signal<AuthUser | null>(null);
  readonly isLoading = signal(true);
  readonly isSaving = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200), Validators.pattern(/\S/)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(255)],
    }),
    newPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.minLength(6), Validators.maxLength(100)],
    }),
    confirmPassword: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
  }, {
    validators: (group) => {
      const password = group.get('newPassword')?.value;
      const confirmation = group.get('confirmPassword')?.value;
      return password && password !== confirmation ? { passwordMismatch: true } : null;
    },
  });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());

    this.form.controls.newPassword.valueChanges.pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((password) => {
      const confirmation = this.form.controls.confirmPassword;
      if (password) {
        confirmation.enable({ emitEvent: false });
      } else {
        confirmation.reset({ value: '', disabled: true }, { emitEvent: false });
      }
    });

    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.profileService.getProfile().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.isLoading.set(false)),
    ).subscribe({
      next: (profile) => {
        this.profile.set(profile);
        this.authService.updateUser(profile);
        this.resetForm(profile);
      },
      error: (error: unknown) => this.errorMessage.set(this.apiMessage(error)),
    });
  }

  onSubmit(): void {
    const profile = this.profile();
    if (!profile || this.isSaving() || this.isLoading()) return;

    this.errorMessage.set('');
    this.successMessage.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const payload: ProfileUpdate = {};
    const name = values.name.trim();
    const email = values.email.trim().toLowerCase();
    if (name !== profile.name) payload.name = name;
    if (email !== profile.email.trim().toLowerCase()) payload.email = email;
    if (values.newPassword) payload.newPassword = values.newPassword;

    if (!Object.keys(payload).length) {
      this.successMessage.set('No changes to save.');
      return;
    }

    this.isSaving.set(true);
    this.profileService.updateProfile(payload).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.isSaving.set(false)),
    ).subscribe({
      next: (response) => {
        this.resetForm(response.profile);
        if (response.reauthenticationRequired) {
          this.authService.clearSession();
          this.dialog().nativeElement.close();
          void this.router.navigateByUrl('/login', { replaceUrl: true });
          return;
        }
        this.profile.set(response.profile);
        this.authService.updateUser(response.profile);
        this.successMessage.set('Profile updated successfully.');
      },
      error: (error: unknown) => this.errorMessage.set(this.apiMessage(error)),
    });
  }

  close(): void {
    if (!this.isSaving()) this.dialog().nativeElement.close();
  }

  onCancel(event: Event): void {
    if (this.isSaving()) event.preventDefault();
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.dialog().nativeElement;
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) this.close();
  }

  private resetForm(profile: AuthUser): void {
    this.form.reset({
      name: profile.name,
      email: profile.email,
      newPassword: '',
      confirmPassword: { value: '', disabled: true },
    });
  }

  private apiMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const message: unknown = error.error?.message;
      if (typeof message === 'string') return message;
      if (Array.isArray(message)) {
        const messages = message.filter((item): item is string => typeof item === 'string');
        if (messages.length) return messages.join(' ');
      }
    }
    return 'Unable to complete the request. Please try again.';
  }
}
