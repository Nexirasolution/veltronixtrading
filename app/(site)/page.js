import Link from 'next/link';
import Image from 'next/image';
import HeroChart from '@/components/HeroChart';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { WaIcon } from '@/components/WhatsAppFloat';
import { getSettings, getProducts, getCategories } from '@/lib/data';
import { waLink } from '@/lib/utils';

export const revalidate = 300;

export default async function Home() {
  const [s, products, cats] = await Promise.all([getSettings(), getProducts(), getCategories()]);
  const feat = products.filter((p) => p.featured);
  const shown = (feat.length ? feat : products).slice(0, 6);
  const counts = {};
  products.forEach((p) => p.category && (counts[p.category.slug] = (counts[p.category.slug] || 0) + 1));
  const liveCats = cats.filter((c) => counts[c.slug]);
  const c = s.company;

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1 className="seq s1">{s.hero.title}</h1>
            <p className="seq s2">{s.hero.subtitle}</p>
            <div className="row seq s4">
              <Link href="/products" className="btn">{s.hero.primaryCta}</Link>
              <a href={waLink(c.whatsapp, 'Hello Veltronix, I would like to enquire about your products.')} target="_blank" rel="noopener noreferrer" className="btn ghost"><WaIcon size={20} /> {s.hero.secondaryCta}</a>
            </div>
          </div>
          <HeroChart />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-h">
            <h2>Instruments we supply</h2>
            <div className="ruler" />
            <p>From single-use loggers for shipments to reusable and real-time monitoring devices, find the right instrument for your application.</p>
          </Reveal>
          <Reveal className="pills" style={{ marginBottom: 34 }}>
            {(liveCats.length ? liveCats.map((x) => <Link key={x._id} href={`/products?category=${x.slug}`} className="pill">{x.name} ({counts[x.slug]})</Link>) : s.supply.map((t) => <span key={t} className="pill tag">{t}</span>))}
          </Reveal>
          {shown.length > 0 ? (
            <div className="pgrid">{shown.map((p, i) => <Reveal key={p._id} delay={i * 70}><ProductCard p={p} priority={i < 3} /></Reveal>)}</div>
          ) : <div className="empty">Products will appear here once added from the admin panel.</div>}
          <div style={{ marginTop: 34 }}><Link href="/products" className="btn line">View all products</Link></div>
          {liveCats.length > 0 && <p className="lead" style={{ marginTop: 30 }}>We also supply: {s.supply.join(', ')}.</p>}
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Reveal className="sec-h"><h2>Industries we serve</h2><div className="ruler" /></Reveal>
          <div className="ind">
            {s.industries.map((x, i) => (
              <Reveal as="article" key={x.title} delay={(i % 2) * 80}><h3>{x.title}</h3><p>{x.text}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <h2 style={{ fontSize: 'clamp(1.8rem,3.6vw,2.8rem)' }}>{s.about.heading}</h2>
            <div className="ruler" />
            <p className="lead" style={{ margin: '22px 0 26px' }}>{s.about.paragraphs[0]}</p>
            <Link href="/about" className="btn line">About {c.name}</Link>
          </Reveal>
          <Reveal delay={120} className="stats">
            {s.stats.map((x) => <div className="stat" key={x.label}><b>{x.value}</b><span>{x.label}</span></div>)}
          </Reveal>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Reveal className="sec-h"><h2>Why choose {c.name}</h2><div className="ruler" /></Reveal>
          <div className="why">
            {s.whyUs.map((x, i) => <Reveal key={x.title} delay={(i % 3) * 80}><h3>{x.title}</h3><p>{x.text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Not sure which instrument you need? Tell us your application.</h2>
          <div className="row">
            <Link href="/contact#enquiry" className="btn">Send an enquiry</Link>
            <a href={waLink(c.whatsapp, 'Hello Veltronix, I need help choosing an instrument.')} target="_blank" rel="noopener noreferrer" className="btn wa"><WaIcon size={20} /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
