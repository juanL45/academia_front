'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const NAV_GROUPS = [
  {
    title: 'General',
    items: [
      { label: 'Dashboard & Reportes', href: '/admin/reportes' },
      { label: 'Leads de Contacto', href: '/admin/leads' },
      { label: 'Testimonios', href: '/admin/testimonios' },
    ],
  },
  {
    title: 'Académico',
    items: [
      { label: 'Escuelas', href: '/admin/escuelas' },
      { label: 'Instructores', href: '/admin/instructores' },
      { label: 'Cursos', href: '/admin/cursos' },
      { label: 'Ediciones', href: '/admin/ediciones' },
      { label: 'Módulos y Lecciones', href: '/admin/aula' },
      { label: 'Clases en Vivo', href: '/admin/sesiones-vivo' },
      { label: 'Evaluaciones', href: '/admin/evaluaciones' },
      { label: 'Certificados', href: '/admin/certificados' },
    ],
  },
  {
    title: 'Comercial y B2B',
    items: [
      { label: 'Empresas (B2B)', href: '/admin/empresas' },
      { label: 'Programas Corporativos', href: '/admin/programas' },
      { label: 'Cupones', href: '/admin/cupones' },
      { label: 'Órdenes y Pagos', href: '/admin/ordenes' },
      { label: 'Inscripciones', href: '/admin/inscripciones' },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 min-h-screen flex flex-col justify-between p-4">
      <div className="space-y-6 overflow-y-auto">
        <div className="px-2 py-1 border-b border-slate-800">
          <h2 className="text-lg font-bold tracking-tight">Academia Admin</h2>
          <p className="text-xs text-slate-400 truncate">{user?.email}</p>
        </div>

        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {group.title}
            </p>
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white font-medium'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      <button
        onClick={logout}
        className="mt-6 w-full py-2 px-3 rounded-md bg-slate-800 hover:bg-red-600 text-sm text-left transition-colors"
      >
        Cerrar Sesión
      </button>
    </aside>
  );
}