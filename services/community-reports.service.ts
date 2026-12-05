import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID } from '@/types/common';
import {
  Testimonial,
  ContactLead,
  SalesByMonth,
  CourseStats,
  CompanyReport,
} from '@/types/reports';

function getAuthHeaders(customHeaders?: HeadersInit): HeadersInit {
  return buildBearerHeaders(customHeaders);
}

type ApiClientOptions = Parameters<typeof apiClient>[1];

function request<T>(endpoint: string, options: ApiClientOptions = {}): Promise<T> {
  return apiClient<T>(endpoint, {
    ...options,
    headers: getAuthHeaders(options?.headers),
  });
}

export const communityReportsService = {
  getTestimonials: () =>
    request<Testimonial[]>('/api/testimonials/', { skipAuth: true }),
  createTestimonial: (data: Omit<Testimonial, 'id'>) =>
    request<Testimonial>('/api/testimonials/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
  getTestimonial: (id: UUID) => request<Testimonial>(`/api/testimonials/${id}/`),
  updateTestimonial: (id: UUID, data: Partial<Testimonial>) =>
    request<Testimonial>(`/api/testimonials/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
  deleteTestimonial: (id: UUID) =>
    request<void>(`/api/testimonials/${id}/`, { method: 'DELETE' }),

  getContactLeads: (params?: { search?: string; ordering?: string }) =>
    request<ContactLead[]>('/api/contact-leads/', { params }),
  createContactLead: (data: Omit<ContactLead, 'id'>) =>
    request<ContactLead>('/api/contact-leads/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      skipAuth: true,
    }),
  getContactLead: (id: UUID) => request<ContactLead>(`/api/contact-leads/${id}/`),
  updateContactLead: (id: UUID, data: Partial<ContactLead>) =>
    request<ContactLead>(`/api/contact-leads/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
  deleteContactLead: (id: UUID) =>
    request<void>(`/api/contact-leads/${id}/`, { method: 'DELETE' }),
  toggleContactLeadHandled: (id: UUID) =>
    request<ContactLead>(`/api/contact-leads/${id}/toggle-handled/`, {
      method: 'PATCH',
    }),

  getSalesByMonth: () => request<SalesByMonth[]>('/api/reports/sales-by-month/'),
  getSalesByMonthDetail: (month: string) =>
    request<SalesByMonth>(`/api/reports/sales-by-month/${month}/`),
  getCourseStats: () => request<CourseStats[]>('/api/reports/course-stats/'),
  getCourseStatsDetail: (courseId: UUID) =>
    request<CourseStats>(`/api/reports/course-stats/${courseId}/`),
  getCompanyReports: () =>
    request<CompanyReport[]>('/api/reports/company-report/'),
  getCompanyReportDetail: (companyId: UUID, courseId: UUID) =>
    request<CompanyReport>(
      `/api/reports/company-report/${companyId}/${courseId}/`
    ),
};