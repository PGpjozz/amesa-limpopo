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
3. Set the build command to `prisma generate && next build` (or rely on `postinstall`).
4. Run `prisma db push` against your production database and `npm run db:seed`.
