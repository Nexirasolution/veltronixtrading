import { connectDB } from '@/lib/db';
import { Enquiry } from '@/lib/models';
import { sendEnquiryMail } from '@/lib/mail';
import { getSettings } from '@/lib/data';

const hits = new Map(); // simple per-instance rate limit: 5 enquiries / 10 min / IP
const clean = (v, n) => String(v ?? '').trim().slice(0, n);

export async function POST(req) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
    if (recent.length >= 5) return Response.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    hits.set(ip, [...recent, now]);

    const b = await req.json();
    if (b.website) return Response.json({ ok: true }); // honeypot
    const e = { name: clean(b.name, 100), email: clean(b.email, 150), phone: clean(b.phone, 30), company: clean(b.company, 120), message: clean(b.message, 3000), product: clean(b.product, 200), productSlug: clean(b.productSlug, 200) };
    if (e.name.length < 2) return Response.json({ error: 'Please enter your name.' }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    if (e.message.length < 5) return Response.json({ error: 'Please describe your requirement.' }, { status: 400 });

    await connectDB();
    await Enquiry.create(e);
    try { await sendEnquiryMail(e, (await getSettings()).company.email); } catch (err) { console.error('[mail]', err.message); }
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[enquiry]', err);
    return Response.json({ error: 'Could not send your enquiry. Please try WhatsApp or email us.' }, { status: 500 });
  }
}
