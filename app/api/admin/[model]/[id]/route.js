import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { MODELS } from '@/lib/crud';
import { Product } from '@/lib/models';
import { slugify } from '@/lib/utils';

const strip = (b) => { const { _id, __v, createdAt, updatedAt, ...rest } = b; return rest; };
const bad = (m, s = 400) => Response.json({ error: m }, { status: s });

export async function GET(req, { params }) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const M = MODELS[params.model]; if (!M) return bad('Not found', 404);
  await connectDB();
  const doc = await M.findById(params.id).lean();
  return doc ? Response.json(doc) : bad('Not found', 404);
}

export async function PUT(req, { params }) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const M = MODELS[params.model]; if (!M) return bad('Not found', 404);
  const body = strip(await req.json());
  if (params.model !== 'enquiries') {
    if (!body.name?.trim()) return bad('Name is required');
    body.slug = slugify(body.slug || body.name);
  }
  if (params.model === 'products' && !body.category) body.category = null;
  try {
    await connectDB();
    const doc = await M.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!doc) return bad('Not found', 404);
    revalidatePath('/', 'layout');
    return Response.json(doc);
  } catch (e) {
    return bad(e.code === 11000 ? 'That URL slug already exists. Change the name or slug.' : e.message, e.code === 11000 ? 409 : 400);
  }
}

export async function DELETE(req, { params }) {
  const deny = await requireAdmin(req); if (deny) return deny;
  const M = MODELS[params.model]; if (!M) return bad('Not found', 404);
  await connectDB();
  if (params.model === 'categories' && (await Product.exists({ category: params.id }))) return bad('This category still has products. Move or delete them first.');
  await M.findByIdAndDelete(params.id);
  revalidatePath('/', 'layout');
  return Response.json({ ok: true });
}
