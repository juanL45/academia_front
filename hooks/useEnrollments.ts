import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID } from '@/types/common';
import { Enrollment, LessonProgress, SessionAttendance } from '@/types/classroom';

export const useEnrollments = () =>
  useQuery({ queryKey: queryKeys.enrollments.all, queryFn: enrollmentService.getEnrollments });

export const useEnrollment = (id: UUID) =>
  useQuery({
    queryKey: queryKeys.enrollments.detail(id),
    queryFn: () => enrollmentService.getEnrollment(id),
    enabled: !!id,
  });

export const useCreateEnrollment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (
      data: Pick<Enrollment, 'course' | 'edition' | 'order_item' | 'company' | 'program'>
    ) => enrollmentService.createEnrollment(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.enrollments.all }),
  });
};

export const useUpdateEnrollmentProgress = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, progress_percent }: { id: UUID; progress_percent: number }) =>
      enrollmentService.updateEnrollmentProgress(id, progress_percent),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.enrollments.all });
      qc.invalidateQueries({ queryKey: queryKeys.enrollments.detail(id) });
    },
  });
};

// Lesson Progress
export const useLessonProgressList = (enrollment?: number | UUID) =>
  useQuery({
    queryKey: queryKeys.enrollments.lessonProgress(enrollment),
    queryFn: () => enrollmentService.getLessonProgressList(enrollment),
  });

export const useUpsertLessonProgress = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: LessonProgress) => enrollmentService.upsertLessonProgress(data),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({
        queryKey: queryKeys.enrollments.lessonProgress(variables.enrollment),
      });
      qc.invalidateQueries({ queryKey: queryKeys.enrollments.all });
    },
  });
};

// Attendance
export const useAttendance = (params?: {
  session?: string;
  enrollment?: string;
  status?: string;
}) =>
  useQuery({
    queryKey: queryKeys.enrollments.attendance(params),
    queryFn: () => enrollmentService.getAttendance(params),
  });

export const useRecordAttendance = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<SessionAttendance, 'id' | 'recorded_by'>) =>
      enrollmentService.recordAttendance(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['attendance'] }),
  });
};