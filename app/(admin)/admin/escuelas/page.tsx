'use client';

import React, { useState } from 'react';
import {
  useSchools,
  useCreateSchool,
  useUpdateSchool,
  useDeleteSchool,
} from '@/hooks/useCatalog';
import { DataTable } from '@/components/admin/DataTable';
import { School } from '@/types/catalog';

export default function AdminSchoolsPage() {
  const { data: schools = [], isLoading } = useSchools();
  const createSchool = useCreateSchool();
  const updateSchool = useUpdateSchool();
  const deleteSchool = useDeleteSchool();

  const [form, setForm] = useState<School | null>(null);
  const [isNew, setIsNew] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    if (isNew) {
      await createSchool.mutateAsync(form);
    } else {
      await updateSchool.mutateAsync({ slug: form.slug, data: form });
    }
    setForm(null);
  };

  return (
    <div className="space-y-6">
      <DataTable
        title="Escuelas"
        data={schools}
        isLoading={isLoading}
        searchField="name"
        onCreate={() => {
          setIsNew(true);
          setForm({ slug: '', name: '', description: '', sort_order: 1, is_active: true });
        }}
        onEdit={(school) => {
          setIsNew(false);
          setForm(school);
        }}
        onDelete={(school) => {
          if (confirm(`¿Desactivar escuela "${school.name}"?`)) {
            deleteSchool.mutate(school.slug);
          }
        }}
        columns={[
          { key: 'name', header: 'Nombre' },
          { key: 'slug', header: 'Slug' },
          { key: 'sort_order', header: 'Orden' },
          {
            key: 'is_active',
            header: 'Estado',
            render: (s) => (s.is_active !== false ? 'Activa' : 'Inactiva'),
          },
        ]}
      />

      {form && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl"
          >
            <h2 className="text-lg font-bold">{isNew ? 'Nueva Escuela' : 'Editar Escuela'}</h2>
            <div>
              <label className="block text-xs font-medium mb-1">Nombre *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Slug *</label>
              <input
                required
                disabled={!isNew}
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm disabled:bg-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Descripción</label>
              <textarea
                rows={3}
                value={form.description || ''}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setForm(null)}
                className="px-4 py-2 text-sm border rounded-lg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}