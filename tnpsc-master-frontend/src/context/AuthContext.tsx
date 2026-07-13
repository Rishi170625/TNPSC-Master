import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { loginRequest, registerRequest } from '../api/authApi';
import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from '../types/auth';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function persistSession(auth: AuthResponse) {
  localStorage.setItem('tm_access_token', auth.accessToken);
  localStorage.setItem('tm_refresh_token', auth.refreshToken);
  const user: AuthUser = {
    userId: auth.userId,
    fullName: auth.fullName,
    email: auth.email,
    role: auth.role,
  };
  localStorage.setItem('tm_user', JSON.stringify(user));
  return user;
}

function readStoredUser(): AuthUser | null {
  const raw = localStorage.getItem('tm_user');
  const token = localStorage.getItem('tm_access_token');
  if (!raw || !token) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  // Reading from localStorage is synchronous, so there's no real async init step,
  // but the flag is kept so route guards never flash a "logged out" state on first paint.
  const [isInitializing] = useState(false);

  async function login(payload: LoginPayload) {
    const response = await loginRequest(payload);
    setUser(persistSession(response));
  }

  async function register(payload: RegisterPayload) {
    const response = await registerRequest(payload);
    setUser(persistSession(response));
  }

  function logout() {
    localStorage.removeItem('tm_access_token');
    localStorage.removeItem('tm_refresh_token');
    localStorage.removeItem('tm_user');
    setUser(null);
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isInitializing,
      login,
      register,
      logout,
    }),
    [user, isInitializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
