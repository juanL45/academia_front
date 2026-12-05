'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();

  if (pathname?.startsWith('/admin')) return null;

  const isAdmin = Boolean(user?.is_staff);

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Cursos', href: '/cursos' },
    { label: 'Verificar Certificado', href: '/certificados/verificar' },
    ...(isAuthenticated
      ? [
          { label: 'Mis Cursos', href: '/mis-cursos' },
          { label: 'Empresas B2B', href: '/empresas' },
          ...(isAdmin ? [{ label: 'Admin', href: '/admin/reportes' }] : []),
        ]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 bg-black border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold text-white tracking-tight">
          Enviro IQ - Academy
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:inline text-xs text-slate-500">
                {user?.first_name || user?.nombres || user?.email}
              </span>
              <button
                type="button"
                onClick={logout}
                className="px-3.5 py-1.5 text-xs font-medium border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:text-indigo-600"
              >
                Ingresar
              </Link>
              <Link
                href="/registro"
                className="px-4 py-1.5 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              >
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}