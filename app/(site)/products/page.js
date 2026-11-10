import { Suspense } from 'react';
import ProductFilters from '@/components/ProductFilters';
import PageHead from '@/components/PageHead';
import { getProducts, getCategories, getSettings } from '@/lib/data';

export const revalidate = 300;
export const metadata = { title: 'Products', description: 'Data loggers, thermometers, thermo-hygrometers and measuring instruments supplied by Veltronix, UAE.', alternates: { canonical: '/products' } };

export default async function Products() {
  const [products, cats, s] = await Promise.all([getProducts(), getCategories(), getSettings()]);
  const withCount = cats.map((c) => ({ ...c, count: products.filter((p) => p.category?.slug === c.slug).length })).filter((c) => c.count);
  return (
    <>
      <PageHead title="Products" subtitle="Measuring and monitoring instruments for cold chain, logistics, laboratories and industry." image={s.pageBanners.products} />
      <section className="sec"><div className="wrap">
        <Suspense fallback={<div className="empty">Loading products…</div>}><ProductFilters products={products} categories={withCount} /></Suspense>
      </div></section>
    </>
  );
}
