import { UUID, ISODateTimeString } from './common';

export interface CourseModule {
  id: UUID;
  course: UUID;
  title: string;
  description?: string;
  sort_order?: number;
}

export interface Lesson {
  id: UUID;
  module: UUID;
  course: UUID;
  title: string;
  type?: string;
  video_provider?: string;
  video_ref?: string;
  content?: string;
  duration_minutes?: number;
  is_preview?: boolean;
  is_required?: boolean;
  sort_order?: number;
}

export interface LessonResource {
  id: UUID;
  lesson: UUID;
  title: string;
  file_path: string;
  file_type?: string;
  size_bytes?: number;
}

export interface LiveSession {
  id: UUID;
  course: UUID;
  title: string;
  starts_at: ISODateTimeString;
  edition?: UUID | null;
  instructor?: UUID | null;
  platform?: string;
  meeting_url?: string;
  meeting_code?: string;
  ends_at?: ISODateTimeString;
  recording_url?: string;
  notes?: string;
}

export interface Enrollment {
  id: UUID;
  user?: UUID | number;
  course: UUID;
  edition?: UUID | null;
  order_item?: UUID | null;
  company?: UUID | null;
  program?: UUID | null;
  progress_percent?: number;
  status?: string;
  completed_at?: ISODateTimeString | null;
}

export interface LessonProgress {
  id?: UUID;
  enrollment: UUID | number;
  lesson: UUID | number;
  completed: boolean;
  last_position_secs: number;
}

export interface SessionAttendance {
  id?: UUID;
  session: UUID | number;
  enrollment: UUID | number;
  status?: string;
  joined_at?: ISODateTimeString;
  left_at?: ISODateTimeString;
  recorded_by?: UUID | number;
}