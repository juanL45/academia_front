import { UUID } from './common';

export interface Testimonial {
  id: UUID;
  author_name: string;
  content: string;
  author_role?: string;
  company?: string;
  photo_url?: string;
  course?: UUID | null;
  is_published?: boolean;
}

export interface ContactLead {
  id: UUID;
  full_name: string;
  email?: string;
  phone?: string;
  company?: string;
  interest?: string;
  message?: string;
  kind?: string;
  handled?: boolean;
}

export interface SalesByMonth {
  month: string;
  orders: number;
  revenue: number | string;
}

export interface CourseStats {
  course_id: UUID;
  title: string;
  enrollments: number;
  completed: number;
  avg_progress: number;
  certificates: number;
}

export interface CompanyReport {
  company_id: UUID;
  legal_name: string;
  course_id: UUID;
  course: string;
  workers: number;
  approved: number;
  avg_progress: number;
}