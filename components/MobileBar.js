import Link from 'next/link';
import { WaIcon } from './WhatsAppFloat';
import { waLink } from '@/lib/utils';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

/** Sticky bottom action bar, shown on phones/tablets only (CSS). */
export default function MobileBar({ phone, whatsapp }) {
  return (
    <nav className="mbar" aria-label="Quick contact">
      <a href={`tel:${phone.replace(/\s/g, '')}`}>
        <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.100 4.200 2 2 0 014.100 2h3a2 2 0 012 1.700c.1 1 .4 1.900.7 2.800a2 2 0 01-.5 2.100L8.100 9.900a16 16 0 006 6l1.300-1.300a2 2 0 012.100-.4c.9.3 1.800.6 2.800.7a2 2 0 011.700 2z" /></svg>
        Call
      </a>
      <a className="w" href={waLink(whatsapp, 'Hello Veltronix, I would like to enquire about your products.')} target="_blank" rel="noopener noreferrer">
        <WaIcon size={22} color="#17924a" />
        WhatsApp
      </a>
      <Link className="q" href="/contact#enquiry">
        <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M4 4h16v13H7l-3 3z" /><path d="M8 9h8M8 12.500h5" /></svg>
        Get a quote
      </Link>
    </nav>
  );
}
