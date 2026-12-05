import { UUID } from './common';

export interface UserProfile {
  id: UUID | number;
  email: string;
  nombres?: string;
  apellidos?: string;
  first_name?: string;
  last_name?: string;
  document_type?: string;
  document_number?: string;
  phone?: string;
  country?: string;
  region?: string;
  city?: string;
  profession?: string;
  employer?: string;
  avatar_url?: string;
  is_staff?: boolean;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  document_type?: string;
  document_number?: string;
  phone?: string;
  country?: string;
  region?: string;
  city?: string;
  profession?: string;
  employer?: string;
  avatar_url?: string;
}

export interface RegisterResponse {
  user: Pick<UserProfile, 'id' | 'nombres' | 'apellidos' | 'email'>;
  tokens: AuthTokens;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  refresh: string;
  access: string;
  user: Pick<UserProfile, 'id' | 'first_name' | 'last_name' | 'email'>;
}

export interface RefreshTokenRequest {
  refresh: string;
}

export interface RefreshTokenResponse {
  access: string;
  refresh?: string;
}

export interface VerifyTokenRequest {
  token: string;
}