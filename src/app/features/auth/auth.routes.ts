import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'entrar',
    loadComponent: () =>
      import('./pages/login/login').then((module) => module.Login),
  },
];