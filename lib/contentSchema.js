// Describes the "Site content" editor in the admin panel.
// t: text (default) | area | image | list (array of strings) | items (array of objects)
export const SCHEMA = [
  { id: 'company', label: 'Company & contact', fields: [
    { k: 'name', l: 'Brand name (header/footer)' }, { k: 'legalName', l: 'Legal name' }, { k: 'tagline', l: 'Tagline' },
    { k: 'email', l: 'Enquiry email' }, { k: 'phone', l: 'Phone (displayed)' },
    { k: 'whatsapp', l: 'WhatsApp number', hint: 'Digits only with country code, e.g. 971506559045' },
    { k: 'address', l: 'Address', t: 'area' }, { k: 'hours', l: 'Working hours' },
    { k: 'mapQuery', l: 'Google Maps search text', hint: 'Used to build the map automatically.' },
    { k: 'mapEmbedUrl', l: 'Google Maps embed URL (optional)', hint: 'Google Maps → Share → Embed a map → copy the src="…" URL. Overrides the search text.' },
  ] },
  { id: 'social', label: 'Social links', fields: [{ k: 'linkedin', l: 'LinkedIn URL' }, { k: 'facebook', l: 'Facebook URL' }, { k: 'instagram', l: 'Instagram URL' }] },
  { id: 'hero', label: 'Home – hero', fields: [
    { k: 'title', l: 'Headline', t: 'area' }, { k: 'subtitle', l: 'Sub-headline', t: 'area' },
    { k: 'primaryCta', l: 'Primary button text' }, { k: 'secondaryCta', l: 'WhatsApp button text' },
  ] },
  { id: 'supply', label: 'Home – what we supply', arr: { t: 'list', l: 'Instrument types' } },
  { id: 'industries', label: 'Industries', arr: { t: 'items', l: 'Industries', fields: [{ k: 'title', l: 'Title' }, { k: 'text', l: 'Description', t: 'area' }, { k: 'image', l: 'Image (optional)', t: 'image' }] } },
  { id: 'stats', label: 'Key figures', arr: { t: 'items', l: 'Figures', fields: [{ k: 'value', l: 'Value' }, { k: 'label', l: 'Label' }] } },
  { id: 'about', label: 'About page', fields: [
    { k: 'heading', l: 'Heading', t: 'area' }, { k: 'paragraphs', l: 'Paragraphs', t: 'list', area: true },
    { k: 'mission', l: 'Mission', t: 'area' }, { k: 'vision', l: 'Vision', t: 'area' }, { k: 'image', l: 'Side image (optional)', t: 'image' },
  ] },
  { id: 'whyUs', label: 'Why choose us', arr: { t: 'items', l: 'Reasons', fields: [{ k: 'title', l: 'Title' }, { k: 'text', l: 'Description', t: 'area' }] } },
  { id: 'seo', label: 'SEO', fields: [{ k: 'title', l: 'Default page title' }, { k: 'description', l: 'Default meta description', t: 'area' }] },
];
