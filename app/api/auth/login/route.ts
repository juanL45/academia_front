import { NextResponse } from 'next/server';

const BACKEND_URL = 'https://backend.speedfast.express';

export async function POST(request: Request) {
  const body = await request.json();

  const backendRes = await fetch(`${BACKEND_URL}/api/auth/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await backendRes.json();

  if (!backendRes.ok) {
    return NextResponse.json(data, { status: backendRes.status });
  }

  return NextResponse.json({
    access: data.access ?? data.tokens?.access,
    refresh: data.refresh ?? data.tokens?.refresh,
    user: data.user,
  });
}