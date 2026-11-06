import Link from 'next/link';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { getSettings } from '@/lib/data';

export const revalidate = 300;
export const metadata = { title: 'About us', alternates: { canonical: '/about' } };

export default async function About() {
  const s = await getSettings();
  const a = s.about;
  return (
    <>
      <section className="phead"><div className="wrap"><h1>About {s.company.legalName}</h1><p>{s.company.tagline}</p></div></section>
      <section className="sec">
        <div className={`wrap ${a.image ? 'split' : ''}`}>
          <Reveal>
            <h2 style={{ fontSize: 'clamp(1.7rem,3.2vw,2.5rem)', maxWidth: '24ch' }}>{a.heading}</h2>
            <div className="ruler" />
            <div style={{ marginTop: 24, display: 'grid', gap: 16, maxWidth: '68ch', color: '#2d4655' }}>{a.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
          </Reveal>
          {a.image && <Reveal delay={100} className="imgbox"><Image src={a.image} alt={s.company.name} fill sizes="(max-width:860px) 100vw, 560px" /></Reveal>}
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap mv">
          <Reveal><div><h3>Our mission</h3><p>{a.mission}</p></div></Reveal>
          <Reveal delay={100}><div><h3>Our vision</h3><p>{a.vision}</p></div></Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-h"><h2>Why choose {s.company.name}</h2><div className="ruler" /></Reveal>
          <div className="why">{s.whyUs.map((x, i) => <Reveal key={x.title} delay={(i % 3) * 80}><h3>{x.title}</h3><p>{x.text}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="cta"><div className="wrap"><h2>Let’s find the right instrument for your business.</h2><Link href="/contact#enquiry" className="btn">Contact us</Link></div></section>
    </>
  );
}
