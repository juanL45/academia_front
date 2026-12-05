import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID } from '@/types/common';
import { Company, CompanyMember, CompanyProgram, ProgramCourse } from '@/types/b2b';

const getAuthHeaders = (extraHeaders?: HeadersInit): HeadersInit =>
  buildBearerHeaders(extraHeaders);

export const b2bService = {
  getCompanies: () =>
    apiClient<Company[]>('/api/companies/', {
      headers: getAuthHeaders(),
    }),
  createCompany: (data: Omit<Company, 'id'>) =>
    apiClient<Company>('/api/companies/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getCompany: (id: UUID) =>
    apiClient<Company>(`/api/companies/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateCompany: (id: UUID, data: Partial<Company>) =>
    apiClient<Company>(`/api/companies/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteCompany: (id: UUID) =>
    apiClient<void>(`/api/companies/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getCompanyMembers: (companyId: UUID) =>
    apiClient<CompanyMember[]>(`/api/companies/${companyId}/members/`, {
      headers: getAuthHeaders(),
    }),
  addCompanyMember: (companyId: UUID, data: Omit<CompanyMember, 'company'>) =>
    apiClient<CompanyMember>(`/api/companies/${companyId}/members/`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getCompanyMember: (companyId: UUID, userId: UUID) =>
    apiClient<CompanyMember>(`/api/companies/${companyId}/members/${userId}/`, {
      headers: getAuthHeaders(),
    }),
  updateCompanyMember: (
    companyId: UUID,
    userId: UUID,
    data: Pick<CompanyMember, 'role' | 'job_title' | 'area'>
  ) =>
    apiClient<CompanyMember>(`/api/companies/${companyId}/members/${userId}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteCompanyMember: (companyId: UUID, userId: UUID) =>
    apiClient<void>(`/api/companies/${companyId}/members/${userId}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getCompanyPrograms: () =>
    apiClient<CompanyProgram[]>('/api/company-programs/', {
      headers: getAuthHeaders(),
    }),
  createCompanyProgram: (data: Omit<CompanyProgram, 'id'>) =>
    apiClient<CompanyProgram>('/api/company-programs/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getCompanyProgram: (id: UUID) =>
    apiClient<CompanyProgram>(`/api/company-programs/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateCompanyProgram: (id: UUID, data: Partial<CompanyProgram>) =>
    apiClient<CompanyProgram>(`/api/company-programs/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteCompanyProgram: (id: UUID) =>
    apiClient<void>(`/api/company-programs/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getProgramCourses: () =>
    apiClient<ProgramCourse[]>('/api/program-courses/', {
      headers: getAuthHeaders(),
    }),
  createProgramCourse: (data: ProgramCourse) =>
    apiClient<ProgramCourse>('/api/program-courses/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getProgramCourse: (programId: number, courseId: number) =>
    apiClient<ProgramCourse>(`/api/program-courses/${programId}/${courseId}/`, {
      headers: getAuthHeaders(),
    }),
  updateProgramCourse: (
    programId: number,
    courseId: number,
    data: Pick<ProgramCourse, 'edition' | 'seats'>
  ) =>
    apiClient<ProgramCourse>(`/api/program-courses/${programId}/${courseId}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteProgramCourse: (programId: number, courseId: number) =>
    apiClient<void>(`/api/program-courses/${programId}/${courseId}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
};