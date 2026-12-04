export type UserRole = 'user' | 'agent' | 'manager' | 'admin';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  roles: UserRole[];
}