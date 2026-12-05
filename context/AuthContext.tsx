'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile, LoginRequest, RegisterRequest } from '@/types/auth';
import { authService } from '@/services/auth.service';
import { setAccessToken } from '@/lib/api-client';

const API_BASE_URL = 'https://backend.speedfast.express';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const clearSession = useCallback(() => {
    setUser(null);
    setAccessToken(null);
  }, []);

  const bootstrapSession = useCallback(async () => {
    try {
      const refreshRes = await fetch(`${API_BASE_URL}/api/auth/refresh/`, {
        method: 'POST',
        credentials: 'include', // include if refresh token is in an HTTP-only cookie
      });

      if (!refreshRes.ok) {
        clearSession();
        return;
      }

      const { access } = await refreshRes.json();
      setAccessToken(access);
      const profile = await authService.getProfile();
      setUser(profile);
    } catch {
      clearSession();
    } finally {
      setIsLoading(false);
    }
  }, [clearSession]);

  useEffect(() => {
    bootstrapSession();
  }, [bootstrapSession]);

  const login = async (credentials: LoginRequest) => {
    const res = await authService.login(credentials);
    setUser(res.user);
    router.refresh();
  };

  const register = async (data: RegisterRequest) => {
    const res = await authService.register(data);
    setUser(res.user);
    router.refresh();
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      clearSession();
      router.push('/login');
      router.refresh();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};