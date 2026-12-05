'use client';

import Link from 'next/link';
import { useEnrollments } from '@/hooks/useEnrollments';
import { useCourses } from '@/hooks/useCatalog';
import { useCertificates } from '@/hooks/useAssessments';

export default function StudentCoursesPage() {
  const { data: enrollments = [], isLoading } = useEnrollments();
  const { data: courses = [] } = useCourses();
  const { data: certificates = [] } = useCertificates();

  const courseMap = new Map(courses.map((c) => [String(c.id), c]));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Mis Cursos Inscritos</h1>

      {isLoading ? (
        <p className="text-slate-500">Cargando tus inscripciones...</p>
      ) : enrollments.length === 0 ? (
        <div className="p-8 bg-white border rounded-xl text-center space-y-3">
          <p className="text-slate-600">Aún no estás inscrito en ningún curso.</p>
          <Link
            href="/cursos"
            className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg"
          >
            Explorar Catálogo
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((enrollment) => {
            const course = courseMap.get(String(enrollment.course));
            const progress = enrollment.progress_percent ?? 0;

            return (
              <div
                key={enrollment.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h2 className="font-bold text-slate-900">
                    {course?.title || `Curso #${enrollment.course}`}
                  </h2>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500">Progreso: {progress}%</p>
                </div>

                <Link
                  href={`/aula/${enrollment.course}`}
                  className="block text-center py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
                >
                  Continuar Aprendiendo
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {certificates.length > 0 && (
        <section className="space-y-3 pt-6 border-t">
          <h2 className="text-xl font-bold text-slate-900">Mis Certificados</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="p-4 bg-white border rounded-xl flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-800">Folio: {cert.code}</p>
                  <p className="text-xs text-slate-500">Estado: {cert.status}</p>
                </div>
                <Link
                  href="/certificados/verificar"
                  className="text-sm text-indigo-600 hover:underline font-medium"
                >
                  Validar
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}