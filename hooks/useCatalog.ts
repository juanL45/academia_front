import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { catalogService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID } from '@/types/common';
import { School, Instructor, Course, CourseEdition } from '@/types/catalog';

// Schools
export const useSchools = () =>
  useQuery({ queryKey: queryKeys.catalog.schools, queryFn: catalogService.getSchools });

export const useSchool = (slug: string) =>
  useQuery({
    queryKey: queryKeys.catalog.school(slug),
    queryFn: () => catalogService.getSchool(slug),
    enabled: !!slug,
  });

export const useCreateSchool = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: School) => catalogService.createSchool(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.schools }),
  });
};

export const useUpdateSchool = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: Partial<School> }) =>
      catalogService.updateSchool(slug, data),
    onSuccess: (_, { slug }) => {
      qc.invalidateQueries({ queryKey: queryKeys.catalog.schools });
      qc.invalidateQueries({ queryKey: queryKeys.catalog.school(slug) });
    },
  });
};

export const useDeleteSchool = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => catalogService.deleteSchool(slug),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.schools }),
  });
};

// Instructors
export const useInstructors = () =>
  useQuery({ queryKey: queryKeys.catalog.instructors, queryFn: catalogService.getInstructors });

export const useCreateInstructor = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Instructor, 'id'>) => catalogService.createInstructor(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.instructors }),
  });
};

export const useUpdateInstructor = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: UUID; data: Partial<Instructor> }) =>
      catalogService.updateInstructor(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.catalog.instructors });
      qc.invalidateQueries({ queryKey: queryKeys.catalog.instructor(id) });
    },
  });
};

export const useDeleteInstructor = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => catalogService.deleteInstructor(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.instructors }),
  });
};

// Courses
export const useCourses = () =>
  useQuery({ queryKey: queryKeys.catalog.courses, queryFn: catalogService.getCourses });

export const useCourse = (id: UUID) =>
  useQuery({
    queryKey: queryKeys.catalog.course(id),
    queryFn: () => catalogService.getCourse(id),
    enabled: !!id,
  });

export const useCourseClassroom = (courseId: number) =>
  useQuery({
    queryKey: queryKeys.catalog.courseClassroom(courseId),
    queryFn: () => catalogService.getCourseClassroom(courseId),
    enabled: !!courseId,
  });

export const useCreateCourse = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Course, 'id'>) => catalogService.createCourse(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.courses }),
  });
};

export const useUpdateCourse = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: UUID; data: Partial<Course> }) =>
      catalogService.updateCourse(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.catalog.courses });
      qc.invalidateQueries({ queryKey: queryKeys.catalog.course(id) });
    },
  });
};

export const useDeleteCourse = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => catalogService.deleteCourse(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.courses }),
  });
};

export const useAssignInstructorToCourse = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      courseId,
      instructorId,
      isLead = false,
    }: {
      courseId: UUID;
      instructorId: UUID;
      isLead?: boolean;
    }) => catalogService.assignInstructorToCourse(courseId, instructorId, isLead),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['course-instructors'] }),
  });
};

// Editions
export const useCourseEditions = () =>
  useQuery({ queryKey: queryKeys.catalog.editions, queryFn: catalogService.getCourseEditions });

export const useCreateCourseEdition = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CourseEdition, 'id'>) => catalogService.createCourseEdition(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.editions }),
  });
};

export const useChangeCourseEditionStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: UUID; status: string }) =>
      catalogService.changeCourseEditionStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.catalog.editions }),
  });
};