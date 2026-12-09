import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthUser } from '../../core/auth/auth.models';
import { environment } from '../../../environments/environment.generated';
import { ProfileUpdate, ProfileUpdateResponse } from './profile.models';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly profileUrl = `${environment.apiUrl}/users/me`;

  getProfile() {
    return this.http.get<AuthUser>(this.profileUrl);
  }

  updateProfile(payload: ProfileUpdate) {
    return this.http.patch<ProfileUpdateResponse>(this.profileUrl, payload);
  }
}
