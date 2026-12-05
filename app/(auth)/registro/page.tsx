'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { RegisterRequest } from '@/types/auth';
import Image from 'next/image';
export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState<RegisterRequest>({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    document_type: '',
    document_number: '',
    phone: '',
    country: '',
    region: '',
    city: '',
    profession: '',
    employer: '',
    avatar_url: '',
  });

  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: keyof RegisterRequest, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (form.password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setSubmitting(true);
    try {
      const payload: RegisterRequest = {
        ...form,
        email: form.email.trim(),
      };
      await register(payload);
      router.push('/');
    } catch (err: any) {
      setError(
        err?.status === 409
          ? 'Ya existe una cuenta registrada con este correo electrónico.'
          : err?.message || 'No se pudo completar el registro.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  px-4 py-12">
      
      <div className="max-w-md w-full bg-black rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
        <Image className='mx-auto' src="/logo.png" width={150} alt="Logo" height={150}/>
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold text-white">Crear Cuenta</h1>
          <p className="text-sm text-white">Completa tus datos para registrarte</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white mb-1">Nombres</label>
              <input
                type="text"
                value={form.first_name || ''}
                onChange={(e) => updateField('first_name', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">Apellidos</label>
              <input
                type="text"
                value={form.last_name || ''}
                onChange={(e) => updateField('last_name', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white mb-1">
                Correo electrónico *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">Teléfono</label>
              <input
                type="tel"
                value={form.phone || ''}
                onChange={(e) => updateField('phone', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white mb-1">
                Contraseña *
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">
                Confirmar contraseña *
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white mb-1">
                Tipo de documento
              </label>
              <input
                type="text"
                placeholder="Cédula, DNI, Pasaporte..."
                value={form.document_type || ''}
                onChange={(e) => updateField('document_type', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">
                Número de documento
              </label>
              <input
                type="text"
                value={form.document_number || ''}
                onChange={(e) => updateField('document_number', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-white mb-1">País</label>
              <input
                type="text"
                value={form.country || ''}
                onChange={(e) => updateField('country', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">
                Departamento
              </label>
              <input
                type="text"
                value={form.region || ''}
                onChange={(e) => updateField('region', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">Ciudad</label>
              <input
                type="text"
                value={form.city || ''}
                onChange={(e) => updateField('city', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white mb-1">Profesión</label>
              <input
                type="text"
                value={form.profession || ''}
                onChange={(e) => updateField('profession', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white mb-1">Empresa</label>
              <input
                type="text"
                value={form.employer || ''}
                onChange={(e) => updateField('employer', e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white mb-1">
              URL de Avatar (opcional)
            </label>
            <input
              type="url"
              value={form.avatar_url || ''}
              onChange={(e) => updateField('avatar_url', e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs text-white">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            {submitting ? 'Registrando...' : 'Crear Cuenta'}
          </button>
        </form>

        <p className="text-center text-xs text-white">
          ¿Ya tienes una cuenta?{' '}
          <Link href="/login" className="text-indigo-600 hover:underline font-medium text-white">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}