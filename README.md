# Veltronix website (Next.js 14 + MongoDB + Cloudflare R2)

Multi-page, mobile-responsive website with a full admin panel. Everything (products, categories, home/about/contact content, enquiries) is managed from `/admin`.

## Features
- Public pages: Home, Products (filter + search), Product detail, About, Contact
- Admin (`/admin`): products (images, features, models, specifications, brochure PDF), categories, site content (hero, industries, why-us, stats, company details, SEO, map), enquiries inbox, password change
- Enquiries: saved in MongoDB, emailed to `MAIL_TO` (SMTP), WhatsApp buttons (generic + product-specific), floating WhatsApp button
- Google Map on the Contact page (no API key needed; editable in admin)
- Images/PDFs stored on **Cloudflare R2**; images are compressed to WebP in the browser before upload and served through `next/image` (AVIF/WebP, lazy-loaded)
- Performance: static pages with ISR (5 min) plus instant on-demand refresh whenever you save in admin; no heavy client libraries; SEO metadata, sitemap, robots, JSON-LD

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (MongoDB, JWT secret, R2, SMTP).
3. `npm run seed` – creates the admin user (from `ADMIN_EMAIL` / `ADMIN_PASSWORD`), categories and 8 sample products.
4. `npm run dev` → http://localhost:3000 and http://localhost:3000/admin

### Cloudflare R2
1. Cloudflare dashboard → R2 → create a bucket (e.g. `veltronix-media`).
2. Bucket → Settings → **Public access**: connect a custom domain (e.g. `media.your-domain.com`) – recommended – or enable the `r2.dev` URL. Put it in `R2_PUBLIC_URL`.
3. R2 → Manage API tokens → create a token with *Object Read & Write* on the bucket. Copy Account ID, Access Key ID and Secret into `.env.local`.

### Email
Use any SMTP provider (Zoho, Google Workspace, Brevo, SendGrid…). If SMTP is not set, enquiries are still saved and visible in Admin → Enquiries.

## Deploy
- **Vercel** (easiest): push to GitHub, import, add the same environment variables, deploy. Run `npm run seed` once locally against the production `MONGODB_URI`.
- Any Node host: `npm run build && npm start`.
- MongoDB Atlas: allow your host's IP (or 0.0.0.0/0 for Vercel).

## Editing content
- **Admin → Site content**: company details (email, phone, WhatsApp number, address, map), hero text, industries, key figures, about page, why-us, SEO.
- **Admin → Products**: add/edit with images, features, model variants and a specification table.

## Notes
- Change the seeded admin password after first login (Admin → Account) and use a long random `JWT_SECRET`.
- Deleting a product does not delete its files from R2.
- Sample product text/specs come from the Elitech brochure; confirm you are authorised to use Elitech names, images and content, and replace the specs/images as needed.
