import { cache } from 'react';
import { connectDB } from '@/lib/db';
import { Product, Category, Settings } from '@/lib/models';
import { DEFAULTS } from '@/lib/defaults';
import { deepMerge } from '@/lib/utils';

const plain = (d) => JSON.parse(JSON.stringify(d));

export const getSettings = cache(async () => {
  try {
    await connectDB();
    const s = await Settings.findOne({ key: 'site' }).lean();
    return deepMerge(DEFAULTS, s?.data || {});
  } catch (e) {
    console.error('[settings]', e.message);
    return DEFAULTS;
  }
});

// Full category documents (products page filters, admin, etc.)
export const getCategories = cache(async () => {
  try {
    await connectDB();
    return plain(await Category.find().sort({ order: 1, name: 1 }).lean());
  } catch (e) { console.error('[categories]', e.message); return []; }
});

export const getProducts = cache(async () => {
  try {
    await connectDB();
    return plain(
      await Product.find({ published: true }).sort({ order: 1, createdAt: -1 })
        .select('name slug images shortDescription modelNo brand featured category')
        .populate('category', 'name slug').lean()
    );
  } catch (e) { console.error('[products]', e.message); return []; }
});

// Header mega menu: categories + their (first 12) published products. Reuses the cached queries above,
// so it adds no extra database round-trips per request.
export const getMenuCategories = cache(async () => {
  const [cats, prods] = await Promise.all([getCategories(), getProducts()]);
  return cats.map((c) => ({
    name: c.name,
    slug: c.slug,
    products: prods
      .filter((p) => p.category?._id === c._id)
      .slice(0, 12)
      .map((p) => ({ name: p.name, slug: p.slug })),
  }));
});

export const getProduct = cache(async (slug) => {
  try {
    await connectDB();
    const p = await Product.findOne({ slug, published: true }).populate('category', 'name slug').lean();
    return p ? plain(p) : null;
  } catch { return null; }
});

export async function getRelated(product) {
  if (!product?.category?._id) return [];
  try {
    await connectDB();
    return plain(
      await Product.find({ published: true, category: product.category._id, _id: { $ne: product._id } })
        .sort({ order: 1 }).limit(4).select('name slug images shortDescription modelNo brand category')
        .populate('category', 'name slug').lean()
    );
  } catch { return []; }
}