'use client';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from './ProductCard';

export default function ProductFilters({ products, categories }) {
  const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get('category') || 'all');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return products.filter((p) => (cat === 'all' || p.category?.slug === cat) &&
      (!t || [p.name, p.modelNo, p.brand, p.shortDescription].join(' ').toLowerCase().includes(t)));
  }, [products, cat, q]);
  return (
    <>
      <div className="toolbar">
        <div className="pills" role="group" aria-label="Filter by category">
          <button className={`pill ${cat === 'all' ? 'on' : ''}`} onClick={() => setCat('all')}>All ({products.length})</button>
          {categories.map((c) => (
            <button key={c.slug} className={`pill ${cat === c.slug ? 'on' : ''}`} onClick={() => setCat(c.slug)}>{c.name} ({c.count})</button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search name or model…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
      </div>
      {list.length ? (
        <div className="pgrid">{list.map((p, i) => <ProductCard key={p._id} p={p} priority={i < 4} />)}</div>
      ) : (
        <div className="empty">No products match your search. Try another keyword or <a href="/contact#enquiry" style={{ color: 'var(--teal-d)', fontWeight: 600 }}>send us your requirement</a>.</div>
      )}
    </>
  );
}
