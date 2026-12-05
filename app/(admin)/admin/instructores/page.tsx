'use client';

import React, { useState } from 'react';
import {
  useInstructors,
  useCreateInstructor,
  useUpdateInstructor,
  useDeleteInstructor,
} from '@/hooks/useCatalog';
import { DataTable } from '@/components/admin/DataTable';
import { Instructor } from '@/types/catalog';

export default function AdminInstructorsPage() {
  const { data: instructors = [], isLoading } = useInstructors();
  const createInstructor = useCreateInstructor();
  const updateInstructor = useUpdateInstructor();
  const deleteInstructor = useDeleteInstructor();

  const [form, setForm] = useState<Partial<Instructor> | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    if (form.id) {
      await updateInstructor.mutateAsync({ id: form.id, data: form });
    } else {
      await createInstructor.mutateAsync(form as Omit<Instructor, 'id'>);
    }
    setForm(null);
  };

  return (
    <div className="space-y-6">
      <DataTable
        title="Instructores"
        data={instructors}
        isLoading={isLoading}
        searchField="full_name"
        onCreate={() => setForm({ full_name: '', headline: '', bio: '', is_active: true })}
        onEdit={(inst) => setForm(inst)}
        onDelete={(inst) => {
          if (confirm(`¿Eliminar instructor "${inst.full_name}"?`)) {
            deleteInstructor.mutate(inst.id);
          }
        }}
        columns={[
          { key: 'full_name', header: 'Nombre Completo' },
          { key: 'headline', header: 'Especialidad' },
          {
            key: 'is_active',
            header: 'Estado',
            render: (i) => (i.is_active !== false ? 'Activo' : 'Inactivo'),
          },
        ]}
      />

      {form && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl"
          >
            <h2 className="text-lg font-bold">
              {form.id ? 'Editar Instructor' : 'Nuevo Instructor'}
            </h2>
            <div>
              <label className="block text-xs font-medium mb-1">Nombre Completo *</label>
              <input
                required
                value={form.full_name || ''}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Titular / Cargo</label>
              <input
                value={form.headline || ''}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={form.linkedin_url || ''}
                onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Biografía</label>
              <textarea
                rows={3}
                value={form.bio || ''}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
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