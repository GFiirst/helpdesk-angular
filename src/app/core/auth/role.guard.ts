import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AlertService } from '../notifications/alert.service';
import { UserRole } from './auth.models';
import { AuthService } from './auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const alertService = inject(AlertService);
  const router = inject(Router);

  return authService.ensureSession().pipe(
    map((user) => {
      if (!user) {
        return router.createUrlTree(['/login']);
      }

      const allowedRoles = route.data['roles'] as UserRole[] | undefined;

      if (allowedRoles?.length && authService.hasAnyRole(allowedRoles)
      ) {
        return router.createUrlTree(['/forbidden']);
      }

      return true;
    }),
    catchError((error: unknown) => {
      void alertService.showApiError(
        error,
        'Unable to verify session',
      );

      return of(false);
    }),
  );
};