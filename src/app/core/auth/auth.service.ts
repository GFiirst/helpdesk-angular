import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.generated';
import { AuthUser, LoginCredentials } from './auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly authUrl = `${environment.apiUrl}/auth`;

  login(credentials: LoginCredentials) {
    return this.http.post<{ userInfo: AuthUser }>(
      `${this.authUrl}/login`,
      credentials,
      { withCredentials: true },
    );
  }

  validate() {
    return this.http.get<AuthUser>(
      `${this.authUrl}/validate`,
      { withCredentials: true },
    );
  }
}