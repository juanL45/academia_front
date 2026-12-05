import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { assessmentService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID, ReorderItem } from '@/types/common';
import {
  Assessment,
  Question,
  QuestionOption,
  AnswerKey,
  Attempt,
  AttemptAnswer,
} from '@/types/assessments';

// Assessments
export const useAssessments = () =>
  useQuery({ queryKey: queryKeys.assessments.all, queryFn: assessmentService.getAssessments });

export const useAssessment = (id: UUID) =>
  useQuery({
    queryKey: queryKeys.assessments.detail(id),
    queryFn: () => assessmentService.getAssessment(id),
    enabled: !!id,
  });

export const useCreateAssessment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Assessment, 'id'>) => assessmentService.createAssessment(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.all }),
  });
};

// Questions & Options
export const useQuestions = () =>
  useQuery({ queryKey: queryKeys.assessments.questions, queryFn: assessmentService.getQuestions });

export const useCreateQuestion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Question, 'id'>) => assessmentService.createQuestion(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.questions }),
  });
};

export const useReorderQuestions = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (items: ReorderItem[]) => assessmentService.reorderQuestions(items),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.questions }),
  });
};

export const useQuestionOptions = () =>
  useQuery({
    queryKey: queryKeys.assessments.questionOptions,
    queryFn: assessmentService.getQuestionOptions,
  });

export const useCreateQuestionOption = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<QuestionOption, 'id'>) => assessmentService.createQuestionOption(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.questionOptions }),
  });
};

export const useAnswerKeys = (question?: string) =>
  useQuery({
    queryKey: queryKeys.assessments.answerKeys(question),
    queryFn: () => assessmentService.getAnswerKeys(question),
  });

export const useCreateAnswerKey = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: AnswerKey) => assessmentService.createAnswerKey(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['answer-keys'] }),
  });
};

// Attempts & Grading
export const useAttempts = () =>
  useQuery({ queryKey: queryKeys.assessments.attempts, queryFn: assessmentService.getAttempts });

export const useCreateAttempt = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Pick<Attempt, 'assessment' | 'enrollment'>) =>
      assessmentService.createAttempt(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.attempts }),
  });
};

export const useGradeAttempt = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => assessmentService.gradeAttempt(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.assessments.attempts });
      qc.invalidateQueries({ queryKey: queryKeys.assessments.attempt(id) });
    },
  });
};

export const useAttemptAnswers = (attempt?: UUID) =>
  useQuery({
    queryKey: queryKeys.assessments.attemptAnswers(attempt),
    queryFn: () => assessmentService.getAttemptAnswers(attempt),
    enabled: !!attempt,
  });

export const useUpsertAttemptAnswer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<AttemptAnswer, 'id'>) => assessmentService.upsertAttemptAnswer(data),
    onSuccess: (_, variables) =>
      qc.invalidateQueries({ queryKey: queryKeys.assessments.attemptAnswers(variables.attempt) }),
  });
};

// Certificates
export const useCertificates = () =>
  useQuery({
    queryKey: queryKeys.assessments.certificates,
    queryFn: assessmentService.getCertificates,
  });

export const useIssueCertificate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (enrollmentId: UUID) => assessmentService.issueCertificate(enrollmentId),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.certificates }),
  });
};

export const useRevokeCertificate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: UUID; reason: string }) =>
      assessmentService.revokeCertificate(id, reason),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.assessments.certificates }),
  });
};

export const useVerifyCertificate = (code: string) =>
  useQuery({
    queryKey: queryKeys.assessments.verifyCertificate(code),
    queryFn: () => assessmentService.verifyCertificate(code),
    enabled: !!code,
  });