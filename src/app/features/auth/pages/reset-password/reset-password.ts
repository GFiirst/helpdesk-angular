import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { AlertService } from '../../../../core/notifications/alert.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-reset-password',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  private readonly route = inject(ActivatedRoute);
  private readonly authService = inject(AuthService);
  private readonly alertService = inject(AlertService);

  readonly token = this.route.snapshot.queryParamMap.get('token');
  readonly showPassword = signal(false);
  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);

  readonly form = new FormGroup(
    {
      newPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(6), Validators.maxLength(100)],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    },
    {
      validators: (group) => {
        const password = group.get('newPassword')?.value;
        const confirmation = group.get('confirmPassword')?.value;

        return password === confirmation ? null : { passwordMismatch: true };
      },
    },
  );

  onSubmit(): void {
    if (!this.token || this.isSubmitting() || this.isSubmitted()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { newPassword } = this.form.getRawValue();
    this.isSubmitting.set(true);

    this.authService.resetPassword(this.token, newPassword)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.authService.clearSession();
          this.form.reset();
          this.isSubmitted.set(true);
        },
        error: (error: unknown) => {
          void this.alertService.showApiError(error, 'Unable to reset password');
        },
      });
  }
}
