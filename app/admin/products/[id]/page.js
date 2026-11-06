'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, useToast, Field, TextList, Rows, ImageList } from '@/components/admin/ui';

const EMPTY = { name: '', slug: '', category: '', brand: '', modelNo: '', shortDescription: '', description: '', images: [], features: [], models: [], specifications: [], brochureUrl: '', featured: false, published: true, order: 0 };

export default function ProductForm({ params }) {
  const isNew = params.id === 'new';
  const [p, setP] = useState(EMPTY);
  const [cats, setCats] = useState([]);
  const [busy, setBusy] = useState(false);
  const [toast, node] = useToast();
  const router = useRouter();
  useEffect(() => {
    api('/api/admin/categories').then(setCats);
    if (!isNew) api(`/api/admin/products/${params.id}`).then((d) => setP({ ...EMPTY, ...d, category: d.category || '' })).catch((e) => toast(e.message, true));
  }, []);
  const set = (k) => (e) => setP({ ...p, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  async function save(e) {
    e.preventDefault(); setBusy(true);
    try {
      const body = { ...p, order: Number(p.order) || 0, features: p.features.filter(Boolean), specifications: p.specifications.filter((s) => s.key || s.value), models: p.models.filter((m) => m.name) };
      await api(isNew ? '/api/admin/products' : `/api/admin/products/${params.id}`, { method: isNew ? 'POST' : 'PUT', body });
      toast('Saved'); router.push('/admin/products');
    } catch (x) { toast(x.message, true); setBusy(false); }
  }
  return (
    <form onSubmit={save}>
      <h1>{isNew ? 'Add product' : 'Edit product'}</h1>
      <div className="card"><h2>Basic details</h2>
        <div className="g2">
          <Field label="Product name *"><input required value={p.name} onChange={set('name')} /></Field>
          <Field label="URL slug" hint="Leave blank to generate from the name."><input value={p.slug} onChange={set('slug')} /></Field>
          <Field label="Category"><select value={p.category} onChange={set('category')}><option value="">— None —</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></Field>
          <Field label="Brand"><input value={p.brand} onChange={set('brand')} /></Field>
          <Field label="Model number / series"><input value={p.modelNo} onChange={set('modelNo')} /></Field>
          <Field label="Display order" hint="Lower numbers appear first."><input type="number" value={p.order} onChange={set('order')} /></Field>
        </div>
        <Field label="Short description" hint="Shown on product cards (1–2 sentences)."><textarea style={{ minHeight: 80 }} value={p.shortDescription} onChange={set('shortDescription')} /></Field>
        <Field label="Full description"><textarea style={{ minHeight: 160 }} value={p.description} onChange={set('description')} /></Field>
        <div className="row"><label><input type="checkbox" checked={p.published} onChange={set('published')} /> Published</label><label><input type="checkbox" checked={p.featured} onChange={set('featured')} /> Featured on home page</label></div>
      </div>
      <div className="card"><h2>Images</h2><ImageList multiple value={p.images} onChange={(images) => setP({ ...p, images })} label="Upload images" /><p className="hint" style={{ fontSize: '.82rem', marginTop: 8 }}>The first image is the main image. Images are compressed and stored on Cloudflare R2.</p></div>
      <div className="card"><h2>Features</h2><TextList value={p.features} onChange={(features) => setP({ ...p, features })} addLabel="Add feature" /></div>
      <div className="card"><h2>Models / variants</h2><Rows cols={[{ k: 'name', l: 'Model' }, { k: 'details', l: 'Details (e.g. NFC-enabled, CR2450 battery)' }]} value={p.models} onChange={(models) => setP({ ...p, models })} addLabel="Add model" /></div>
      <div className="card"><h2>Specifications</h2><Rows cols={[{ k: 'key', l: 'Label (e.g. Temperature range)' }, { k: 'value', l: 'Value (e.g. -30°C ~ 70°C)' }]} value={p.specifications} onChange={(specifications) => setP({ ...p, specifications })} addLabel="Add specification" /></div>
      <div className="card"><h2>Brochure (PDF)</h2><ImageList accept="application/pdf" label="Upload PDF" value={p.brochureUrl ? [p.brochureUrl] : []} onChange={(a) => setP({ ...p, brochureUrl: a[0] || '' })} /></div>
      <div className="row"><button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</button><button type="button" className="btn line" onClick={() => router.push('/admin/products')}>Cancel</button></div>
      {node}
    </form>
  );
}
