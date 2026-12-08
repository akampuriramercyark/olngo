# OLNGO — public website

The public website for **OLNGO** (child protection for street-connected children,
empowerment of young girls, poverty alleviation — Uganda and Malawi).

This repository holds the site only. The private admin application described in the
business plan is not built yet.

## Running it

```bash
bun install
bun run publish     # builds the site and serves it on http://localhost:3000
```

`bun run publish` is safe to re-run: it rebuilds and restarts the server.

## Configuration

| Variable | What it is |
| --- | --- |
| `DATABASE_URL` | Postgres connection string for the enquiry form. |

Secrets are **not** in this repository. `.env` and `.env.local` are ignored, and
`DATABASE_URL` is set in the platform's environment. Never commit a credential,
an API key or a wallet private key here.

Sign-in and email sending are platform features that require a paid plan. Until
that is turned on there is no way to sign in to the site and no email is sent by
it.

## Layout

```
src/routes/       one file per page (/about, /programs, /donate, /sponsor, …)
src/components/   shared UI — header, footer, forms, page primitives
src/lib/          server functions, including submitEnquiry and the database client
public/           images, brand assets, robots.txt
serve.ts          the Bun server that serves the built site on port 3000
```

## Content rules this site follows

These are not style preferences; they are commitments the site has to keep.

- **No child's name or case history is published.** Photographs of children appear
  only where documented parental consent exists, and names are withheld even
  where the source document contains them.
- **Every published figure comes from an OLNGO-supplied document.** Figures are
  labelled for what they actually count — participations, donor records, annual
  counts — and are never presented as unique people.
- **UGX and MWK are never summed** into a single total.
- **Safeguarding concerns never enter the database.** The Contact form has no
  safeguarding option; those reports go to the Safeguarding Officer by email.
- **No form on this site takes money.** Donations are arranged by email with the
  office team, or given in cryptocurrency to the addresses published on `/donate`.

## Forms

`/contact`, `/partner` and `/sponsor` validate input, store it in the `enquiries`
table and show a real confirmation. Stored per enquiry: name, email, phone,
country, organisation, topic, message, which form and page it came from, and when.
IP addresses and browser identifiers are deliberately **not** stored. A hidden
anti-spam field rejects automated submissions and message length is capped.

Nothing notifies anyone when an enquiry arrives, and there is no screen to read
submissions yet — that is the next piece of work.
