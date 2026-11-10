'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';

const LINKS = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']];

export default function Header({ name, phone = '', email = '', whatsapp = '' }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const bar = useRef(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.classList.toggle('lock', open); return () => document.body.classList.remove('lock'); }, [open]);
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
        setSc(y > 8);
        if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [path]);
  return (
    <header className={`hdr ${sc ? 'sc' : ''}`}>
      <div className="wrap">
        <Link href="/" className="logo" aria-label={`${name} home`}>
          <Image src="/logo.webp" alt={name} width={192} height={64} priority />
        </Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav id="nav" className={`nav ${open ? 'open' : ''}`} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {LINKS.map(([h, l]) => (
            <Link key={h} href={h} className="l" aria-current={(h === '/' ? path === '/' : path.startsWith(h)) ? 'page' : undefined}>{l}</Link>
          ))}
          <Link href="/contact#enquiry" className="btn sm">Get a quote</Link>
          <div className="nav-extra">
            <span>Talk to us</span>
            {phone && <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>}
            {whatsapp && <a href={`https://wa.me/${String(whatsapp).replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">WhatsApp chat</a>}
            {email && <a href={`mailto:${email}`}>{email}</a>}
          </div>
        </nav>
        <div className={`scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      </div>
      <div className="prog" ref={bar} aria-hidden="true" />
    </header>
  );
}
