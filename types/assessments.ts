import { UUID, ISODateTimeString } from './common';

export interface Assessment {
  id: UUID;
  course: UUID;
  title: string;
  module?: UUID | null;
  instructions?: string;
  is_final?: boolean;
  passing_score?: number;
  max_attempts?: number;
  time_limit_minutes?: number;
}

export interface Question {
  id: UUID;
  assessment: UUID;
  type?: string;
  statement: string;
  points?: number;
  explanation?: string;
  sort_order?: number;
}

export interface QuestionOption {
  id: UUID;
  question: UUID;
  text: string;
  sort_order?: number;
}

export interface AnswerKey {
  question: UUID | number;
  option: UUID | number;
}

export interface Attempt {
  id: UUID;
  user?: UUID | number;
  assessment: UUID;
  enrollment: UUID;
  score?: number;
  passed?: boolean;
  submitted_at?: ISODateTimeString | null;
}

export interface AttemptAnswer {
  id?: UUID;
  attempt: UUID;
  question: UUID;
  option_ids?: UUID[];
  text_answer?: string;
}

export interface Certificate {
  id: UUID;
  enrollment?: UUID;
  code?: string;
  status?: string;
  issued_at?: ISODateTimeString;
  revoked_at?: ISODateTimeString | null;
  revoked_reason?: string | null;
}

export interface CertificateVerificationResponse {
  valid: boolean;
  certificate: Certificate;
}