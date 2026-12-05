'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCourse } from '@/hooks/useCatalog';
import { useLessonPreviews } from '@/hooks/useClassroom';
import { useEnrollments } from '@/hooks/useEnrollments';
import { useAuth } from '@/context/AuthContext';

export default function CourseDetailClient() {
  const { courseId } = useParams<{ courseId: string }>();
  const { isAuthenticated } = useAuth();
  const { data: course, isLoading } = useCourse(courseId);
  const { data: previews = [] } = useLessonPreviews(courseId);
  const { data: enrollments = [] } = useEnrollments();

  if (isLoading || !course) return <div className="p-8">Cargando curso...</div>;

  const isEnrolled =
    isAuthenticated && enrollments.some((e) => String(e.course) === String(course.id));

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <div className="bg-slate-900 text-white rounded-2xl p-8 grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-2 space-y-4">
          <span className="px-3 py-1 bg-indigo-600 rounded-full text-xs font-medium">
            {course.modality} • {course.level || 'Todos los niveles'}
          </span>
          <h1 className="text-3xl font-bold">{course.title}</h1>
          <p className="text-slate-300">{course.short_description}</p>
          <div className="text-sm text-slate-400">
            Duración: {course.duration_hours} horas • Nota aprobatoria: {course.passing_score ?? 70}%
          </div>
        </div>

        <div className="bg-white text-slate-900 p-6 rounded-xl space-y-4">
          <div className="text-3xl font-bold">
            {Number(course.price || 0) === 0
              ? 'Gratuito'
              : `${course.currency || 'USD'} ${Number(course.price).toFixed(2)}`}
          </div>

          {isEnrolled ? (
            <Link
              href={`/aula/${course.id}`}
              className="block w-full text-center py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg"
            >
              Ir al Aula Virtual
            </Link>
          ) : (
            <Link
              href={`/checkout/${course.id}`}
              className="block w-full text-center py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg"
            >
              Inscribirme Ahora
            </Link>
          )}
        </div>
      </div>

      {course.description && (
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">Descripción</h2>
          <p className="text-slate-700 whitespace-pre-line">{course.description}</p>
        </section>
      )}

      {previews.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Lecciones de Vista Previa (Gratis)</h2>
          <div className="divide-y border rounded-xl bg-white">
            {previews.map((lesson) => (
              <div key={lesson.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">{lesson.title}</p>
                  <p className="text-xs text-slate-500">{lesson.duration_minutes ?? 0} min</p>
                </div>
                <span className="text-xs px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md font-medium">
                  Preview
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}