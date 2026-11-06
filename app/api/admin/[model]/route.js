import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { MODELS } from '@/lib/crud';
import { slugify } from '@/lib/utils';

const strip = (b) => { const { _id, __v, createdAt, updatedAt, ...rest } = b; return rest; };

export async function GET(req, { params }) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const M = MODELS[params.model]; if (!M) return Response.json({ error: 'Not found' }, { status: 404 });
  await connectDB();
  let q = M.find();
  if (params.model === 'products') q = q.populate('category', 'name slug').sort({ order: 1, createdAt: -1 }).select('name slug images modelNo brand category featured published order');
  else if (params.model === 'categories') q = q.sort({ order: 1, name: 1 });
  else q = q.sort({ createdAt: -1 }).limit(300);
  return Response.json(await q.lean());
}

export async function POST(req, { params }) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const M = MODELS[params.model]; if (!M || params.model === 'enquiries') return Response.json({ error: 'Not allowed' }, { status: 405 });
  const body = strip(await req.json());
  if (!body.name?.trim()) return Response.json({ error: 'Name is required' }, { status: 400 });
  body.slug = slugify(body.slug || body.name);
  if (params.model === 'products' && !body.category) delete body.category;
  try {
    await connectDB();
    const doc = await M.create(body);
    revalidatePath('/', 'layout');
    return Response.json(doc, { status: 201 });
  } catch (e) {
    return Response.json({ error: e.code === 11000 ? 'That URL slug already exists. Change the name or slug.' : e.message }, { status: e.code === 11000 ? 409 : 400 });
  }
}
