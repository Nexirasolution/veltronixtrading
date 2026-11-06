'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/components/admin/ui';

export default function Dashboard() {
  const [d, setD] = useState(null);
  useEffect(() => { Promise.all([api('/api/admin/products'), api('/api/admin/categories'), api('/api/admin/enquiries')]).then(([p, c, e]) => setD({ p, c, e })).catch(() => setD({ p: [], c: [], e: [] })); }, []);
  if (!d) return <p>Loading…</p>;
  const unread = d.e.filter((x) => !x.read).length;
  return (
    <>
      <h1>Dashboard</h1>
      <div className="kpis">
        <div className="card"><b>{d.p.length}</b>Products</div>
        <div className="card"><b>{d.c.length}</b>Categories</div>
        <div className="card"><b>{d.e.length}</b>Enquiries</div>
        <div className="card"><b>{unread}</b>Unread enquiries</div>
      </div>
      <div className="card">
        <h2>Quick actions</h2>
        <div className="row"><Link className="btn sm" href="/admin/products/new">Add product</Link><Link className="btn line sm" href="/admin/content">Edit site content</Link><Link className="btn line sm" href="/admin/enquiries">View enquiries</Link></div>
      </div>
      <div className="card">
        <h2>Latest enquiries</h2>
        {d.e.length === 0 ? <p>No enquiries yet.</p> : (
          <table className="atbl"><tbody>{d.e.slice(0, 6).map((x) => <tr key={x._id}><td>{x.name}</td><td>{x.product || 'General'}</td><td>{new Date(x.createdAt).toLocaleDateString()}</td><td>{!x.read && <span className="badge n">New</span>}</td></tr>)}</tbody></table>
        )}
      </div>
    </>
  );
}
