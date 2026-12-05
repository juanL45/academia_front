'use client';

import React, { useState } from 'react';
import {
  useCourses,
  useCreateCourse,
  useUpdateCourse,
  useDeleteCourse,
  useSchools,
} from '@/hooks/useCatalog';
import { DataTable, Column } from '@/components/admin/DataTable';
import { Course } from '@/types/catalog';

export default function AdminCoursesPage() {
  const { data: courses = [], isLoading } = useCourses();
  const { data: schools = [] } = useSchools();
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();
  const deleteCourse = useDeleteCourse();

  const [editing, setEditing] = useState<Partial<Course> | null>(null);

  const columns: Column<Course>[] = [
    { key: 'title', header: 'Título' },
    { key: 'slug', header: 'Slug' },
    { key: 'modality', header: 'Modalidad' },
    { key: 'duration_hours', header: 'Horas' },
    {
      key: 'price',
      header: 'Precio',
      render: (c) => `${c.currency || 'USD'} ${Number(c.price || 0).toFixed(2)}`,
    },
    {
      key: 'is_active',
      header: 'Estado',
      render: (c) => (
        <span
          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
            c.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
          }`}
        >
          {c.is_active ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
  ];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing.id) {
      await updateCourse.mutateAsync({ id: editing.id, data: editing });
    } else {
      await createCourse.mutateAsync(editing as Omit<Course, 'id'>);
    }
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <DataTable
        title="Gestión de Cursos"
        data={courses}
        columns={columns}
        isLoading={isLoading}
        searchField="title"
        onCreate={() =>
          setEditing({
            school: schools[0]?.id || '',
            slug: '',
            title: '',
            duration_hours: 10,
            modality: 'virtual',
            price: 0,
            currency: 'USD',
            is_active: true,
          })
        }
        onEdit={(course) => setEditing(course)}
        onDelete={(course) => {
          if (confirm(`¿Eliminar curso "${course.title}"?`)) {
            deleteCourse.mutate(course.id);
          }
        }}
      />

      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl"
          >
            <h2 className="text-lg font-bold">
              {editing.id ? 'Editar Curso' : 'Nuevo Curso'}
            </h2>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Escuela</label>
              <select
                required
                value={String(editing.school || '')}
                onChange={(e) => setEditing({ ...editing, school: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Seleccione escuela...</option>
                {schools.map((s) => (
                  <option key={s.slug} value={s.id || s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Título</label>
                <input
                  required
                  value={editing.title || ''}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Slug</label>
                <input
                  required
                  value={editing.slug || ''}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Horas</label>
                <input
                  type="number"
                  required
                  value={editing.duration_hours || 0}
                  onChange={(e) =>
                    setEditing({ ...editing, duration_hours: Number(e.target.value) })
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Modalidad</label>
                <input
                  required
                  value={editing.modality || ''}
                  onChange={(e) => setEditing({ ...editing, modality: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Precio</label>
                <input
                  type="number"
                  step="0.01"
                  value={editing.price || 0}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-sm border rounded-lg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={createCourse.isPending || updateCourse.isPending}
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