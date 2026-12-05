import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { b2bService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID } from '@/types/common';
import { Company, CompanyMember, CompanyProgram, ProgramCourse } from '@/types/b2b';

export const useCompanies = () =>
  useQuery({ queryKey: queryKeys.b2b.companies, queryFn: b2bService.getCompanies });

export const useCompany = (id: UUID) =>
  useQuery({
    queryKey: queryKeys.b2b.company(id),
    queryFn: () => b2bService.getCompany(id),
    enabled: !!id,
  });

export const useCreateCompany = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Company, 'id'>) => b2bService.createCompany(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.b2b.companies }),
  });
};

export const useUpdateCompany = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: UUID; data: Partial<Company> }) =>
      b2bService.updateCompany(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.b2b.companies });
      qc.invalidateQueries({ queryKey: queryKeys.b2b.company(id) });
    },
  });
};

export const useCompanyMembers = (companyId: UUID) =>
  useQuery({
    queryKey: queryKeys.b2b.companyMembers(companyId),
    queryFn: () => b2bService.getCompanyMembers(companyId),
    enabled: !!companyId,
  });

export const useAddCompanyMember = (companyId: UUID) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CompanyMember, 'company'>) =>
      b2bService.addCompanyMember(companyId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.b2b.companyMembers(companyId) }),
  });
};

export const useCompanyPrograms = () =>
  useQuery({ queryKey: queryKeys.b2b.companyPrograms, queryFn: b2bService.getCompanyPrograms });

export const useCreateCompanyProgram = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CompanyProgram, 'id'>) => b2bService.createCompanyProgram(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.b2b.companyPrograms }),
  });
};

export const useProgramCourses = () =>
  useQuery({ queryKey: queryKeys.b2b.programCourses, queryFn: b2bService.getProgramCourses });

export const useCreateProgramCourse = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ProgramCourse) => b2bService.createProgramCourse(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.b2b.programCourses }),
  });
};