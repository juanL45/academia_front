import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID } from '@/types/common';
import { Enrollment, LessonProgress, SessionAttendance } from '@/types/classroom';

function getAuthHeaders(): Record<string, string> {
  return buildBearerHeaders({ 'Content-Type': 'application/json' }) as Record<string, string>;
}

function authorizedRequest<T>(
  endpoint: string,
  options: Parameters<typeof apiClient<T>>[1] = {}
) {
  return apiClient<T>(endpoint, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...(options.headers as Record<string, string> | undefined),
    },
  });
}

export const enrollmentService = {
  getEnrollments: () => authorizedRequest<Enrollment[]>('/api/enrollments/'),
  createEnrollment: (
    data: Pick<Enrollment, 'course' | 'edition' | 'order_item' | 'company' | 'program'>
  ) =>
    authorizedRequest<Enrollment>('/api/enrollments/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getEnrollment: (id: UUID) => authorizedRequest<Enrollment>(`/api/enrollments/${id}/`),
  updateEnrollmentProgress: (id: UUID, progress_percent: number) =>
    authorizedRequest<Enrollment>(`/api/enrollments/${id}/progress/`, {
      method: 'PATCH',
      body: JSON.stringify({ progress_percent }),
    }),

  getLessonProgressList: (enrollment?: number | UUID) =>
    authorizedRequest<LessonProgress[]>('/api/lesson-progress/', {
      params: { enrollment },
    }),
  upsertLessonProgress: (data: LessonProgress) =>
    authorizedRequest<LessonProgress>('/api/lesson-progress/upsert/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getLessonProgress: (enrollmentId: number, lessonId: number) =>
    authorizedRequest<LessonProgress>(`/api/lesson-progress/${enrollmentId}/${lessonId}/`),
  updateLessonProgress: (
    enrollmentId: number,
    lessonId: number,
    data: Pick<LessonProgress, 'completed' | 'last_position_secs'>
  ) =>
    authorizedRequest<LessonProgress>(`/api/lesson-progress/${enrollmentId}/${lessonId}/`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteLessonProgress: (enrollmentId: number, lessonId: number) =>
    authorizedRequest<void>(`/api/lesson-progress/${enrollmentId}/${lessonId}/`, {
      method: 'DELETE',
    }),

  getAttendance: (params?: { session?: string; enrollment?: string; status?: string }) =>
    authorizedRequest<SessionAttendance[]>('/api/attendance/', { params }),
  recordAttendance: (data: Omit<SessionAttendance, 'id' | 'recorded_by'>) =>
    authorizedRequest<SessionAttendance>('/api/attendance/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getSessionEnrollmentAttendance: (sessionId: number, enrollmentId: number) =>
    authorizedRequest<SessionAttendance>(
      `/api/attendance/session/${sessionId}/enrollment/${enrollmentId}/`
    ),
  updateSessionEnrollmentAttendance: (
    sessionId: number,
    enrollmentId: number,
    data: Pick<SessionAttendance, 'status' | 'joined_at' | 'left_at'>
  ) =>
    authorizedRequest<SessionAttendance>(
      `/api/attendance/session/${sessionId}/enrollment/${enrollmentId}/`,
      {
        method: 'PATCH',
        body: JSON.stringify(data),
      }
    ),
  deleteSessionEnrollmentAttendance: (sessionId: number, enrollmentId: number) =>
    authorizedRequest<void>(`/api/attendance/session/${sessionId}/enrollment/${enrollmentId}/`, {
      method: 'DELETE',
    }),
};