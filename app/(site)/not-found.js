import Link from 'next/link';
export default function NotFound() {
  return <section className="sec"><div className="wrap" style={{ textAlign: 'center' }}><h1 style={{ fontSize: '3rem' }}>Page not found</h1><p className="lead" style={{ margin: '14px auto 28px' }}>The page you are looking for does not exist or has moved.</p><Link href="/products" className="btn">Browse products</Link></div></section>;
}
