import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID, ApiMessageResponse } from '@/types/common';
import {
  School,
  Instructor,
  Course,
  CourseDetailClassroom,
  CourseInstructor,
  CourseEdition,
} from '@/types/catalog';

function getAuthHeaders(extraHeaders?: HeadersInit): HeadersInit {
  return buildBearerHeaders(extraHeaders);
}

export const catalogService = {
  getSchools: () =>
    apiClient<School[]>('/api/schools/', {
      skipAuth: true,
      headers: getAuthHeaders(),
    }),
  createSchool: (data: School) =>
    apiClient<{ message: string; data: School }>('/api/schools/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getSchool: (slug: string) =>
    apiClient<School>(`/api/schools/${slug}/`, {
      skipAuth: true,
      headers: getAuthHeaders(),
    }),
  updateSchool: (slug: string, data: Partial<School>) =>
    apiClient<School>(`/api/schools/${slug}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteSchool: (slug: string) =>
    apiClient<ApiMessageResponse>(`/api/schools/${slug}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getInstructors: () =>
    apiClient<Instructor[]>('/api/instructors/', {
      skipAuth: true,
      headers: getAuthHeaders(),
    }),
  createInstructor: (data: Omit<Instructor, 'id'>) =>
    apiClient<Instructor>('/api/instructors/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getInstructor: (id: UUID) =>
    apiClient<Instructor>(`/api/instructors/${id}/`, {
      skipAuth: true,
      headers: getAuthHeaders(),
    }),
  updateInstructor: (id: UUID, data: Partial<Instructor>) =>
    apiClient<Instructor>(`/api/instructors/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteInstructor: (id: UUID) =>
    apiClient<void>(`/api/instructors/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getCourses: () =>
    apiClient<Course[]>('/api/courses/', {
      skipAuth: true,
      headers: getAuthHeaders(),
    }),
  createCourse: (data: Omit<Course, 'id'>) =>
    apiClient<Course>('/api/courses/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getCourse: (id: UUID) =>
    apiClient<Course>(`/api/courses/${id}/`, {
      skipAuth: true,
      headers: getAuthHeaders(),
    }),
  updateCourse: (id: UUID, data: Partial<Course>) =>
    apiClient<Course>(`/api/courses/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteCourse: (id: UUID) =>
    apiClient<void>(`/api/courses/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  assignInstructorToCourse: (courseId: UUID, instructor_id: UUID, is_lead = false) =>
    apiClient<CourseInstructor>(`/api/courses/${courseId}/assign-instructor/`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ instructor_id, is_lead }),
    }),
  getCourseClassroom: (courseId: number) =>
    apiClient<CourseDetailClassroom>(`/api/courses/${courseId}/classroom/`, {
      headers: getAuthHeaders(),
    }),

  getCourseInstructors: (params?: { course?: string; instructor?: string }) =>
    apiClient<CourseInstructor[]>('/api/course-instructors/', {
      params,
      headers: getAuthHeaders(),
    }),
  createCourseInstructor: (data: CourseInstructor) =>
    apiClient<CourseInstructor>('/api/course-instructors/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getCourseInstructor: (courseId: number, instructorId: number) =>
    apiClient<CourseInstructor>(`/api/course-instructors/${courseId}/${instructorId}/`, {
      headers: getAuthHeaders(),
    }),
  updateCourseInstructor: (courseId: number, instructorId: number, is_lead: boolean) =>
    apiClient<CourseInstructor>(`/api/course-instructors/${courseId}/${instructorId}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ is_lead }),
    }),
  deleteCourseInstructor: (courseId: number, instructorId: number) =>
    apiClient<void>(`/api/course-instructors/${courseId}/${instructorId}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getCourseEditions: () =>
    apiClient<CourseEdition[]>('/api/course-editions/', {
      headers: getAuthHeaders(),
    }),
  createCourseEdition: (data: Omit<CourseEdition, 'id'>) =>
    apiClient<CourseEdition>('/api/course-editions/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getCourseEdition: (id: UUID) =>
    apiClient<CourseEdition>(`/api/course-editions/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateCourseEdition: (id: UUID, data: Partial<CourseEdition>) =>
    apiClient<CourseEdition>(`/api/course-editions/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteCourseEdition: (id: UUID) =>
    apiClient<void>(`/api/course-editions/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  changeCourseEditionStatus: (id: UUID, status: string) =>
    apiClient<CourseEdition>(`/api/course-editions/${id}/change-status/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    }),
};