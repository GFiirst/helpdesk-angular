import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import {Observable, catchError, finalize, of, shareReplay, tap, throwError} from 'rxjs';
import { environment } from '../../../environments/environment.generated';
import { AuthUser, LoginCredentials, UserRole } from './auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly authUrl = `${environment.apiUrl}/auth`;

  private readonly userState = signal<AuthUser | null>(null);

  private validationRequest: Observable<AuthUser | null> | null = null;

  private refreshRequest: Observable<unknown> | null = null;

  readonly user = this.userState.asReadonly();

  login(credentials: LoginCredentials) {
    return this.http
      .post<{ userInfo: AuthUser }>(
        `${this.authUrl}/login`,
        credentials
      )
      .pipe(
        tap((response) => {
          this.userState.set(response.userInfo);
        }),
      );
  }

  forgotPassword(email: string): Observable<unknown> {
    return this.http.post<unknown>(
      `${this.authUrl}/forgot-password`,
      { email }
    );
  }

  resetPassword(token: string, newPassword: string): Observable<unknown> {
    return this.http.post<unknown>(
      `${this.authUrl}/reset-password`,
      { token, newPassword }
    );
  }

  logout(): Observable<unknown> {
    return this.http.post<unknown>(`${this.authUrl}/logout`, null).pipe(
      tap(() => this.clearSession()),
    );
  }

  validate() {
    return this.http
      .get<AuthUser>(`${this.authUrl}/validate`, {
        withCredentials: true,
      })
      .pipe(
        tap((user) => {
          this.userState.set(user);
        }),
      );
  }

  refresh(): Observable<unknown> {
    if (!this.refreshRequest) {
      this.refreshRequest = this.http
        .post<unknown>(
          `${this.authUrl}/refresh`,
          null
        )
        .pipe(
          finalize(() => {
            this.refreshRequest = null;
          }),
          shareReplay({
            bufferSize: 1,
            refCount: false,
          }),
        );
    }

    return this.refreshRequest;
  }

  updateUser(user: AuthUser): void {
    this.userState.set(user);
  }

  clearSession(): void {
    this.userState.set(null);
  }

  ensureSession(): Observable<AuthUser | null> {
    const user = this.user();

    if (user) {
      return of(user);
    }

    if (this.validationRequest) {
      return this.validationRequest;
    }

    this.validationRequest = this.validate().pipe(
      catchError((error: unknown) => {
        if (
          error instanceof HttpErrorResponse &&
          error.status === 401
        ) {
          this.userState.set(null);
          return of(null);
        }

        return throwError(() => error);
      }),
      finalize(() => {
        this.validationRequest = null;
      }),
      shareReplay({ bufferSize: 1, refCount: true }),
    );

    return this.validationRequest;
  }

  hasAnyRole(allowedRoles: readonly UserRole[]): boolean {
    return (
      this.user()?.roles.some((role) => allowedRoles.includes(role))
      ?? false
    );
  }
}
