import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/db';
import { Settings } from '@/lib/models';
import { requireAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/data';

export async function GET(req) {
  const deny = await requireAdmin(req); if (deny) return deny;
  return Response.json(await getSettings());
}

export async function PUT(req) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const data = await req.json();
  await connectDB();
  await Settings.findOneAndUpdate({ key: 'site' }, { key: 'site', data }, { upsert: true, new: true });
  revalidatePath('/', 'layout');
  return Response.json({ ok: true });
}
