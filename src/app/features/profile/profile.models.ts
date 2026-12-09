import { AuthUser } from '../../core/auth/auth.models';

export interface ProfileUpdate {
  name?: string;
  email?: string;
  newPassword?: string;
}

export interface ProfileUpdateResponse {
  profile: AuthUser;
  reauthenticationRequired: boolean;
}
