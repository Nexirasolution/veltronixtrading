'use client';
import { useState, useEffect, useRef } from 'react';

export async function api(url, { method = 'GET', body } = {}) {
  const isForm = body instanceof FormData;
  const r = await fetch(url, { method, headers: body && !isForm ? { 'Content-Type': 'application/json' } : undefined, body: body ? (isForm ? body : JSON.stringify(body)) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}

async function compress(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bmp = await createImageBitmap(file);
  const sc = Math.min(1, 2200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.85));
  return blob ? new File([blob], file.name.replace(/\.\w+$/, '') + '.webp', { type: 'image/webp' }) : file;
}

export async function uploadFile(file) {
  const fd = new FormData();
  fd.append('file', await compress(file));
  return (await api('/api/admin/upload', { method: 'POST', body: fd })).url;
}

export function useToast() {
  const [t, setT] = useState(null);
  const show = (msg, err = false) => { setT({ msg, err }); setTimeout(() => setT(null), 3500); };
  const node = t ? <div className={`toast ${t.err ? 'err' : ''}`} role="status">{t.msg}</div> : null;
  return [show, node];
}

export const Field = ({ label, hint, children }) => (
  <div className="fld">{label && <label>{label}</label>}{children}{hint && <div className="hint">{hint}</div>}</div>
);

const move = (arr, i, d) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; };

/** Array of strings */
export function TextList({ value = [], onChange, area, addLabel = 'Add' }) {
  return (
    <div>
      {value.map((v, i) => (
        <div className="lrow" key={i}>
          {area ? <textarea value={v} onChange={(e) => onChange(value.map((x, n) => (n === i ? e.target.value : x)))} /> : <input value={v} onChange={(e) => onChange(value.map((x, n) => (n === i ? e.target.value : x)))} />}
          <button type="button" className="ibtn" onClick={() => onChange(move(value, i, -1))} aria-label="Move up">↑</button>
          <button type="button" className="ibtn" onClick={() => onChange(move(value, i, 1))} aria-label="Move down">↓</button>
          <button type="button" className="ibtn" onClick={() => onChange(value.filter((_, n) => n !== i))} aria-label="Remove">✕</button>
        </div>
      ))}
      <button type="button" className="btn line sm" onClick={() => onChange([...value, ''])}>+ {addLabel}</button>
    </div>
  );
}

/** Array of objects. cols: [{k, l, t?: 'area'|'image'}] */
export function Rows({ value = [], onChange, cols, addLabel = 'Add row' }) {
  const upd = (i, k, v) => onChange(value.map((r, n) => (n === i ? { ...r, [k]: v } : r)));
  return (
    <div>
      {value.map((r, i) => (
        <div className="objrow" key={i}>
          <div className={cols.length > 1 && !cols.some((c) => c.t) ? 'g2' : ''}>
            {cols.map((c) => (
              <div key={c.k} className="fld" style={{ marginBottom: 8 }}>
                <label>{c.l}</label>
                {c.t === 'area' ? <textarea style={{ minHeight: 70 }} value={r[c.k] || ''} onChange={(e) => upd(i, c.k, e.target.value)} />
                  : c.t === 'image' ? <ImageList value={r[c.k] ? [r[c.k]] : []} onChange={(a) => upd(i, c.k, a[0] || '')} />
                  : <input value={r[c.k] || ''} onChange={(e) => upd(i, c.k, e.target.value)} />}
              </div>
            ))}
          </div>
          <div className="row">
            <button type="button" className="ibtn" onClick={() => onChange(move(value, i, -1))}>↑</button>
            <button type="button" className="ibtn" onClick={() => onChange(move(value, i, 1))}>↓</button>
            <button type="button" className="ibtn" onClick={() => onChange(value.filter((_, n) => n !== i))}>Remove</button>
          </div>
        </div>
      ))}
      <button type="button" className="btn line sm" onClick={() => onChange([...value, Object.fromEntries(cols.map((c) => [c.k, '']))])}>+ {addLabel}</button>
    </div>
  );
}

/** Image uploader. value = array of URLs. multiple=false → single image. */
export function ImageList({ value = [], onChange, multiple = false, accept = 'image/*', label = 'Upload image' }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const input = useRef();
  async function pick(e) {
    const files = [...e.target.files]; e.target.value = '';
    if (!files.length) return;
    setBusy(true); setErr('');
    try {
      const urls = [];
      for (const f of files) urls.push(await uploadFile(f));
      onChange(multiple ? [...value, ...urls] : [urls[0]]);
    } catch (x) { setErr(x.message); }
    setBusy(false);
  }
  return (
    <div>
      {value.length > 0 && (
        <div className="imgs">
          {value.map((u, i) => (
            <figure key={u + i}>
              {/\.pdf($|\?)/i.test(u) ? <a href={u} target="_blank" rel="noreferrer">PDF file</a> : <img src={u} alt="" />}
              <figcaption>
                {multiple && i > 0 && <button type="button" className="ibtn" title="Make main image" onClick={() => onChange(move(value, i, -1))}>←</button>}
                <button type="button" className="ibtn" onClick={() => onChange(value.filter((_, n) => n !== i))}>✕</button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      <input ref={input} type="file" accept={accept} multiple={multiple} hidden onChange={pick} />
      <button type="button" className="btn line sm" disabled={busy} onClick={() => input.current.click()}>{busy ? 'Uploading…' : `+ ${label}`}</button>
      {err && <p className="msg err" style={{ marginTop: 8 }}>{err}</p>}
    </div>
  );
}
