import { UUID, ISODateString } from './common';

export interface Company {
  id: UUID;
  legal_name: string;
  ruc?: string;
  trade_name?: string;
  sector?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  address?: string;
  is_active?: boolean;
}

export interface CompanyMember {
  company?: UUID;
  user: UUID;
  role?: string;
  job_title?: string;
  area?: string;
}

export interface CompanyProgram {
  id: UUID;
  company: UUID;
  name: string;
  starts_on?: ISODateString;
  ends_on?: ISODateString;
  total_amount?: number | string;
  notes?: string;
  status?: string;
}

export interface ProgramCourse {
  program: UUID | number;
  course: UUID | number;
  edition?: UUID | null;
  seats?: number;
}