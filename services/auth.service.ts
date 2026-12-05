import { apiClient, setAccessToken } from '@/lib/api-client';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  VerifyTokenRequest,
  UserProfile,
} from '@/types/auth';

const BACKEND_URL = 'https://backend.speedfast.express';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignorar errores de cuota o modo privado restringido
  }
}

function removeStorage(key: string) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignorar errores de storage
  }
}

export const tokenStorage = {
  getAccessToken: (): string | null => {
    return readStorage(ACCESS_TOKEN_KEY);
  },
  getRefreshToken: (): string | null => {
    return readStorage(REFRESH_TOKEN_KEY);
  },
  setTokens: (access?: string | null, refresh?: string | null) => {
    if (access) {
      writeStorage(ACCESS_TOKEN_KEY, access);
    }
    if (refresh) {
      writeStorage(REFRESH_TOKEN_KEY, refresh);
    }
  },
  clearTokens: () => {
    removeStorage(ACCESS_TOKEN_KEY);
    removeStorage(REFRESH_TOKEN_KEY);
  },
};

function persistAuthTokens(access?: string | null, refresh?: string | null) {
  if (access) {
    setAccessToken(access);
  }
  tokenStorage.setTokens(access, refresh);
}

export const authService = {
  register: async (payload: RegisterRequest): Promise<RegisterResponse> => {
    const res = await apiClient<RegisterResponse>('/api/auth/register/', {
      method: 'POST',
      body: JSON.stringify(payload),
      skipAuth: true,
    });

    persistAuthTokens(res.tokens?.access, res.tokens?.refresh);
    return res;
  },

  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const res = await fetch(`${BACKEND_URL}/api/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || 'Error de autenticación');
    }

    const accessToken = data.access ?? data.tokens?.access;
    const refreshToken = data.refresh ?? data.tokens?.refresh;
    persistAuthTokens(accessToken, refreshToken);
    return data;
  },

  obtainTokenDirect: async (payload: LoginRequest) => {
    const data = await apiClient<{ refresh: string; access: string }>('/api/auth/token/', {
      method: 'POST',
      body: JSON.stringify(payload),
      skipAuth: true,
    });

    persistAuthTokens(data.access, data.refresh);
    return data;
  },

  verify: (payload: VerifyTokenRequest) =>
    apiClient<Record<string, never>>('/api/auth/verify/', {
      method: 'POST',
      body: JSON.stringify(payload),
      skipAuth: true,
    }),

  getProfile: () => apiClient<UserProfile>('/api/auth/profile/'),

  logout: async () => {
    const refreshToken = tokenStorage.getRefreshToken();

    try {
      await fetch(`${BACKEND_URL}/api/auth/logout/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(refreshToken ? { refresh: refreshToken } : {}),
      });
    } finally {
      tokenStorage.clearTokens();
      setAccessToken(null);
    }
  },
};