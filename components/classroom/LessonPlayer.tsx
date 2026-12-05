'use client';

import React, { useState } from 'react';
import { Lesson } from '@/types/classroom';
import { UUID } from '@/types/common';
import { useUpsertLessonProgress, useUpdateEnrollmentProgress } from '@/hooks/useEnrollments';

interface LessonPlayerProps {
  lesson: Lesson;
  enrollmentId: UUID;
  initialCompleted?: boolean;
  initialPositionSecs?: number;
  totalLessonsCount: number;
  completedLessonsCount: number;
}

export function LessonPlayer({
  lesson,
  enrollmentId,
  initialCompleted = false,
  initialPositionSecs = 0,
  totalLessonsCount,
  completedLessonsCount,
}: LessonPlayerProps) {
  const [completed, setCompleted] = useState(initialCompleted);
  const upsertProgress = useUpsertLessonProgress();
  const updateEnrollmentProgress = useUpdateEnrollmentProgress();

  const handleToggleComplete = async () => {
    const nextCompleted = !completed;
    setCompleted(nextCompleted);

    await upsertProgress.mutateAsync({
      enrollment: enrollmentId,
      lesson: lesson.id,
      completed: nextCompleted,
      last_position_secs: initialPositionSecs,
    });

    if (totalLessonsCount > 0) {
      const updatedCompleted = nextCompleted
        ? completedLessonsCount + 1
        : Math.max(0, completedLessonsCount - 1);
      const percent = Math.min(100, Math.round((updatedCompleted / totalLessonsCount) * 100));
      await updateEnrollmentProgress.mutateAsync({
        id: enrollmentId,
        progress_percent: percent,
      });
    }
  };

  return (
    <div className="space-y-4 bg-white p-6 rounded-xl border border-slate-200">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">{lesson.title}</h2>
        <button
          onClick={handleToggleComplete}
          disabled={upsertProgress.isPending}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            completed
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {completed ? '✓ Lección Completada' : 'Marcar como Completada'}
        </button>
      </div>

      {lesson.video_ref && (
        <div className="aspect-video bg-black rounded-lg overflow-hidden">
          <iframe
            src={lesson.video_ref}
            className="w-full h-full"
            allowFullScreen
            title={lesson.title}
          />
        </div>
      )}

      {lesson.content && (
        <div className="prose max-w-none text-slate-700 whitespace-pre-line">
          {lesson.content}
        </div>
      )}
    </div>
  );
}