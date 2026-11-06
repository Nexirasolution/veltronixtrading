import nodemailer from 'nodemailer';

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function sendEnquiryMail(e, to) {
  if (!process.env.SMTP_HOST) { console.warn('SMTP not configured – enquiry saved but email not sent'); return; }
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  const rows = [['Name', e.name], ['Email', e.email], ['Phone', e.phone], ['Company', e.company], ['Product', e.product]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5c6f7f">${k}</td><td><b>${esc(v)}</b></td></tr>`).join('');
  await t.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO || to,
    replyTo: e.email,
    subject: `New enquiry${e.product ? ` – ${e.product}` : ''} from ${e.name}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0a2a3a"><h2 style="margin:0 0 12px">New website enquiry</h2><table>${rows}</table><p style="white-space:pre-wrap;border-left:3px solid #0f8ea8;padding-left:12px;margin-top:16px">${esc(e.message)}</p></div>`,
  });
}
