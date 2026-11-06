'use client';
import { useEffect, useState } from 'react';
import { api, useToast, Field, TextList, Rows, ImageList } from '@/components/admin/ui';
import { SCHEMA } from '@/lib/contentSchema';

function Control({ f, value, onChange }) {
  if (f.t === 'area') return <textarea value={value || ''} onChange={(e) => onChange(e.target.value)} />;
  if (f.t === 'image') return <ImageList value={value ? [value] : []} onChange={(a) => onChange(a[0] || '')} />;
  if (f.t === 'list') return <TextList area={f.area} value={value || []} onChange={onChange} />;
  if (f.t === 'items') return <Rows cols={f.fields} value={value || []} onChange={onChange} />;
  return <input value={value || ''} onChange={(e) => onChange(e.target.value)} />;
}

export default function Content() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState(SCHEMA[0].id);
  const [busy, setBusy] = useState(false);
  const [toast, node] = useToast();
  useEffect(() => { api('/api/admin/settings').then(setData).catch((e) => toast(e.message, true)); }, []);
  if (!data) return <p>Loading…</p>;
  const sec = SCHEMA.find((s) => s.id === tab);
  const setSec = (v) => setData({ ...data, [tab]: v });
  async function save() {
    setBusy(true);
    try { await api('/api/admin/settings', { method: 'PUT', body: data }); toast('Saved. The website is updated.'); } catch (e) { toast(e.message, true); }
    setBusy(false);
  }
  return (
    <>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}><h1 style={{ margin: 0 }}>Site content</h1><button className="btn" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>
      <div className="tabs" role="tablist">{SCHEMA.map((s) => <button key={s.id} className={tab === s.id ? 'on' : ''} onClick={() => setTab(s.id)}>{s.label}</button>)}</div>
      <div className="card">
        <h2>{sec.label}</h2>
        {sec.arr
          ? <Control f={sec.arr} value={data[sec.id]} onChange={setSec} />
          : sec.fields.map((f) => (
            <Field key={f.k} label={f.l} hint={f.hint}><Control f={f} value={data[sec.id]?.[f.k]} onChange={(v) => setSec({ ...data[sec.id], [f.k]: v })} /></Field>
          ))}
      </div>
      <button className="btn" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
      {node}
    </>
  );
}
