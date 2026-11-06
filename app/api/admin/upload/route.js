import { requireAdmin } from '@/lib/auth';
import { uploadToR2, r2Ready } from '@/lib/r2';

export const runtime = 'nodejs';
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif', 'image/gif': 'gif', 'application/pdf': 'pdf' };

export async function POST(req) {
  const deny = await requireAdmin(req); if (deny) return deny;
  if (!r2Ready()) return Response.json({ error: 'Cloudflare R2 is not configured. Set the R2_* variables in .env.local.' }, { status: 500 });
  const file = (await req.formData()).get('file');
  if (!file || typeof file === 'string') return Response.json({ error: 'No file received' }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return Response.json({ error: 'Only JPG, PNG, WebP, AVIF, GIF or PDF files are allowed.' }, { status: 400 });
  if (file.size > 15 * 1024 * 1024) return Response.json({ error: 'File is larger than 15 MB.' }, { status: 400 });
  try {
    const url = await uploadToR2(Buffer.from(await file.arrayBuffer()), file.type, ext);
    return Response.json({ url });
  } catch (e) {
    console.error('[upload]', e);
    return Response.json({ error: 'Upload to Cloudflare R2 failed. Check your R2 credentials and bucket.' }, { status: 500 });
  }
}
