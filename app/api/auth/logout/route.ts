import { NextResponse } from 'next/server';

const BACKEND_URL = 'https://backend.speedfast.express';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const refreshToken = body?.refresh;

  if (refreshToken) {
    await fetch(`${BACKEND_URL}/api/auth/logout/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: refreshToken }),
    }).catch(() => null);
  }

  return NextResponse.json({ detail: 'Sesión cerrada.' });
}