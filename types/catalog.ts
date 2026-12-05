import { UUID, ISODateString, ISODateTimeString } from './common';

export interface School {
  id?: UUID;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  sort_order?: number;
  is_active?: boolean;
}

export interface Instructor {
  id: UUID;
  full_name: string;
  user?: UUID | number | null;
  headline?: string;
  bio?: string;
  photo_url?: string;
  linkedin_url?: string;
  is_active?: boolean;
}

export interface Course {
  id: UUID;
  school: UUID | string;
  slug: string;
  title: string;
  duration_hours: number;
  modality: string;
  level?: string;
  price?: number | string;
  currency?: string;
  short_description?: string;
  description?: string;
  objectives?: string;
  target_audience?: string;
  requirements?: string;
  syllabus?: unknown;
  thumbnail_url?: string;
  promo_video_url?: string;
  passing_score?: number;
  issues_certificate?: boolean;
  access_days?: number;
  is_featured?: boolean;
  status?: string;
  is_active?: boolean;
}

export interface CourseDetailClassroom {
  id: number;
  title: string;
  slug: string;
  description: string;
  created_at: ISODateTimeString;
  has_access: boolean;
}

export interface CourseInstructor {
  course: UUID | number;
  instructor: UUID | number;
  is_lead: boolean;
  created?: boolean;
}

export interface CourseEdition {
  id: UUID;
  course: UUID;
  starts_on: ISODateString;
  name?: string;
  ends_on?: ISODateString;
  capacity?: number;
  price?: number | string;
  location?: string;
  status?: string;
}