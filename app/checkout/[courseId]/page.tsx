import CheckoutClient from './CheckoutClient';

export async function generateStaticParams() {
  try {
    const apiUrl = "https://backend.speedfast.express";
    if (apiUrl) {
      const res = await fetch(`${apiUrl}/courses`, { cache: 'force-cache' });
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
    // Si la API no está disponible durante el build estático, usa un parámetro de respaldo
  }

  return [{ courseId: 'default' }];
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return <CheckoutClient courseId={courseId} />;
}