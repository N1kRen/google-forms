# Nova Dentica Warsaw

Production-ready multilingual landing website for a premium dental clinic in Warsaw.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS 4
- Supabase / PostgreSQL
- Zod validation
- Google Sheets API, server-side only
- Vercel-ready deployment

## Local Setup

```bash
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`. The root route redirects to `/pl`.

## Environment

Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Never expose `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, or `GOOGLE_SHEET_ID` in Client Components.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Copy Project URL into `NEXT_PUBLIC_SUPABASE_URL`.
5. Copy anon key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Copy service role key into `SUPABASE_SERVICE_ROLE_KEY`.

The lead form saves into `public.leads` before any external integration is attempted.

## Google Sheets Setup

1. Create a Google Cloud project.
2. Enable Google Sheets API.
3. Create a Service Account.
4. Create a JSON key for that Service Account.
5. Put the service account email into `GOOGLE_CLIENT_EMAIL`.
6. Put the private key into `GOOGLE_PRIVATE_KEY`.
7. Create a Google Sheet and add a sheet tab named `Leads`.
8. Share the Google Sheet with the Service Account email.
9. Put the spreadsheet ID into `GOOGLE_SHEET_ID`.

Recommended first row:

```text
created_at, id, first_name, last_name, email, phone, service, message, language, source_page, consent, google_sheet_synced, google_sheet_error, source
```

If Google Sheets sync fails after Supabase save, the user still receives a safe success response and `google_sheet_error` is updated in Supabase.

## Vercel Deployment

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add all environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_SITE_URL` to the final production URL.
5. Deploy.

## Custom Domain

1. In Vercel, open Project Settings -> Domains.
2. Add the custom domain.
3. Follow the DNS instructions shown by Vercel.
4. After DNS propagation, update `NEXT_PUBLIC_SITE_URL`.
5. Redeploy so sitemap, canonical URLs and Open Graph URLs use the final domain.

## Future Resend Integration

The project includes `src/lib/notifications/lead-notifications.ts` as a safe placeholder.

When ready, add:

```bash
RESEND_API_KEY=
EMAIL_FROM=
OWNER_EMAIL=
```

Then implement sending inside `notifyLeadOwner`. Keep it server-side and do not change the lead form contract.

## Verification

```bash
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```
