import { CourseClassroomClient } from '@/components/classroom/CourseClassroomClient';

export async function generateStaticParams() {
  // Replace this with a fetch to your courses endpoint if IDs come from an API:
  // const res = await fetch('https://your-api.com/api/courses/');
  // const courses: Array<{ id: string | number }> = await res.json();
  // return courses.map((course) => ({ courseId: String(course.id) }));

  return [{ courseId: '1' }];
}

export default async function CourseClassroomPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return <CourseClassroomClient courseId={courseId} />;
}