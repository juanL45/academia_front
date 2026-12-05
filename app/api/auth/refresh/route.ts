import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const BACKEND_URL = 'https://backend.speedfast.express';

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('refresh_token')?.value;

  if (!refreshToken) {
    return NextResponse.json({ detail: 'No refresh token' }, { status: 401 });
  }

  const backendRes = await fetch(`${BACKEND_URL}/api/auth/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  const data = await backendRes.json();

  if (!backendRes.ok) {
    const errorRes = NextResponse.json(data, { status: backendRes.status });
    errorRes.cookies.delete('refresh_token');
    return errorRes;
  }

  const response = NextResponse.json({ access: data.access });

  if (data.refresh) {
    response.cookies.set('refresh_token', data.refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return response;
}