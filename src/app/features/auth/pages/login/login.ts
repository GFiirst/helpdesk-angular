import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../../core/auth/auth.service';
import { LoginCredentials } from '../../../../core/auth/auth.models';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);

  readonly showPassword = signal(false);

  readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email,
        Validators.maxLength(255),
      ],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  entrar() {
      if (this.form.invalid) {
        this.form.markAllAsTouched();
        return;
      }

      const credentials = this.form.getRawValue();

      this.authService.login(credentials).subscribe({
        next: (response) => {

        },
        error: (error) => {

        },
      });
  }
}
