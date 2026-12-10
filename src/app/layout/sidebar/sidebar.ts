import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { AlertService } from '../../core/notifications/alert.service';
import { ProfileDialog } from '../../features/profile/components/profile-dialog/profile-dialog';
import { PAGE_ACCESS } from '../../core/auth/page-access';
import { UserRole } from '../../core/auth/auth.models';

@Component({
  selector: 'app-sidebar',
  imports: [ProfileDialog, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  host: { class: 'block min-h-0' },
})
export class Sidebar {
  private readonly authService = inject(AuthService);
  private readonly alertService = inject(AlertService);
  private readonly router = inject(Router);

  readonly user = this.authService.user;
  readonly isLoggingOut = signal(false);
  readonly isProfileOpen = signal(false);
  readonly pageAccess = PAGE_ACCESS;

  canAccess(roles: readonly UserRole[]): boolean {
    return this.authService.hasAnyRole(roles);
  }

  logout(): void {
    if (this.isLoggingOut()) {
      return;
    }

    this.isLoggingOut.set(true);
    this.authService.logout().pipe(
      finalize(() => this.isLoggingOut.set(false)),
    ).subscribe({
      next: () => {
        void this.router.navigateByUrl('/login', { replaceUrl: true });
      },
      error: (error: unknown) => {
        void this.alertService.showApiError(error, 'Unable to sign out');
      },
    });
  }
}
