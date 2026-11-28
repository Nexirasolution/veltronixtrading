import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { getSettings, getMenuCategories } from '@/lib/data';

export const revalidate = 60; // menu + settings refresh at most once a minute

export async function generateMetadata() {
  const s = await getSettings();
  const base = process.env.SITE_URL || 'http://localhost:3000';
  return {
    metadataBase: new URL(base),
    title: { default: s.seo.title, template: `%s | ${s.company.name}` },
    description: s.seo.description,
    openGraph: { type: 'website', siteName: s.company.legalName, title: s.seo.title, description: s.seo.description, images: ['/logo.webp'] },
    alternates: { canonical: '/' },
  };
}

export default async function SiteLayout({ children }) {
  const [s, categories] = await Promise.all([getSettings(), getMenuCategories()]);
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: s.company.legalName,
    email: s.company.email, telephone: s.company.phone, address: s.company.address,
    url: process.env.SITE_URL, logo: `${process.env.SITE_URL || ''}/logo.webp`,
  };
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header
        name={s.company.name}
        phone={s.company.phone}
        email={s.company.email}
        whatsapp={s.company.whatsapp}
        categories={categories}
      />
      <main id="main">{children}</main>
      <Footer s={s} />
      <WhatsAppFloat number={s.company.whatsapp} />
      <MobileBar phone={s.company.phone} whatsapp={s.company.whatsapp} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    </>
  );
}