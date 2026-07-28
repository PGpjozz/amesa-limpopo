# AMESA Limpopo Website

Production-ready Next.js site for the Association for Mathematics Education of South Africa — Limpopo chapter.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- PostgreSQL + Prisma
- Auth.js (NextAuth) — admin only
- Cloudinary — media uploads
- Framer Motion + Lucide React

## Getting started

1. Copy environment variables:

```bash
cp .env.example .env
```

2. Set `DATABASE_URL` to your PostgreSQL database and fill in Auth / Cloudinary values.

3. Install and prepare the database:

```bash
npm install
npx prisma db push
npm run db:seed
```

4. Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

Default seed credentials (change immediately):

- Email: `admin@amesalimpopo.org.za`
- Password: `ChangeMe123!`

## Features

- Public site: about, committee, events, olympiads (school registration), membership enquiries, resources, downloads, gallery, news, contact, privacy (POPIA)
- Newsletter signup in footer
- Admin CMS: news, events, gallery, downloads, committee edit, registrations inbox, messages (mark read), settings
- Sample PDFs in `/public/documents` (regenerate with `npm run docs:sample-pdfs`)

## Notes

- Without `DATABASE_URL`, public pages render with built-in demo content so you can develop the UI.
- Admin CRUD, contact messages, olympiad/membership forms, and newsletter storage require a working database.
- File uploads require Cloudinary credentials.
- Update contact/social details in Admin → Settings (footer and contact page read from CMS).

## Deploy on Vercel

1. Push the repo and import into Vercel.
2. Add environment variables from `.env.example`.
3. Set `NEXT_PUBLIC_SITE_URL` and `AUTH_URL` to `https://www.amesalimpopo.org.za`.
4. Set the build command to `prisma generate && next build` (or rely on `postinstall`).
5. Run `prisma db push` against your production database and `npm run db:seed`.

## SEO / Google Search

The site is set up for Google indexing with:

- Per-page metadata, canonical URLs (www), Open Graph, and Twitter cards
- `/sitemap.xml` and `/robots.txt`
- JSON-LD for organization, website, breadcrumbs, FAQs, news, and events
- Dynamic Open Graph image at `/opengraph-image`

### Make it findable on Google

1. On Vercel, set:
   - `NEXT_PUBLIC_SITE_URL=https://www.amesalimpopo.org.za`
   - `AUTH_URL=https://www.amesalimpopo.org.za`
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=` your Search Console HTML tag token
2. Open [Google Search Console](https://search.google.com/search-console)
3. Add the **Domain** property `amesalimpopo.org.za` (covers apex + www) or the URL-prefix `https://www.amesalimpopo.org.za`
4. Submit sitemap: `https://www.amesalimpopo.org.za/sitemap.xml`
5. Use **URL Inspection → Request indexing** for the homepage

Google can take days to weeks to show results. Keep publishing news/events so the sitemap stays fresh.
