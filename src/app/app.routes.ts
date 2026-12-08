import { Routes } from '@angular/router';
import { roleGuard } from './core/auth/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'overview',
    pathMatch: 'full',
  },
  {
    path: '',
    loadChildren: () =>
      import('./features/auth/auth.routes')
        .then((module) => module.authRoutes),
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/app-layout/app-layout').then((module) => module.AppLayout),
    children: [
      {
        path: 'overview',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/overview/pages/overview/overview')
            .then((module) => module.Overview),
      },
      {
        path: 'admin',
        canActivate: [roleGuard],
        data: { roles: ['admin'] },
        loadComponent: () =>
          import('./features/overview/pages/overview/overview')
            .then((module) => module.Overview),
      },
    ],
  },
  {
    path: 'forbidden',
    loadComponent: () =>
      import('./features/errors/pages/forbidden/forbidden')
        .then((module) => module.Forbidden),
  },
];
