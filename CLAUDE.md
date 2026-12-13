@AGENTS.md

# International Medical Center (ICM) website

Public site + admin CMS for International Medical Center, Tropical Center, New Bagamoyo Road, Dar es Salaam
("An American Healthcare Institution"). Sister sites, same owner: International Eye Clinic
(`/Users/admin/International-Eye-Clinic`) and Hope IVF (`/Users/admin/Hope IVF Clinic/web`). Photos are shared across all three.

## Stack

- Next.js 16.5 (App Router, `cacheComponents`), React 19, Tailwind v4, lucide icons, Plus Jakarta Sans.
- Supabase (Postgres + Auth + Storage, RLS) for content, bookings and messages. Resend for email notifications.
- Hosted on Vercel, project `international-medical-center` (team africanus-s-projects).
  Live: https://international-medical-center.vercel.app. GitHub: africanuspanga/international-medical-center (public).
- **Deploys are by CLI, not git**: the Vercel project is not connected to the repo. After pushing, run `vercel --prod --yes`.

## Commands

```bash
npm run dev -- -p 3100        # dev server (use 127.0.0.1:3100; allowedDevOrigins is set)
npx tsc --noEmit && npx eslint src && npx next build   # run all three before committing
supabase start                # local Supabase on ports 563xx, db container supabase_db_icm
node --experimental-strip-types scripts/gen-seed.mts   # regenerate supabase/seed.sql after editing src/lib/seed.ts
```

`.env.local` (gitignored) holds local Supabase keys and a local test admin (`DEV_ADMIN_EMAIL` / `DEV_ADMIN_PASSWORD`).
Never print or commit its values. `.env.example` lists every variable.

## How it fits together

- `src/lib/seed.ts` is the built-in content. Without Supabase keys the site renders from it (booking and admin disabled);
  with keys, database rows win. `supabase/seed.sql` is generated from it (`on conflict do nothing`, so it never overwrites
  edited rows; the local DB may hold older copy).
- `src/lib/cms/content.ts`: all public reads, `'use cache'` + `cacheLife("days")` + `cacheTag("cms")`. Admin server
  actions call `updateTag("cms")`, which refreshes every page and the search index.
- `src/lib/cms/collections.ts`: what the admin can edit (collections, settings groups, Google tag IDs).
- Routes: `src/app/(site)/` public pages, `src/app/admin/` CMS, `src/app/login/`, `src/proxy.ts` guards admin.
  Dynamic pages use `generateStaticParams` and wrap URL-dependent content in Suspense.
- Booking (`src/components/booking/booking-form.tsx`) is request-then-confirm: staff confirm by phone or WhatsApp from
  the admin inbox. Slots come from the opening hours in settings.
- Search: `src/lib/search-index.ts` builds the index (clinics, doctors, treatments, lab tests, FAQs, pages, plus everyday
  synonyms in `CLINIC_TERMS`), served prebuilt at `/search-index.json`. `src/lib/search.ts` ranks on the client.
  UI: header dialog (`components/search/site-search.tsx`, "/" or Ctrl/⌘+K) and `/search?q=` page.
- SEO: `sitemap.ts`, `robots.ts` (all AI crawlers allowed), `llms.txt`, JSON-LD (MedicalClinic, Physician, FAQPage,
  BreadcrumbList, WebSite SearchAction).

## Style rules (keep these)

- Design was "unslopped": no tinted icon tiles, blurred blobs, gradients, glow shadows, hover lift/zoom or uppercase
  tracked labels. Plain line icons (stroke 1.5), hairline borders, `transition-colors`, navy + brand red only.
- Copy follows the no-AI-tells rules (`/Users/admin/Downloads/cv-chap-seo-main-strategies/no-ai-tells-SKILL.md`):
  no em dashes in visible text, no filler like "comprehensive", "personalised", "world-class"; specific facts only.
  Never invent reviews, numbers or claims.
- English only. Sentence case headings.

## State at end of 2026-12-13 session

- **Uncommitted**: the site search (new files under `src/app/(site)/search`, `src/app/search-index.json`,
  `src/components/search`, `src/lib/search*.ts`; edits to header-nav, json-ld, lab-search). Built and tested locally.
  Next step: commit, push, `vercel --prod --yes`.
- **Pushed but not deployed**: commit `2507708` (doctor name badges, copy rewrite). The search deploy will include it.
- Production has **no Supabase project yet**, so booking and admin are off live. Needed from the owner: Supabase
  project + keys in Vercel env, ICM email address, confirmed opening hours (currently copied from the Eye clinic),
  final domain (then set `NEXT_PUBLIC_SITE_URL`).
- No doctor portraits exist. Cards show a name badge until staff upload photos in Admin > Doctors. Don't guess faces
  from facility photos.
- Sister sites: both pushed to `main` (they auto-deploy from git). Eye has an untracked user folder
  `public/new hero section sliders/` that must not be committed or deleted without asking.
- Always ask before committing, pushing or deploying.
