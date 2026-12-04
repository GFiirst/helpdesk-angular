import {
  HttpErrorResponse,
  HttpInterceptorFn,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment.generated';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const apiUrl = environment.apiUrl.replace(/\/+$/, '');

  if (!req.url.startsWith(`${apiUrl}/`)) {
    return next(req);
  }

  const authService = inject(AuthService);
  const router = inject(Router);

  const request = req.clone({
    withCredentials: true,
  });

  const endpoint = req.url.split('?')[0];

  const excludedEndpoints = [
    `${apiUrl}/auth/login`,
    `${apiUrl}/auth/refresh`,
    `${apiUrl}/auth/logout`,
    `${apiUrl}/auth/forgot-password`,
    `${apiUrl}/auth/reset-password`,
  ];

  if (excludedEndpoints.includes(endpoint)) {
    return next(request);
  }

  const isSessionValidation =
    endpoint === `${apiUrl}/auth/validate`;

  return next(request).pipe(
    catchError((error: unknown) => {
      if (
        !(error instanceof HttpErrorResponse) ||
        error.status !== 401
      ) {
        return throwError(() => error);
      }

      return authService.refresh().pipe(
        switchMap(() => next(request)),

        catchError((renewalError: unknown) => {
          if (
            renewalError instanceof HttpErrorResponse &&
            renewalError.status === 401
          ) {
            authService.clearSession();

            if (!isSessionValidation) {
              void router.navigateByUrl('/login');
            }
          }

          return throwError(() => renewalError);
        }),
      );
    }),
  );
};