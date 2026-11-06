'use client';
import { useEffect, useState } from 'react';
import { api, useToast, Field, ImageList } from '@/components/admin/ui';

const EMPTY = { name: '', slug: '', description: '', image: '', order: 0 };

export default function Categories() {
  const [list, setList] = useState([]);
  const [c, setC] = useState(EMPTY);
  const [toast, node] = useToast();
  const load = () => api('/api/admin/categories').then(setList);
  useEffect(() => { load(); }, []);
  async function save(e) {
    e.preventDefault();
    try {
      const body = { ...c, order: Number(c.order) || 0 };
      await api(c._id ? `/api/admin/categories/${c._id}` : '/api/admin/categories', { method: c._id ? 'PUT' : 'POST', body });
      toast('Saved'); setC(EMPTY); load();
    } catch (x) { toast(x.message, true); }
  }
  async function del(x) {
    if (!confirm(`Delete “${x.name}”?`)) return;
    try { await api(`/api/admin/categories/${x._id}`, { method: 'DELETE' }); toast('Deleted'); load(); } catch (e) { toast(e.message, true); }
  }
  return (
    <>
      <h1>Categories</h1>
      <div className="card"><h2>{c._id ? 'Edit category' : 'Add category'}</h2>
        <form onSubmit={save}>
          <div className="g2"><Field label="Name *"><input required value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /></Field><Field label="Display order"><input type="number" value={c.order} onChange={(e) => setC({ ...c, order: e.target.value })} /></Field></div>
          <Field label="Description"><textarea style={{ minHeight: 70 }} value={c.description} onChange={(e) => setC({ ...c, description: e.target.value })} /></Field>
          <div className="row"><button className="btn sm">{c._id ? 'Update' : 'Add category'}</button>{c._id && <button type="button" className="btn line sm" onClick={() => setC(EMPTY)}>Cancel</button>}</div>
        </form>
      </div>
      <div className="card"><table className="atbl"><thead><tr><th>Name</th><th>Slug</th><th>Order</th><th /></tr></thead><tbody>
        {list.map((x) => <tr key={x._id}><td><b>{x.name}</b></td><td>{x.slug}</td><td>{x.order}</td><td className="row" style={{ flexWrap: 'nowrap' }}><button className="btn line sm" onClick={() => { setC({ ...EMPTY, ...x }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Edit</button><button className="btn danger sm" onClick={() => del(x)}>Delete</button></td></tr>)}
      </tbody></table>{list.length === 0 && <p>No categories yet.</p>}</div>
      {node}
    </>
  );
}
