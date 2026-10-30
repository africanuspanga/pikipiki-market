# PikiPiki Market

Motorbike shop for Tanzania — Next.js 16 (App Router) + Supabase + Tailwind v4.

## Run locally
```bash
npm install
npm run dev            # http://localhost:3000
```
Secrets live in `.env.local` (git-ignored — never commit it).

## Admin
- Sign in at `/admin/login`
- Add another admin: `npm run admin:create -- email@example.com "StrongPassword"`

## Database
- Schema, RLS policies, storage bucket and starter brands/reviews: `supabase/schema.sql`
- Apply (safe to re-run): `npm run db:setup`
- Seed the starter bikes from the photos: `npm run db:seed`

## Where things are
- Landing page: `src/app/(site)/[lang]/page.tsx`, sections in `src/components/site/`
- Admin: `src/app/admin/`, components in `src/components/admin/`
- Brand logos: `public/brands/<slug>.png` (map in `src/lib/site.ts`)
- Phone / WhatsApp number: `WHATSAPP_NUMBER` and `PHONE_DISPLAY` in `src/lib/format.ts`

## Languages and catalog updates
- Public pages use `/en` and `/sw`; the toggle preserves the current path, filters and anchor. Old unprefixed URLs redirect and preserve their query parameters.
- Storefront translations: `src/lib/i18n.ts`. Product names, customer reviews and free-text catalog descriptions remain as entered by the admin.
- Available counts include published `in_stock` and `low_stock` listings. Sold counts include published `sold_out` listings, not historic transaction totals. Pre-orders are separate.
- Both catalogs support minimum/maximum TSh prices. Listings with no stated price are excluded when a price bound is active.
- Spare galleries support five photos. The first is the cover. Existing single photos remain supported. Apply only the additive migration with `node --env-file=.env.local scripts/migrate-spare-photos.mjs` (already applied to the connected project during this update).
- The hero supports one optional subtle background photo; old extra slider slots are retained in the database but unused.
- SEO includes localized metadata, canonical URLs, English/Swahili alternates, sitemap links, dealer/product structured data and admin noindex.

## Validation
- `npm run build`
- `node --experimental-strip-types --test tests/catalog.test.mjs`
