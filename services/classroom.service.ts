import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID, ReorderItem, ApiMessageResponse } from '@/types/common';
import { CourseModule, Lesson, LessonResource, LiveSession } from '@/types/classroom';

function getAuthHeaders(): Record<string, string> {
  return buildBearerHeaders({ 'Content-Type': 'application/json' }) as Record<string, string>;
}

export const classroomService = {
  getModules: () =>
    apiClient<CourseModule[]>('/api/modules/', {
      headers: buildBearerHeaders(),
    }),
  createModule: (data: Omit<CourseModule, 'id'>) =>
    apiClient<CourseModule>('/api/modules/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  getModule: (id: UUID) =>
    apiClient<CourseModule>(`/api/modules/${id}/`, {
      headers: buildBearerHeaders(),
    }),
  updateModule: (id: UUID, data: Partial<CourseModule>) =>
    apiClient<CourseModule>(`/api/modules/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  deleteModule: (id: UUID) =>
    apiClient<void>(`/api/modules/${id}/`, {
      method: 'DELETE',
      headers: buildBearerHeaders(),
    }),
  reorderModules: (items: ReorderItem[]) =>
    apiClient<ApiMessageResponse>('/api/modules/reorder/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(items),
    }),

  getLessons: () =>
    apiClient<Lesson[]>('/api/lessons/', {
      headers: buildBearerHeaders(),
    }),
  createLesson: (data: Omit<Lesson, 'id'>) =>
    apiClient<Lesson>('/api/lessons/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  getLesson: (id: UUID) =>
    apiClient<Lesson>(`/api/lessons/${id}/`, {
      headers: buildBearerHeaders(),
    }),
  updateLesson: (id: UUID, data: Partial<Lesson>) =>
    apiClient<Lesson>(`/api/lessons/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  deleteLesson: (id: UUID) =>
    apiClient<void>(`/api/lessons/${id}/`, {
      method: 'DELETE',
      headers: buildBearerHeaders(),
    }),
  getLessonPreviews: (course?: UUID) =>
    apiClient<Lesson[]>('/api/lessons/previews/', {
      params: { course },
      skipAuth: true,
    }),

  getLessonResources: () =>
    apiClient<LessonResource[]>('/api/lesson-resources/', {
      headers: buildBearerHeaders(),
    }),
  createLessonResource: (data: Omit<LessonResource, 'id'>) =>
    apiClient<LessonResource>('/api/lesson-resources/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  getLessonResource: (id: UUID) =>
    apiClient<LessonResource>(`/api/lesson-resources/${id}/`, {
      headers: buildBearerHeaders(),
    }),
  updateLessonResource: (id: UUID, data: Partial<LessonResource>) =>
    apiClient<LessonResource>(`/api/lesson-resources/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  deleteLessonResource: (id: UUID) =>
    apiClient<void>(`/api/lesson-resources/${id}/`, {
      method: 'DELETE',
      headers: buildBearerHeaders(),
    }),

  getLiveSessions: () =>
    apiClient<LiveSession[]>('/api/live-sessions/', {
      headers: buildBearerHeaders(),
    }),
  createLiveSession: (data: Omit<LiveSession, 'id'>) =>
    apiClient<LiveSession>('/api/live-sessions/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  getLiveSession: (pk: UUID) =>
    apiClient<LiveSession>(`/api/live-sessions/${pk}/`, {
      headers: buildBearerHeaders(),
    }),
  updateLiveSession: (pk: UUID, data: Partial<LiveSession>) =>
    apiClient<LiveSession>(`/api/live-sessions/${pk}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }),
  deleteLiveSession: (pk: UUID) =>
    apiClient<void>(`/api/live-sessions/${pk}/`, {
      method: 'DELETE',
      headers: buildBearerHeaders(),
    }),
  updateLiveSessionRecording: (
    pk: UUID,
    data: Pick<LiveSession, 'recording_url' | 'notes'>
  ) =>
    apiClient<Pick<LiveSession, 'id' | 'recording_url' | 'notes'>>(
      `/api/live-sessions/${pk}/recording/`,
      {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      }
    ),
};