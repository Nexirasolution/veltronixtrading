import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { Admin } from '@/lib/models';
import { requireAdmin, verifyToken, COOKIE } from '@/lib/auth';

export async function PUT(req) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const me = await verifyToken(req.cookies.get(COOKIE).value);
  const { current, next } = await req.json();
  if (!next || next.length < 8) return Response.json({ error: 'New password must be at least 8 characters.' }, { status: 400 });
  await connectDB();
  const a = await Admin.findById(me.id);
  if (!a || !(await bcrypt.compare(current || '', a.password))) return Response.json({ error: 'Current password is incorrect.' }, { status: 400 });
  a.password = await bcrypt.hash(next, 12); await a.save();
  return Response.json({ ok: true });
}
