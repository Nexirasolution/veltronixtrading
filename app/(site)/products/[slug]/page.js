import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import Gallery from '@/components/Gallery';
import EnquiryForm from '@/components/EnquiryForm';
import ProductCard from '@/components/ProductCard';
import { WaIcon } from '@/components/WhatsAppFloat';
import { getProduct, getRelated, getSettings } from '@/lib/data';
import { waLink } from '@/lib/utils';

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const p = await getProduct(params.slug);
  if (!p) return { title: 'Product not found' };
  const t = [p.name, p.modelNo].filter(Boolean).join(' – ');
  return { title: t, description: p.shortDescription || undefined, alternates: { canonical: `/products/${p.slug}` }, openGraph: { title: t, description: p.shortDescription, images: p.images?.[0] ? [p.images[0]] : undefined } };
}

export default async function ProductPage({ params }) {
  const p = await getProduct(params.slug);
  if (!p) notFound();
  const [s, related] = await Promise.all([getSettings(), getRelated(p)]);
  const wa = waLink(s.company.whatsapp, `Hello Veltronix, I would like a quotation for ${p.name}${p.modelNo ? ` (${p.modelNo})` : ''}.\n${process.env.SITE_URL || ''}/products/${p.slug}`);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.shortDescription, image: p.images, brand: p.brand ? { '@type': 'Brand', name: p.brand } : undefined, model: p.modelNo || undefined, category: p.category?.name };

  return (
    <>
      <PageHead title={p.name} image={s.pageBanners.products}>
          <div className="crumbs"><Link href="/">Home</Link> / <Link href="/products">Products</Link>{p.category && <> / <Link href={`/products?category=${p.category.slug}`}>{p.category.name}</Link></>}</div>
        </PageHead>
      <section className="sec" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="pd">
            <Gallery images={p.images} name={p.name} />
            <div>
              <h2 style={{ fontSize: 'clamp(1.4rem,2.6vw,2rem)' }}>{p.name}</h2>
              <p className="meta">{[p.brand && `Brand: ${p.brand}`, p.modelNo && `Model: ${p.modelNo}`, p.category?.name].filter(Boolean).join('  ·  ')}</p>
              {p.shortDescription && <p className="lead" style={{ marginBottom: 20 }}>{p.shortDescription}</p>}
              {p.features?.length > 0 && <ul className="feat" style={{ marginBottom: 26 }}>{p.features.slice(0, 6).map((f, i) => <li key={i}>{f}</li>)}</ul>}
              <div className="row">
                <a href="#enquiry" className="btn">Request a quote</a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn wa"><WaIcon size={20} /> WhatsApp</a>
                {p.brochureUrl && <a href={p.brochureUrl} target="_blank" rel="noopener noreferrer" className="btn line">Download brochure</a>}
              </div>
            </div>
          </div>

          {p.description && <div className="blk"><h2>Overview</h2><p className="prose">{p.description}</p></div>}
          {p.features?.length > 6 && <div className="blk"><h2>All features</h2><ul className="feat" style={{ maxWidth: 800 }}>{p.features.map((f, i) => <li key={i}>{f}</li>)}</ul></div>}
          {p.models?.length > 0 && (
            <div className="blk"><h2>Models</h2><div className="tblw"><table className="tbl"><tbody>{p.models.map((m, i) => <tr key={i}><th>{m.name}</th><td>{m.details}</td></tr>)}</tbody></table></div></div>
          )}
          {p.specifications?.length > 0 && (
            <div className="blk"><h2>Specifications</h2><div className="tblw"><table className="tbl"><tbody>{p.specifications.map((x, i) => <tr key={i}><th>{x.key}</th><td>{x.value}</td></tr>)}</tbody></table></div></div>
          )}
        </div>
      </section>

      <section className="sec alt" id="enquiry">
        <div className="wrap cgrid">
          <div><h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.3rem)' }}>Enquire about {p.name}</h2><div className="ruler" /><p className="lead" style={{ marginTop: 18 }}>Tell us the quantity and application. We will reply with pricing and availability.</p></div>
          <div className="panel"><EnquiryForm product={{ name: p.name, slug: p.slug, modelNo: p.modelNo }} whatsapp={s.company.whatsapp} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec"><div className="wrap"><div className="sec-h"><h2>Related products</h2><div className="ruler" /></div><div className="pgrid">{related.map((r) => <ProductCard key={r._id} p={r} />)}</div></div></section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
