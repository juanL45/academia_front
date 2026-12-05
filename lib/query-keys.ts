import { UUID } from '@/types/common';

export const queryKeys = {
  auth: {
    profile: ['auth', 'profile'] as const,
  },
  catalog: {
    schools: ['schools'] as const,
    school: (slug: string) => ['schools', slug] as const,
    instructors: ['instructors'] as const,
    instructor: (id: UUID) => ['instructors', id] as const,
    courses: ['courses'] as const,
    course: (id: UUID) => ['courses', id] as const,
    courseClassroom: (courseId: number) => ['courses', courseId, 'classroom'] as const,
    courseInstructors: (params?: { course?: string; instructor?: string }) =>
      ['course-instructors', params] as const,
    editions: ['course-editions'] as const,
    edition: (id: UUID) => ['course-editions', id] as const,
  },
  classroom: {
    modules: ['modules'] as const,
    module: (id: UUID) => ['modules', id] as const,
    lessons: ['lessons'] as const,
    lesson: (id: UUID) => ['lessons', id] as const,
    lessonPreviews: (course?: UUID) => ['lessons', 'previews', course] as const,
    lessonResources: ['lesson-resources'] as const,
    lessonResource: (id: UUID) => ['lesson-resources', id] as const,
    liveSessions: ['live-sessions'] as const,
    liveSession: (pk: UUID) => ['live-sessions', pk] as const,
  },
  b2b: {
    companies: ['companies'] as const,
    company: (id: UUID) => ['companies', id] as const,
    companyMembers: (companyId: UUID) => ['companies', companyId, 'members'] as const,
    companyPrograms: ['company-programs'] as const,
    companyProgram: (id: UUID) => ['company-programs', id] as const,
    programCourses: ['program-courses'] as const,
  },
  commerce: {
    coupons: ['coupons'] as const,
    coupon: (id: UUID) => ['coupons', id] as const,
    orders: ['orders'] as const,
    order: (id: UUID) => ['orders', id] as const,
    orderItems: ['order-items'] as const,
    payments: ['payments'] as const,
    payment: (id: UUID) => ['payments', id] as const,
  },
  enrollments: {
    all: ['enrollments'] as const,
    detail: (id: UUID) => ['enrollments', id] as const,
    lessonProgress: (enrollment?: number | UUID) => ['lesson-progress', enrollment] as const,
    attendance: (params?: { session?: string; enrollment?: string; status?: string }) =>
      ['attendance', params] as const,
  },
  assessments: {
    all: ['assessments'] as const,
    detail: (id: UUID) => ['assessments', id] as const,
    questions: ['questions'] as const,
    questionOptions: ['question-options'] as const,
    answerKeys: (question?: string) => ['answer-keys', question] as const,
    attempts: ['attempts'] as const,
    attempt: (id: UUID) => ['attempts', id] as const,
    attemptAnswers: (attempt?: UUID) => ['attempt-answers', attempt] as const,
    certificates: ['certificates'] as const,
    certificate: (id: UUID) => ['certificates', id] as const,
    verifyCertificate: (code: string) => ['certificates', 'verify', code] as const,
  },
  communityReports: {
    testimonials: ['testimonials'] as const,
    contactLeads: (params?: { search?: string; ordering?: string }) =>
      ['contact-leads', params] as const,
    salesByMonth: ['reports', 'sales-by-month'] as const,
    salesByMonthDetail: (month: string) => ['reports', 'sales-by-month', month] as const,
    courseStats: ['reports', 'course-stats'] as const,
    courseStatsDetail: (courseId: UUID) => ['reports', 'course-stats', courseId] as const,
    companyReports: ['reports', 'company-report'] as const,
    companyReportDetail: (companyId: UUID, courseId: UUID) =>
      ['reports', 'company-report', companyId, courseId] as const,
  },
};