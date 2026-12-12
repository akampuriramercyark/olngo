# Deploying OLNGO to Vercel

The site is plain HTML/CSS/JS in `static/`. There is **no build step**: Vercel
publishes `static/` exactly as it is. `vercel.json` tells Vercel to do that and
to serve clean URLs.

## What to run

From this directory (`/home/team/shared/olngo`), once the Vercel account is
connected and `VERCEL_TOKEN` is available:

```bash
# first time: create the project and go live
bunx vercel deploy --prod --yes --token "$VERCEL_TOKEN"

# later deploys: same command, same project
bunx vercel deploy --prod --yes --token "$VERCEL_TOKEN"
```

Or, if the project is connected to the GitHub repo: push `static/`, `vercel.json`
and `.vercelignore` (currently `static/` is **not committed**), then every push to
the default branch deploys. Framework preset: **Other** — `vercel.json` already
sets the output directory and suppresses the build.

Local check before deploying (does not touch the live port 3000):

```bash
python3 -m http.server 8080 --directory static
```

## What `vercel.json` does

- `outputDirectory: "static"` — publishes `static/` as-is; `framework: null`,
  plus echo-only install/build commands, so Vercel never runs the TanStack build
  in this repo.
- `cleanUrls: true` — `/about` serves `about.html`; `/about.html` 308-redirects to
  `/about`. `trailingSlash: false` drops trailing slashes. Links inside the HTML
  still point at `/about.html` and are redirected, so the pages themselves needed
  no edits.
- One rewrite: `/campaigns` → `/campaigns.html`, because `static/campaigns/` is
  also a folder of campaign pages and the page must win at that address.
- `.vercelignore` keeps the TanStack app, `node_modules` and local scripts out of
  the upload.
- Headers: `nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`,
  a restrictive `Permissions-Policy` and HSTS on everything; one-year immutable
  caching for `/assets/*`, `/photos/*`, `/brand/*`; HTML always revalidates.

Published: 15 root pages (`/`, `/about`, `/programs`, `/uganda`, `/malawi`,
`/impact`, `/campaigns`, `/stories`, `/gallery`, `/donate`, `/sponsor`,
`/partner`, `/contact`, `/privacy`, `/safeguarding`), 6 campaign pages under
`/campaigns/<slug>`, plus `assets/`, `photos/`, `brand/`, `robots.txt`,
`sitemap.xml` and `favicon.png`.

## The forms — what `/api/enquiry` needs

The three enquiry forms (contact, partner, sponsor) POST JSON to
`/api/enquiry`. A static deployment has nothing listening there, so **as shipped
on Vercel the forms will show "could not be sent"**. To make them work, one of:

1. **Add a Vercel Function** at `api/enquiry.js` (Node runtime, no build step
   needed) that validates and stores the submission — this is what `server.ts`
   does today for the port-3000 preview, and it can be ported nearly verbatim
   using `@neondatabase/serverless`.
2. **Rewrite `/api/enquiry`** in `vercel.json` to a host running `server.ts`
   (that server binds `0.0.0.0:3000` and already implements the endpoint).

Either way it needs:

- **Env var `DATABASE_URL`** — a Postgres connection string (Neon), set in
  Vercel → Project → Settings → Environment Variables. `server.ts` fails to store
  without it.
- **The `enquiries` table**, created by `bun scripts/ensure-enquiries.ts` with
  `DATABASE_URL` set: `id`, `created_at`, `form`, `name`, `email`, `phone`,
  `country`, `organisation`, `topic`, `message`, `source_path`, `handled_at`.
- **The request/response contract the pages expect:** body
  `{form, name, email, phone?, country?, organisation?, topic?, message, source_path?, website?}`
  where `form` is `contact` | `partner` | `sponsor` and `website` is a honeypot
  (any value → pretend success, store nothing). Reply
  `200 {"ok":true}` on success, or `4xx {"ok":false,"errors":{"<field>":"message"}}`
  to show per-field errors. Any other status falls back to a generic error
  message on the page.
