import Link from 'next/link';
import Image from 'next/image';
import EmailLink from './EmailLink';

export default function Footer({ s }) {
  const c = s.company;
  const socials = [['LinkedIn', s.social.linkedin], ['Facebook', s.social.facebook], ['Instagram', s.social.instagram]].filter(([, u]) => u);
  const subject = 'Enquiry from Veltronix website';
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="cols">
          <div>
            <span className="lg"><Image src="/logo.webp" alt={c.name} width={120} height={40} /></span>
            <p>{c.tagline}</p>
            {socials.length > 0 && <ul className="row" style={{ marginTop: 14, gap: 18 }}>{socials.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>}
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{[['/', 'Home'], ['/products', 'Products'], ['/about', 'About us'], ['/contact', 'Contact']].map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><EmailLink email={c.email} subject={subject} /></li>
              <li><a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a></li>
              <li>{c.address}</li>
            </ul>
          </div>
        </div>
        <div className="bt"><span>© {new Date().getFullYear()} {c.legalName}. All rights reserved.</span><span>{c.hours}</span></div>
        <p style={{ textAlign: 'center', marginTop: 16, fontSize: '.88rem' }}>Designed and developed by <a href="https://www.nexirasolution.in" target="_blank" rel="noopener noreferrer" style={{ color: '#7fd3e6', fontWeight: 600 }}>Nexira Solution</a></p>
      </div>
    </footer>
  );
}