import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

function signature(value: string, secret: string) {
  return createHmac('sha256', secret).update(value).digest('hex');
}
export async function POST(request: NextRequest) {
  const { email, password } = await request.json();
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!adminEmail || !adminPassword || !secret) {
    return NextResponse.json({ error: 'Login is not configured. Add the required Vercel environment variables.' }, { status: 500 });
  }
  const emailOk = typeof email === 'string' && email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
  const passwordOk = typeof password === 'string' && password === adminPassword;
  if (!emailOk || !passwordOk) return NextResponse.json({ error: 'The email or password is incorrect.' }, { status: 401 });
  const value = `${adminEmail}:${Date.now()}`;
  const token = `${Buffer.from(value).toString('base64url')}.${signature(value, secret)}`;
  const response = NextResponse.json({ ok: true });
  response.cookies.set('link_dashboard_session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 12 });
  return response;
}
