import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';
import Login from '@/components/Login';
import Dashboard from '@/components/Dashboard';

function isValid(token?: string) {
  const secret = process.env.SESSION_SECRET;
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!token || !secret || !adminEmail) return false;
  const [encoded, supplied] = token.split('.');
  if (!encoded || !supplied) return false;
  try {
    const value = Buffer.from(encoded, 'base64url').toString();
    const expected = createHmac('sha256', secret).update(value).digest('hex');
    const a = Buffer.from(supplied); const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    const [email, issued] = value.split(':');
    return email?.toLowerCase() === adminEmail.toLowerCase() && Date.now() - Number(issued) < 12 * 60 * 60 * 1000 && Date.now() >= Number(issued);
  } catch { return false; }
}
export default async function Home() {
  const jar = await cookies();
  const authenticated = isValid(jar.get('link_dashboard_session')?.value);
  return authenticated ? <Dashboard /> : <Login />;
}
