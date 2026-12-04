import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then(
        (module) => module.AuthLayout,
      ),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login/login').then((module) => module.Login),
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./pages/forgot-password/forgot-password').then(
            (module) => module.ForgotPassword,
          ),
      },
    ],
  },
];