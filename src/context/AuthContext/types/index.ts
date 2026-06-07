import { ReactNode } from "react"

export interface AuthUser {
  id: number;
  fullName: string | null;
  email: string;
  profileType: number;
  city: string | null;
  state: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface AuthToken {
  type: string;
  token: string;
  expiresAt?: string;
}

export interface AuthData {
  token: AuthToken;
  user: AuthUser;
}

export interface AuthContextType {
  auth: AuthData | null;
  login: (token: AuthToken, user: AuthUser) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (fields: Partial<AuthUser>) => Promise<void>;
  loading: boolean;
}

export interface AuthProviderProps {
  children: ReactNode;
}