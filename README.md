# International Medical Center — website & CMS

Public website, online appointment requests and an admin CMS for International Medical Center (ICM), Dar es Salaam.

- **Frontend:** Next.js 16.5 (App Router, Cache Components, Partial Prefetching), React 19, Tailwind CSS 4 — hosted on Vercel
- **Backend:** Supabase (Postgres + Auth + Storage) with row-level security
- **Email:** Resend (optional)

## What's included

| Area | Path |
| --- | --- |
| Home (split hero with admin-managed scrolling photos) | `/` |
| Clinics & clinic pages | `/clinics`, `/clinics/[slug]` |
| Doctors & profiles | `/doctors`, `/doctors/[slug]` |
| Searchable lab test list | `/lab-tests` |
| 3-step booking (clinic → time → details) | `/book` (accepts `?clinic=` and `?doctor=`) |
| About, Contact (message form + map), Privacy | `/about`, `/contact`, `/privacy` |
| Admin CMS | `/admin` (sign in at `/login`) |
| SEO | `sitemap.xml`, `robots.txt` (search engines and AI assistants allowed), `llms.txt`, JSON-LD, Open Graph |

Public pages are prerendered and cached; saving anything in the admin refreshes the site immediately (`updateTag("cms")`).

### Admin CMS

Staff can edit clinics (services, highlights, features, images, SEO), doctors, hero photos, gallery, testimonials, FAQs and every site setting (contact details, opening hours, hero text, announcement bar, about text, socials, Google tags). The **Inbox** lists appointment requests and contact messages; each appointment has a one-click **Send WhatsApp confirmation** button and a status (New → Contacted → Confirmed → Closed).

Opening hours in Settings also drive the booking time slots (30-minute slots, same-day requests need 2 hours' notice, 60 days ahead).

## Local development

```bash
npm install
cp .env.example .env.local      # fill in the Supabase keys
npm run dev                     # http://localhost:3000
```

Without Supabase keys the site still runs on the built-in content in `src/lib/seed.ts` (booking and admin are disabled).

### Local Supabase (optional)

```bash
supabase start                  # uses supabase/config.toml (API on :56321)
supabase db reset               # applies migrations + seed.sql
```

## Production setup

1. **Create a Supabase project**, then run `supabase/migrations/*.sql` followed by `supabase/seed.sql` in the SQL editor (or `supabase link && supabase db push`, then run the seed).
2. **Create the first admin:** Supabase → Authentication → Users → *Add user* (with a password), then in the SQL editor:
   ```sql
   update auth.users
   set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'
   where email = 'staff@your-domain';
   ```
   Only users with `role = admin` can sign in to `/admin`.
3. **Vercel:** import the GitHub repo, add the environment variables from `.env.example`, deploy.
4. In **Supabase → Authentication → URL configuration**, set the Site URL to the live domain.
5. Once the domain is final, set `NEXT_PUBLIC_SITE_URL` and add the Google Search Console verification code in Admin → Settings → Google tags.

Regenerate `supabase/seed.sql` after editing `src/lib/seed.ts`:

```bash
node --experimental-strip-types scripts/gen-seed.mts
```

## Brand assets

`public/brand/` holds the vector logo (traced from the original artwork), white and reverse versions, the globe mark and PNG exports. Favicons, app icons and the social preview image live in `src/app/` and `public/icons/`.
