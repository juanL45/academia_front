import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { classroomService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID, ReorderItem } from '@/types/common';
import { CourseModule, Lesson, LessonResource, LiveSession } from '@/types/classroom';

// Modules
export const useModules = () =>
  useQuery({ queryKey: queryKeys.classroom.modules, queryFn: classroomService.getModules });

export const useCreateModule = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<CourseModule, 'id'>) => classroomService.createModule(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.modules }),
  });
};

export const useUpdateModule = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: UUID; data: Partial<CourseModule> }) =>
      classroomService.updateModule(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.modules }),
  });
};

export const useDeleteModule = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => classroomService.deleteModule(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.modules }),
  });
};

export const useReorderModules = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (items: ReorderItem[]) => classroomService.reorderModules(items),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.modules }),
  });
};

// Lessons
export const useLessons = () =>
  useQuery({ queryKey: queryKeys.classroom.lessons, queryFn: classroomService.getLessons });

export const useLessonPreviews = (course?: UUID) =>
  useQuery({
    queryKey: queryKeys.classroom.lessonPreviews(course),
    queryFn: () => classroomService.getLessonPreviews(course),
  });

export const useCreateLesson = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Lesson, 'id'>) => classroomService.createLesson(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.lessons }),
  });
};

export const useUpdateLesson = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: UUID; data: Partial<Lesson> }) =>
      classroomService.updateLesson(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.lessons }),
  });
};

export const useDeleteLesson = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => classroomService.deleteLesson(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.lessons }),
  });
};

// Lesson Resources
export const useLessonResources = () =>
  useQuery({
    queryKey: queryKeys.classroom.lessonResources,
    queryFn: classroomService.getLessonResources,
  });

export const useCreateLessonResource = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<LessonResource, 'id'>) => classroomService.createLessonResource(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.lessonResources }),
  });
};

// Live Sessions
export const useLiveSessions = () =>
  useQuery({
    queryKey: queryKeys.classroom.liveSessions,
    queryFn: classroomService.getLiveSessions,
  });

export const useCreateLiveSession = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<LiveSession, 'id'>) => classroomService.createLiveSession(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.liveSessions }),
  });
};

export const useUpdateLiveSessionRecording = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      pk,
      data,
    }: {
      pk: UUID;
      data: Pick<LiveSession, 'recording_url' | 'notes'>;
    }) => classroomService.updateLiveSessionRecording(pk, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classroom.liveSessions }),
  });
};