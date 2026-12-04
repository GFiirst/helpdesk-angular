import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { AlertService } from '../../../../core/notifications/alert.service';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  private readonly authService = inject(AuthService);
  private readonly alertService = inject(AlertService);

  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);

  readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email,
        Validators.maxLength(255),
      ],
    }),
  });

  onSubmit(): void {
    if (this.isSubmitting() || this.isSubmitted()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email } = this.form.getRawValue();

    this.isSubmitting.set(true);

    this.authService
      .forgotPassword(email)
      .pipe(
        finalize(() => {
          this.isSubmitting.set(false);
        }),
      )
      .subscribe({
        next: () => {
          this.isSubmitted.set(true);
        },
        error: (error: unknown) => {
          void this.alertService.showApiError(
            error,
            'Unable to request password reset',
          );
        },
      });
  }
}