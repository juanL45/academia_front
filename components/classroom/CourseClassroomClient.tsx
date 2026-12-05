'use client';

import React, { useState, useMemo } from 'react';
import { useModules, useLessons, useLiveSessions } from '@/hooks/useClassroom';
import { useEnrollments, useLessonProgressList } from '@/hooks/useEnrollments';
import { useAssessments, useQuestions, useQuestionOptions } from '@/hooks/useAssessments';
import { LessonPlayer } from '@/components/classroom/LessonPlayer';
import { AssessmentRunner } from '@/components/classroom/AssessmentRunner';
import { Lesson } from '@/types/classroom';
import { Assessment } from '@/types/assessments';

interface CourseClassroomClientProps {
  courseId: string;
}

export function CourseClassroomClient({ courseId }: CourseClassroomClientProps) {
  const { data: enrollments = [] } = useEnrollments();
  const enrollment = enrollments.find((e) => String(e.course) === String(courseId));

  const { data: allModules = [] } = useModules();
  const { data: allLessons = [] } = useLessons();
  const { data: allSessions = [] } = useLiveSessions();
  const { data: allAssessments = [] } = useAssessments();
  const { data: allQuestions = [] } = useQuestions();
  const { data: allOptions = [] } = useQuestionOptions();
  const { data: progressList = [] } = useLessonProgressList(enrollment?.id);

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeAssessment, setActiveAssessment] = useState<Assessment | null>(null);

  const modules = useMemo(
    () =>
      allModules
        .filter((m) => String(m.course) === String(courseId))
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [allModules, courseId]
  );

  const lessons = useMemo(
    () =>
      allLessons
        .filter((l) => String(l.course) === String(courseId))
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [allLessons, courseId]
  );

  const courseAssessments = useMemo(
    () => allAssessments.filter((a) => String(a.course) === String(courseId)),
    [allAssessments, courseId]
  );

  const liveSessions = useMemo(
    () => allSessions.filter((s) => String(s.course) === String(courseId)),
    [allSessions, courseId]
  );

  const completedSet = useMemo(
    () => new Set(progressList.filter((p) => p.completed).map((p) => String(p.lesson))),
    [progressList]
  );

  const currentLesson = activeLesson || (!activeAssessment ? lessons[0] : null);

  if (!enrollment) {
    return (
      <div className="p-8 text-center text-slate-600">
        Verificando acceso al aula o inscripción no encontrada.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-4 gap-6">
      {/* Sidebar Curriculum */}
      <aside className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-4 space-y-5 h-fit">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Tu Progreso</p>
          <p className="text-lg font-bold text-indigo-600">{enrollment.progress_percent ?? 0}%</p>
        </div>

        {modules.map((mod) => {
          const modLessons = lessons.filter((l) => String(l.module) === String(mod.id));
          return (
            <div key={mod.id} className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase text-slate-500">{mod.title}</h3>
              {modLessons.map((lesson) => {
                const isDone = completedSet.has(String(lesson.id));
                const isSelected = currentLesson?.id === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setActiveAssessment(null);
                      setActiveLesson(lesson);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-50 text-indigo-700 font-medium'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="truncate">{lesson.title}</span>
                    {isDone && <span className="text-emerald-600 text-xs font-bold">✓</span>}
                  </button>
                );
              })}
            </div>
          );
        })}

        {courseAssessments.length > 0 && (
          <div className="space-y-1.5 pt-3 border-t">
            <h3 className="text-xs font-bold uppercase text-slate-500">Evaluaciones</h3>
            {courseAssessments.map((asm) => (
              <button
                key={asm.id}
                onClick={() => {
                  setActiveLesson(null);
                  setActiveAssessment(asm);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                  activeAssessment?.id === asm.id
                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                {asm.title}
              </button>
            ))}
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="lg:col-span-3 space-y-6">
        {activeAssessment ? (
          <AssessmentRunner
            assessment={activeAssessment}
            enrollmentId={enrollment.id}
            questions={allQuestions
              .filter((q) => String(q.assessment) === String(activeAssessment.id))
              .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))}
            optionsByQuestion={allOptions.reduce((acc, opt) => {
              const qId = String(opt.question);
              acc[qId] = [...(acc[qId] || []), opt].sort(
                (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
              );
              return acc;
            }, {} as Record<string, typeof allOptions>)}
          />
        ) : currentLesson ? (
          <LessonPlayer
            key={currentLesson.id}
            lesson={currentLesson}
            enrollmentId={enrollment.id}
            initialCompleted={completedSet.has(String(currentLesson.id))}
            totalLessonsCount={lessons.length}
            completedLessonsCount={completedSet.size}
          />
        ) : (
          <div className="p-8 bg-white border rounded-xl text-slate-500">
            Este curso aún no tiene lecciones publicadas.
          </div>
        )}

        {liveSessions.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="font-bold text-slate-900">Clases en Vivo Programadas</h3>
            <div className="divide-y">
              {liveSessions.map((session) => (
                <div key={session.id} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-slate-800">{session.title}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(session.starts_at).toLocaleString()} • {session.platform}
                    </p>
                  </div>
                  <div className="space-x-2">
                    {session.meeting_url && (
                      <a
                        href={session.meeting_url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs"
                      >
                        Unirse
                      </a>
                    )}
                    {session.recording_url && (
                      <a
                        href={session.recording_url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs"
                      >
                        Grabación
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}