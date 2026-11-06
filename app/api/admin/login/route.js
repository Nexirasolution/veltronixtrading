import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { Admin } from '@/lib/models';
import { signToken, COOKIE } from '@/lib/auth';

const fails = new Map();

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const f = fails.get(ip) || { n: 0, t: Date.now() };
  if (Date.now() - f.t > 900000) { f.n = 0; f.t = Date.now(); }
  if (f.n >= 8) return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });

  const { email, password } = await req.json().catch(() => ({}));
  await connectDB();
  const admin = await Admin.findOne({ email: String(email || '').toLowerCase().trim() });
  if (!admin || !(await bcrypt.compare(String(password || ''), admin.password))) {
    fails.set(ip, { n: f.n + 1, t: f.t });
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }
  fails.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await signToken({ id: String(admin._id), email: admin.email }), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 604800,
  });
  return res;
}
