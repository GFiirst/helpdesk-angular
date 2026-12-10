import { Routes } from '@angular/router';
import { roleGuard } from './core/auth/role.guard';
import { PAGE_ACCESS } from './core/auth/page-access';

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
        data: { roles: PAGE_ACCESS.overview},
        loadComponent: () =>
          import('./features/overview/pages/overview/overview')
            .then((module) => module.Overview),
      },
      {
        path: 'tickets',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.ticketList},
        loadComponent: () =>
          import('./features/tickets/pages/ticket-list/ticket-list')
            .then((module) => module.TicketList),
      },
      {
        path: 'branches',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.branches },
        loadComponent: () =>
          import('./features/branches/pages/branch-list/branch-list')
            .then((module) => module.BranchList),
      },
    ],
  },
  {
    path: 'forbidden',
    loadComponent: () =>
      import('./features/errors/pages/forbidden/forbidden')
        .then((module) => module.Forbidden),
  },
  {
    path: '**',
    redirectTo: 'overview',
  },
];
