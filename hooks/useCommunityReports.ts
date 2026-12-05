import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { communityReportsService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID } from '@/types/common';
import { Testimonial, ContactLead } from '@/types/reports';

// Testimonials
export const useTestimonials = () =>
  useQuery({
    queryKey: queryKeys.communityReports.testimonials,
    queryFn: communityReportsService.getTestimonials,
  });

export const useCreateTestimonial = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Testimonial, 'id'>) =>
      communityReportsService.createTestimonial(data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: queryKeys.communityReports.testimonials }),
  });
};

// Contact Leads
export const useContactLeads = (params?: { search?: string; ordering?: string }) =>
  useQuery({
    queryKey: queryKeys.communityReports.contactLeads(params),
    queryFn: () => communityReportsService.getContactLeads(params),
  });

export const useCreateContactLead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<ContactLead, 'id'>) =>
      communityReportsService.createContactLead(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contact-leads'] }),
  });
};

export const useToggleContactLeadHandled = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => communityReportsService.toggleContactLeadHandled(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contact-leads'] }),
  });
};

// Reports (Read-Only)
export const useSalesByMonth = () =>
  useQuery({
    queryKey: queryKeys.communityReports.salesByMonth,
    queryFn: communityReportsService.getSalesByMonth,
  });

export const useSalesByMonthDetail = (month: string) =>
  useQuery({
    queryKey: queryKeys.communityReports.salesByMonthDetail(month),
    queryFn: () => communityReportsService.getSalesByMonthDetail(month),
    enabled: !!month,
  });

export const useCourseStats = () =>
  useQuery({
    queryKey: queryKeys.communityReports.courseStats,
    queryFn: communityReportsService.getCourseStats,
  });

export const useCourseStatsDetail = (courseId: UUID) =>
  useQuery({
    queryKey: queryKeys.communityReports.courseStatsDetail(courseId),
    queryFn: () => communityReportsService.getCourseStatsDetail(courseId),
    enabled: !!courseId,
  });

export const useCompanyReports = () =>
  useQuery({
    queryKey: queryKeys.communityReports.companyReports,
    queryFn: communityReportsService.getCompanyReports,
  });

export const useCompanyReportDetail = (companyId: UUID, courseId: UUID) =>
  useQuery({
    queryKey: queryKeys.communityReports.companyReportDetail(companyId, courseId),
    queryFn: () => communityReportsService.getCompanyReportDetail(companyId, courseId),
    enabled: !!companyId && !!courseId,
  });