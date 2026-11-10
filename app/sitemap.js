import { getProducts } from '@/lib/data';
export const revalidate = 3600;
export default async function sitemap() {
  const base = process.env.SITE_URL || 'https://veltronixtrading.com';
  const products = await getProducts();
  return [
    ...['', '/products', '/about', '/contact'].map((p) => ({ url: base + p, changeFrequency: 'weekly', priority: p === '' ? 1 : 0.8 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, priority: 0.7 })),
  ];
}
