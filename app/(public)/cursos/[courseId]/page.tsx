import CourseDetailClient from './CourseDetailClient';

export async function generateStaticParams() {
  // Replace or fetch real course IDs if known at build time.
  // For client-fetched dynamic IDs on static hosting, include at least one param
  // and configure server rewrite rules so /cursos/<any-id>/ serves this page.
  try {
    const apiUrl = "https://backend.speedfast.express";
    if (apiUrl) {
      const res = await fetch(`${apiUrl}/courses/`);
      if (res.ok) {
        const courses = await res.json();
        if (Array.isArray(courses) && courses.length > 0) {
          return courses.map((course: { id: string | number }) => ({
            courseId: String(course.id),
          }));
        }
      }
    }
  } catch {
    // Fallback when API is unreachable during static build
  }

  return [{ courseId: 'default' }];
}

export default function CourseDetailPage() {
  return <CourseDetailClient />;
}