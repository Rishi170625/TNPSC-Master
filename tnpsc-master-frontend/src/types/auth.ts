export type Role = 'ROLE_STUDENT' | 'ROLE_FACULTY' | 'ROLE_ADMIN';

export interface AuthUser {
  userId: number;
  fullName: string;
  email: string;
  role: Role;
}

export interface AuthResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  details?: string[] | null;
}
