'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, useToast } from '@/components/admin/ui';

export default function ProductsAdmin() {
  const [list, setList] = useState(null);
  const [q, setQ] = useState('');
  const [toast, node] = useToast();
  const load = () => api('/api/admin/products').then(setList);
  useEffect(() => { load(); }, []);
  async function del(p) {
    if (!confirm(`Delete “${p.name}”?`)) return;
    try { await api(`/api/admin/products/${p._id}`, { method: 'DELETE' }); toast('Deleted'); load(); } catch (e) { toast(e.message, true); }
  }
  const rows = (list || []).filter((p) => (p.name + (p.modelNo || '')).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Products</h1><Link href="/admin/products/new" className="btn sm">+ Add product</Link>
      </div>
      <div className="card">
        <input className="search" style={{ maxWidth: 320, marginBottom: 14 }} placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} />
        {!list ? <p>Loading…</p> : rows.length === 0 ? <p>No products yet. Click “Add product”.</p> : (
          <div style={{ overflowX: 'auto' }}><table className="atbl"><thead><tr><th /><th>Name</th><th>Category</th><th>Status</th><th /></tr></thead><tbody>
            {rows.map((p) => (
              <tr key={p._id}>
                <td>{p.images?.[0] ? <img className="thumb" src={p.images[0]} alt="" /> : <div className="thumb" />}</td>
                <td><b>{p.name}</b><br /><small>{p.modelNo}</small></td>
                <td>{p.category?.name || '—'}</td>
                <td><span className={`badge ${p.published ? 'g' : ''}`}>{p.published ? 'Published' : 'Draft'}</span> {p.featured && <span className="badge">Featured</span>}</td>
                <td className="row" style={{ flexWrap: 'nowrap' }}><Link href={`/admin/products/${p._id}`} className="btn line sm">Edit</Link><button className="btn danger sm" onClick={() => del(p)}>Delete</button></td>
              </tr>
            ))}
          </tbody></table></div>
        )}
      </div>
      {node}
    </>
  );
}
