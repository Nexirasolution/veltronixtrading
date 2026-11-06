'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const LINKS = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']];

export default function Header({ name }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="hdr">
      <div className="wrap">
        <Link href="/" className="logo" aria-label={`${name} home`}>
          <Image src="/logo.webp" alt={name} width={140} height={47} priority />
        </Link>
        <button className="burger" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav id="nav" className={`nav ${open ? 'open' : ''}`}>
          {LINKS.map(([h, l]) => (
            <Link key={h} href={h} className="l" aria-current={(h === '/' ? path === '/' : path.startsWith(h)) ? 'page' : undefined}>{l}</Link>
          ))}
          <Link href="/contact#enquiry" className="btn sm">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
