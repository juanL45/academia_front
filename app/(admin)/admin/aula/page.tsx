'use client';

import React, { useState } from 'react';
import { useCourses } from '@/hooks/useCatalog';
import {
  useModules,
  useCreateModule,
  useDeleteModule,
  useLessons,
  useCreateLesson,
  useDeleteLesson,
  useLessonResources,
  useCreateLessonResource,
} from '@/hooks/useClassroom';
import { DataTable } from '@/components/admin/DataTable';

export default function AdminClassroomBuilderPage() {
  const { data: courses = [] } = useCourses();
  const { data: modules = [], isLoading: loadingModules } = useModules();
  const { data: lessons = [], isLoading: loadingLessons } = useLessons();
  const { data: resources = [], isLoading: loadingResources } = useLessonResources();

  const createModule = useCreateModule();
  const deleteModule = useDeleteModule();
  const createLesson = useCreateLesson();
  const deleteLesson = useDeleteLesson();
  const createResource = useCreateLessonResource();

  const [selectedCourse, setSelectedCourse] = useState('');
  const [moduleTitle, setModuleTitle] = useState('');

  const [lessonCourse, setLessonCourse] = useState('');
  const [lessonModule, setLessonModule] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonVideoRef, setLessonVideoRef] = useState('');
  const [lessonPreview, setLessonPreview] = useState(false);

  const [resLesson, setResLesson] = useState('');
  const [resTitle, setResTitle] = useState('');
  const [resPath, setResPath] = useState('');

  const handleAddModule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !moduleTitle.trim()) return;
    await createModule.mutateAsync({
      course: selectedCourse,
      title: moduleTitle.trim(),
      sort_order: modules.length + 1,
    });
    setModuleTitle('');
  };

  const handleAddLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonCourse || !lessonModule || !lessonTitle.trim()) return;
    await createLesson.mutateAsync({
      course: lessonCourse,
      module: lessonModule,
      title: lessonTitle.trim(),
      video_ref: lessonVideoRef.trim() || undefined,
      is_preview: lessonPreview,
      sort_order: lessons.length + 1,
    });
    setLessonTitle('');
    setLessonVideoRef('');
  };

  const handleAddResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resLesson || !resTitle.trim() || !resPath.trim()) return;
    await createResource.mutateAsync({
      lesson: resLesson,
      title: resTitle.trim(),
      file_path: resPath.trim(),
    });
    setResTitle('');
    setResPath('');
  };

  return (
    <div className="space-y-8">
      {/* Modules */}
      <section className="space-y-4">
        <form
          onSubmit={handleAddModule}
          className="bg-white p-4 rounded-xl border flex flex-wrap gap-3 items-end"
        >
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-medium mb-1">Curso</label>
            <select
              required
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Seleccionar curso...</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-medium mb-1">Nuevo Módulo</label>
            <input
              required
              placeholder="Ej. Módulo 1: Introducción"
              value={moduleTitle}
              onChange={(e) => setModuleTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg"
          >
            + Agregar Módulo
          </button>
        </form>

        <DataTable
          title="Módulos"
          data={modules}
          isLoading={loadingModules}
          searchField="title"
          onDelete={(m) => deleteModule.mutate(m.id)}
          columns={[
            { key: 'title', header: 'Módulo' },
            { key: 'course', header: 'Curso ID' },
            { key: 'sort_order', header: 'Orden' },
          ]}
        />
      </section>

      {/* Lessons */}
      <section className="space-y-4">
        <form
          onSubmit={handleAddLesson}
          className="bg-white p-4 rounded-xl border grid sm:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-medium mb-1">Curso</label>
            <select
              required
              value={lessonCourse}
              onChange={(e) => setLessonCourse(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Curso...</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Módulo</label>
            <select
              required
              value={lessonModule}
              onChange={(e) => setLessonModule(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Módulo...</option>
              {modules
                .filter((m) => !lessonCourse || String(m.course) === lessonCourse)
                .map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Título Lección</label>
            <input
              required
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">URL Video (Embed)</label>
            <input
              value={lessonVideoRef}
              onChange={(e) => setLessonVideoRef(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs">
              <input
                type="checkbox"
                checked={lessonPreview}
                onChange={(e) => setLessonPreview(e.target.checked)}
              />
              Preview
            </label>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg"
            >
              + Lección
            </button>
          </div>
        </form>

        <DataTable
          title="Lecciones"
          data={lessons}
          isLoading={loadingLessons}
          searchField="title"
          onDelete={(l) => deleteLesson.mutate(l.id)}
          columns={[
            { key: 'title', header: 'Lección' },
            { key: 'module', header: 'Módulo ID' },
            {
              key: 'is_preview',
              header: 'Vista Previa',
              render: (l) => (l.is_preview ? 'Sí' : 'No'),
            },
          ]}
        />
      </section>

      {/* Lesson Resources */}
      <section className="space-y-4">
        <form
          onSubmit={handleAddResource}
          className="bg-white p-4 rounded-xl border grid sm:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-medium mb-1">Lección</label>
            <select
              required
              value={resLesson}
              onChange={(e) => setResLesson(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Seleccionar lección...</option>
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Título Recurso</label>
            <input
              required
              value={resTitle}
              onChange={(e) => setResTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Ruta / URL Archivo</label>
            <input
              required
              value={resPath}
              onChange={(e) => setResPath(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg"
          >
            + Recurso
          </button>
        </form>

        <DataTable
          title="Recursos Descargables"
          data={resources}
          isLoading={loadingResources}
          searchField="title"
          columns={[
            { key: 'title', header: 'Título' },
            { key: 'file_path', header: 'Archivo' },
            { key: 'lesson', header: 'Lección ID' },
          ]}
        />
      </section>
    </div>
  );
}