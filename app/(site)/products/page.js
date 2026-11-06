import { Suspense } from 'react';
import ProductFilters from '@/components/ProductFilters';
import { getProducts, getCategories } from '@/lib/data';

export const revalidate = 300;
export const metadata = { title: 'Products', description: 'Data loggers, thermometers, thermo-hygrometers and measuring instruments supplied by Veltronix, UAE.', alternates: { canonical: '/products' } };

export default async function Products() {
  const [products, cats] = await Promise.all([getProducts(), getCategories()]);
  const withCount = cats.map((c) => ({ ...c, count: products.filter((p) => p.category?.slug === c.slug).length })).filter((c) => c.count);
  return (
    <>
      <section className="phead"><div className="wrap"><h1>Products</h1><p>Measuring and monitoring instruments for cold chain, logistics, laboratories and industry.</p></div></section>
      <section className="sec"><div className="wrap">
        <Suspense fallback={<div className="empty">Loading products…</div>}><ProductFilters products={products} categories={withCount} /></Suspense>
      </div></section>
    </>
  );
}
