'use client';
import { useState } from 'react';
import { waLink } from '@/lib/utils';
import { WaIcon } from './WhatsAppFloat';

export default function EnquiryForm({ product, whatsapp }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', company: '', message: product ? `Hello, I would like a quotation for ${product.name}${product.modelNo ? ` (${product.modelNo})` : ''}. Quantity: ` : '', website: '' });
  const [st, setSt] = useState({ s: 'idle', m: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSt({ s: 'busy', m: '' });
    try {
      const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, product: product?.name, productSlug: product?.slug }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Something went wrong');
      setSt({ s: 'ok', m: 'Thank you. Your enquiry has been sent and we will reply shortly.' });
      setF({ ...f, name: '', email: '', phone: '', company: '', message: '' });
    } catch (err) { setSt({ s: 'err', m: err.message }); }
  }
  const wa = waLink(whatsapp, `Hello Veltronix, I am ${f.name || '…'}${f.company ? ` from ${f.company}` : ''}.\n${f.message || (product ? `I am interested in ${product.name}.` : 'I would like to enquire about your products.')}`);

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="two">
        <div><label htmlFor="n">Full name *</label><input id="n" required value={f.name} onChange={set('name')} autoComplete="name" /></div>
        <div><label htmlFor="e">Email *</label><input id="e" type="email" required value={f.email} onChange={set('email')} autoComplete="email" /></div>
      </div>
      <div className="two">
        <div><label htmlFor="p">Phone / WhatsApp</label><input id="p" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></div>
        <div><label htmlFor="c">Company</label><input id="c" value={f.company} onChange={set('company')} autoComplete="organization" /></div>
      </div>
      <div><label htmlFor="m">Your requirement *</label><textarea id="m" required value={f.message} onChange={set('message')} /></div>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} name="website" />
      {st.m && <p className={`msg ${st.s === 'ok' ? 'ok2' : 'err'}`} role="status">{st.m}</p>}
      <div className="row">
        <button className="btn" disabled={st.s === 'busy'}>{st.s === 'busy' ? 'Sending…' : 'Send enquiry'}</button>
        <a className="btn wa" href={wa} target="_blank" rel="noopener noreferrer"><WaIcon size={20} /> Send on WhatsApp</a>
      </div>
    </form>
  );
}
