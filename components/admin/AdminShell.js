'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

const NAV = [['/admin', 'Dashboard'], ['/admin/products', 'Products'], ['/admin/categories', 'Categories'], ['/admin/content', 'Site content'], ['/admin/enquiries', 'Enquiries'], ['/admin/account', 'Account']];

export default function AdminShell({ children }) {
  const path = usePathname();
  const router = useRouter();
  if (path === '/admin/login') return children;
  async function logout() { await fetch('/api/admin/logout', { method: 'POST' }); router.push('/admin/login'); router.refresh(); }
  return (
    <div className="adm">
      <aside>
        <div className="brand"><Image src="/logo.webp" alt="Veltronix" width={100} height={34} /></div>
        {NAV.map(([h, l]) => <Link key={h} href={h} aria-current={(h === '/admin' ? path === h : path.startsWith(h)) ? 'page' : undefined}>{l}</Link>)}
        <a href="/" target="_blank" rel="noreferrer">View website ↗</a>
        <button className="lo" onClick={logout}>Log out</button>
      </aside>
      <main>{children}</main>
    </div>
  );
}
