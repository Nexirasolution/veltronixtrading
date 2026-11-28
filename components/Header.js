'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';

const LINKS = [['/about', 'About'], ['/contact', 'Contact']];

/**
 * categories: [{ name, slug, products: [{ name, slug }] }]   (see getMenuCategories in lib/data.js)
 * Categories with products get a chevron + a product list; the others link straight to their category.
 */
export default function Header({ name, phone = '', email = '', whatsapp = '', categories = [] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const [mega, setMega] = useState(false);
  const firstWith = Math.max(0, categories.findIndex((c) => c.products?.length));
  const [active, setActive] = useState(firstWith);
  const bar = useRef(null);
  const closeTimer = useRef(0);

  const isMobile = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches;
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (min-width: 901px)').matches;

  const openMega = () => { clearTimeout(closeTimer.current); setMega(true); setActive((a) => (a < 0 ? firstWith : a)); };
  const closeMega = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMega(false), 140); };

  useEffect(() => { setOpen(false); setMega(false); }, [path]);
  useEffect(() => { document.body.classList.toggle('lock', open); return () => document.body.classList.remove('lock'); }, [open]);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { setOpen(false); setMega(false); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  useEffect(() => {
    const d = (e) => { if (!e.target.closest('.mega-wrap')) setMega(false); };
    document.addEventListener('pointerdown', d);
    return () => document.removeEventListener('pointerdown', d);
  }, []);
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

  const productsActive = path.startsWith('/products');

  return (
    <header className={`hdr ${sc ? 'sc' : ''}`}>
      <div className="wrap">
        <Link href="/" className="logo" aria-label={`${name} home`}>
          <Image src="/logo.webp" alt={name} width={192} height={64} priority />
        </Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav id="nav" className={`nav ${open ? 'open' : ''}`} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          <Link href="/" className="l" aria-current={path === '/' ? 'page' : undefined}>Home</Link>

          {categories.length === 0 ? (
            <Link href="/products" className="l" aria-current={productsActive ? 'page' : undefined}>Products</Link>
          ) : (
            <div
              className={`mega-wrap ${mega ? 'is-open' : ''}`}
              onMouseEnter={() => canHover() && openMega()}
              onMouseLeave={() => canHover() && closeMega()}
            >
              <button
                type="button"
                className="mega-trigger"
                aria-expanded={mega}
                aria-haspopup="true"
                aria-controls="mega"
                aria-current={productsActive ? 'page' : undefined}
                onClick={() => { if (isMobile()) setActive(-1); else setActive((a) => (a < 0 ? firstWith : a)); setMega((v) => !v); }}
              >
                Products
                <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>

              <div id="mega" className="mega" hidden={!mega}>
                <ul className="mega-cats">
                  <li className="mega-label">Categories</li>
                  <li className="mega-all"><div className="mega-row"><Link href="/products" className="mega-cat">All products</Link></div></li>
                  {categories.map((c, i) => {
                    const has = c.products?.length > 0;
                    return (
                      <li key={c.slug} className={i === active ? 'on' : ''}>
                        <div className="mega-row" onMouseEnter={() => has && canHover() && setActive(i)}>
                          <Link
                            href={`/products?category=${c.slug}`}
                            className="mega-cat"
                            onFocus={() => has && !isMobile() && setActive(i)}
                          >
                            {c.name}
                          </Link>
                          {has && (
                            <button
                              type="button"
                              className="mega-chev"
                              aria-label={`Show ${c.name} products`}
                              aria-expanded={i === active}
                              onClick={() => setActive(isMobile() && i === active ? -1 : i)}
                            >
                              <svg viewBox="0 0 7 12" aria-hidden="true"><path d="M1 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          )}
                        </div>
                        {has && (
                          <ul className="mega-subs">
                            <li className="mega-label">{c.name}</li>
                            {c.products.map((p) => (
                              <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>
                            ))}
                            <li className="mega-viewall"><Link href={`/products?category=${c.slug}`}>View all {c.name}</Link></li>
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {LINKS.map(([h, l]) => (
            <Link key={h} href={h} className="l" aria-current={path.startsWith(h) ? 'page' : undefined}>{l}</Link>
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