import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID, ReorderItem, ApiMessageResponse } from '@/types/common';
import {
  Assessment,
  Question,
  QuestionOption,
  AnswerKey,
  Attempt,
  AttemptAnswer,
  Certificate,
  CertificateVerificationResponse,
} from '@/types/assessments';

function getAuthHeaders(extraHeaders?: HeadersInit): HeadersInit {
  return buildBearerHeaders(extraHeaders);
}

export const assessmentService = {
  getAssessments: () =>
    apiClient<Assessment[]>('/api/assesments/', {
      headers: getAuthHeaders(),
    }),
  createAssessment: (data: Omit<Assessment, 'id'>) =>
    apiClient<Assessment>('/api/assesments/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getAssessment: (id: UUID) =>
    apiClient<Assessment>(`/api/assesments/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateAssessment: (id: UUID, data: Partial<Assessment>) =>
    apiClient<Assessment>(`/api/assesments/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteAssessment: (id: UUID) =>
    apiClient<void>(`/api/assesments/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getQuestions: () =>
    apiClient<Question[]>('/api/questions/', {
      headers: getAuthHeaders(),
    }),
  createQuestion: (data: Omit<Question, 'id'>) =>
    apiClient<Question>('/api/questions/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getQuestion: (id: UUID) =>
    apiClient<Question>(`/api/questions/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateQuestion: (id: UUID, data: Partial<Question>) =>
    apiClient<Question>(`/api/questions/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteQuestion: (id: UUID) =>
    apiClient<void>(`/api/questions/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  reorderQuestions: (items: ReorderItem[]) =>
    apiClient<ApiMessageResponse>('/api/questions/reorder/', {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(items),
    }),

  getQuestionOptions: () =>
    apiClient<QuestionOption[]>('/api/question-options/', {
      headers: getAuthHeaders(),
    }),
  createQuestionOption: (data: Omit<QuestionOption, 'id'>) =>
    apiClient<QuestionOption>('/api/question-options/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getQuestionOption: (id: UUID) =>
    apiClient<QuestionOption>(`/api/question-options/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateQuestionOption: (id: UUID, data: Partial<QuestionOption>) =>
    apiClient<QuestionOption>(`/api/question-options/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteQuestionOption: (id: UUID) =>
    apiClient<void>(`/api/question-options/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getAnswerKeys: (question?: string) =>
    apiClient<AnswerKey[]>('/api/answer-keys/', {
      params: { question },
      headers: getAuthHeaders(),
    }),
  createAnswerKey: (data: AnswerKey) =>
    apiClient<AnswerKey>('/api/answer-keys/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteAnswerKey: (questionId: number, optionId: number) =>
    apiClient<void>(`/api/answer-keys/${questionId}/${optionId}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getAttempts: () =>
    apiClient<Attempt[]>('/api/attempts/', {
      headers: getAuthHeaders(),
    }),
  createAttempt: (data: Pick<Attempt, 'assessment' | 'enrollment'>) =>
    apiClient<Attempt>('/api/attempts/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getAttempt: (id: UUID) =>
    apiClient<Attempt>(`/api/attempts/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateAttempt: (id: UUID, data: Partial<Attempt>) =>
    apiClient<Attempt>(`/api/attempts/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteAttempt: (id: UUID) =>
    apiClient<void>(`/api/attempts/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  gradeAttempt: (id: UUID) =>
    apiClient<Attempt>(`/api/attempts/${id}/grade/`, {
      method: 'POST',
      headers: getAuthHeaders(),
    }),

  getAttemptAnswers: (attempt?: UUID) =>
    apiClient<AttemptAnswer[]>('/api/attempt-answers/', {
      params: { attempt },
      headers: getAuthHeaders(),
    }),
  upsertAttemptAnswer: (data: Omit<AttemptAnswer, 'id'>) =>
    apiClient<AttemptAnswer>('/api/attempt-answers/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  getAttemptAnswer: (attemptId: UUID, questionId: UUID) =>
    apiClient<AttemptAnswer>(`/api/attempt-answers/${attemptId}/${questionId}/`, {
      headers: getAuthHeaders(),
    }),
  updateAttemptAnswer: (
    attemptId: UUID,
    questionId: UUID,
    data: Pick<AttemptAnswer, 'option_ids' | 'text_answer'>
  ) =>
    apiClient<AttemptAnswer>(`/api/attempt-answers/${attemptId}/${questionId}/`, {
      method: 'PATCH',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    }),
  deleteAttemptAnswer: (attemptId: UUID, questionId: UUID) =>
    apiClient<void>(`/api/attempt-answers/${attemptId}/${questionId}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getCertificates: () =>
    apiClient<Certificate[]>('/api/certificates/', {
      headers: getAuthHeaders(),
    }),
  getCertificate: (id: UUID) =>
    apiClient<Certificate>(`/api/certificates/${id}/`, {
      headers: getAuthHeaders(),
    }),
  issueCertificate: (enrollment_id: UUID) =>
    apiClient<Certificate>('/api/certificates/issue/', {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ enrollment_id }),
    }),
  revokeCertificate: (id: UUID, revoked_reason: string) =>
    apiClient<Certificate>(`/api/certificates/${id}/revoke/`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ revoked_reason }),
    }),
  verifyCertificate: (code: string) =>
    apiClient<CertificateVerificationResponse>('/api/certificates/verify/', {
      params: { code },
      headers: getAuthHeaders(),
      skipAuth: true,
    }),
};