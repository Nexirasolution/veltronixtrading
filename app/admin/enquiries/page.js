'use client';
import { useEffect, useState } from 'react';
import { api, useToast } from '@/components/admin/ui';
import { digits } from '@/lib/utils';

export default function Enquiries() {
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [toast, node] = useToast();
  const load = () => api('/api/admin/enquiries').then(setList);
  useEffect(() => { load(); }, []);
  async function toggle(x) { await api(`/api/admin/enquiries/${x._id}`, { method: 'PUT', body: { ...x, read: !x.read } }); load(); }
  async function del(x) { if (!confirm('Delete this enquiry?')) return; await api(`/api/admin/enquiries/${x._id}`, { method: 'DELETE' }); toast('Deleted'); load(); }
  async function view(x) { setOpen(open === x._id ? null : x._id); if (!x.read) { await api(`/api/admin/enquiries/${x._id}`, { method: 'PUT', body: { ...x, read: true } }); load(); } }
  return (
    <>
      <h1>Enquiries</h1>
      {!list ? <p>Loading…</p> : list.length === 0 ? <div className="card">No enquiries yet.</div> : list.map((x) => (
        <div className="card" key={x._id} style={{ padding: 16 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <button onClick={() => view(x)} style={{ background: 'none', border: 0, textAlign: 'left', cursor: 'pointer' }}>
              <b>{x.name}</b> {!x.read && <span className="badge n">New</span>}<br /><small>{x.product || 'General enquiry'} · {new Date(x.createdAt).toLocaleString()}</small>
            </button>
            <div className="row"><button className="btn line sm" onClick={() => toggle(x)}>{x.read ? 'Mark unread' : 'Mark read'}</button><button className="btn danger sm" onClick={() => del(x)}>Delete</button></div>
          </div>
          {open === x._id && (
            <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
              <p style={{ whiteSpace: 'pre-wrap', marginBottom: 12 }}>{x.message}</p>
              <p><small>{x.email} {x.phone && `· ${x.phone}`} {x.company && `· ${x.company}`}</small></p>
              <div className="row" style={{ marginTop: 12 }}>
                {/* <a className="btn sm" href={`mailto:${x.email}?subject=Re: your enquiry${x.product ? ` – ${x.product}` : ''}`}>Reply by email</a> */}
                {x.phone && <a className="btn wa sm" target="_blank" rel="noreferrer" href={`https://wa.me/${digits(x.phone)}`}>Reply on WhatsApp</a>}
              </div>
            </div>
          )}
        </div>
      ))}
      {node}
    </>
  );
}
