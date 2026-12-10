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
        path: 'tickets/new',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.ticketCreate },
        loadComponent: () =>
          import('./features/tickets/pages/ticket-create/ticket-create')
            .then((module) => module.TicketCreate),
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
        path: 'my-work',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.myWork },
        loadComponent: () =>
          import('./features/tickets/pages/my-work/my-work')
            .then((module) => module.MyWork),
      },
      {
        path: 'support-teams',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.teams },
        loadComponent: () =>
          import('./features/support-teams/pages/team-list/team-list')
            .then((module) => module.TeamList),
      },
      {
        path: 'ticket-categories',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.categories },
        loadComponent: () =>
          import('./features/ticket-categories/pages/category-list/category-list')
            .then((module) => module.CategoryList),
      },
      {
        path: 'sla-policies',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.slaPolicies },
        loadComponent: () =>
          import('./features/sla-policies/pages/sla-policy-list/sla-policy-list')
            .then((module) => module.SlaPolicyList),
      },
      {
        path: 'users',
        canActivate: [roleGuard],
        data: { roles: PAGE_ACCESS.users },
        loadComponent: () =>
          import('./features/users/pages/user-list/user-list')
            .then((module) => module.UserList),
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
