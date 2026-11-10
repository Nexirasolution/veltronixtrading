import EmailLink from '@/components/EmailLink';
import PageHead from '@/components/PageHead';
import EnquiryForm from '@/components/EnquiryForm';
import { WaIcon } from '@/components/WhatsAppFloat';
import { getSettings } from '@/lib/data';
import { waLink } from '@/lib/utils';

export const revalidate = 300;
export const metadata = { title: 'Contact us', description: 'Send an enquiry, chat on WhatsApp or visit us at Sharjah Media City Free Zone, UAE.', alternates: { canonical: '/contact' } };

export default async function Contact() {
  const st = await getSettings();
  const c = st.company;
  const map = c.mapEmbedUrl || `https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery || c.address)}&output=embed`;
  const open = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery || c.address)}`;
  const subject = 'Enquiry from Veltronix website';
  const body = 'Hello Veltronix,\n\nI would like to enquire about: ';
  return (
    <>
      <PageHead title="Contact us" subtitle="Send your requirement and we will respond with pricing and availability." image={st.pageBanners.contact} />
      <section className="sec" id="enquiry">
        <div className="wrap cgrid">
          <div className="panel"><h2 style={{ fontSize: '1.6rem', marginBottom: 20 }}>Send an enquiry</h2><EnquiryForm whatsapp={c.whatsapp} /></div>
          <div>
            <h2 style={{ fontSize: '1.6rem' }}>{c.legalName}</h2>
            <ul className="cinfo" style={{ marginTop: 10 }}>
              <li><span>Email</span><EmailLink email={c.email} subject={subject} body={body} /></li>
              <li><span>Phone</span><a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a></li>
              <li><span>WhatsApp</span><a href={waLink(c.whatsapp, 'Hello Veltronix')} target="_blank" rel="noopener noreferrer">Chat with us</a></li>
              <li><span>Address</span><span style={{ color: 'inherit', fontSize: 'inherit' }}>{c.address}</span></li>
              {c.hours && <li><span>Hours</span><span style={{ color: 'inherit', fontSize: 'inherit' }}>{c.hours}</span></li>}
            </ul>
            <div className="row" style={{ marginTop: 20 }}>
              <a className="btn wa" href={waLink(c.whatsapp, 'Hello Veltronix, I would like to enquire about your products.')} target="_blank" rel="noopener noreferrer"><WaIcon size={20} /> WhatsApp us</a>
              <EmailLink email={c.email} subject={subject} body={body} className="btn">Email us</EmailLink>
              <a className="btn line" href={open} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            </div>
            <div className="map"><iframe src={map} title="Veltronix location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
          </div>
        </div>
      </section>
    </>
  );
}
