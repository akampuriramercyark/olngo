/**
 * OLNGO static site server.
 *
 * Serves the plain HTML/CSS/JS in ./static on port 3000 (the team's one public
 * surface) and accepts the three enquiry forms at POST /api/enquiry, storing
 * them in the Postgres `enquiries` table when DATABASE_URL is set.
 *
 * No build step: this file and the static folder are all that run.
 *   bun run server.ts
 * Restart it with ./serve.sh (which frees port 3000 first).
 */
import { neon } from "@neondatabase/serverless";
import { createHash, timingSafeEqual } from "node:crypto";

const PORT = 3000;
const HOST = "0.0.0.0";
/** Long-lived handlers: Bun's 10s default would cut slow requests off. */
const IDLE_TIMEOUT = 255;
const STATIC_DIR = `${import.meta.dir}/static`;

/* --------------------------------------------------------------- database --- */

type EnquiryInput = {
  form: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  organisation?: string;
  topic?: string;
  message: string;
  source_path?: string;
  website?: string;
};

type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const ENQUIRY_FORMS = ["contact", "partner", "sponsor"];
const LIMIT = 2000;
const MESSAGE_LIMIT = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value: unknown, max = LIMIT): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const tooLong = (value: unknown, max = LIMIT): boolean =>
  typeof value === "string" && value.trim().length > max;

/** Validates one enquiry and, when it passes, stores it. */
async function submitEnquiry(
  input: EnquiryInput,
): Promise<{ ok: true } | { ok: false; errors: EnquiryErrors }> {
  // Honeypot: pretend it worked, store nothing.
  if (text(input?.website) !== "") return { ok: true };

  const form = text(input?.form);
  const name = text(input?.name);
  const email = text(input?.email);
  const phone = text(input?.phone);
  const country = text(input?.country);
  const organisation = text(input?.organisation);
  const topic = text(input?.topic);
  const message = text(input?.message, MESSAGE_LIMIT);
  const sourcePath = text(input?.source_path);

  const errors: EnquiryErrors = {};
  if (!ENQUIRY_FORMS.includes(form)) errors.form = "Unknown form.";
  if (!name) errors.name = "Please give your name.";
  else if (tooLong(input.name)) errors.name = `Please keep this under ${LIMIT} characters.`;
  if (!email) errors.email = "Please give an email address so OLNGO can reply.";
  else if (!EMAIL_RE.test(email)) errors.email = "That email address does not look right.";
  else if (tooLong(input.email)) errors.email = `Please keep this under ${LIMIT} characters.`;
  if (!message) errors.message = "Please write your message.";
  else if (tooLong(input.message, MESSAGE_LIMIT))
    errors.message = `Please keep your message under ${MESSAGE_LIMIT} characters.`;
  for (const [field, value] of [
    ["phone", input.phone],
    ["country", input.country],
    ["organisation", input.organisation],
    ["topic", input.topic],
    ["source_path", input.source_path],
  ] as const) {
    if (tooLong(value)) errors[field] = `Please keep this under ${LIMIT} characters.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const db = neon(url);
  await db`insert into enquiries (form, name, email, phone, country, organisation, topic, message, source_path)
    values (${form}, ${name}, ${email}, ${phone || null}, ${country || null},
      ${organisation || null}, ${topic || null}, ${message}, ${sourcePath || null})`;

  return { ok: true };
}

/* ---------------------------------------------------------- admin inbox --- */

/**
 * The enquiries inbox behind /admin. The password comes from ADMIN_PASSWORD
 * and is compared in constant time; a wrong or missing password gets a 401
 * with an empty body, so nothing about the rows (or the password) leaks.
 */
const ADMIN_LIST_LIMIT = 500;

function passwordMatches(given: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof given !== "string" || given.length === 0) return false;
  const a = createHash("sha256").update(given, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

const empty = (status: number, headers: Record<string, string> = {}) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store", ...headers } });

async function adminRequest(req: Request): Promise<Response> {
  if (req.method !== "POST") return empty(405);

  let input: { password?: unknown; action?: unknown; id?: unknown } | null;
  try {
    input = (await req.json()) as typeof input;
  } catch {
    return empty(400);
  }
  if (!input || typeof input !== "object") return empty(400);

  if (!passwordMatches(input.password)) {
    // Slow a guesser down a little; say nothing about why it failed.
    await new Promise((resolve) => setTimeout(resolve, 400));
    return empty(401);
  }

  try {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    const db = neon(url);

    if (input.action === "delete") {
      const id = Number(input.id);
      if (!Number.isSafeInteger(id) || id <= 0) return empty(400);
      const rows = await db`delete from enquiries where id = ${id} returning id`;
      return Response.json(
        { ok: true, deleted: rows.length > 0 ? id : null },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    if (input.action === "list") {
      const rows = await db`select id, form, name, email, phone, country,
          organisation, topic, message, source_path, created_at
        from enquiries
        order by created_at desc, id desc
        limit ${ADMIN_LIST_LIMIT}`;
      return Response.json(
        { ok: true, enquiries: rows },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    return empty(400);
  } catch (error) {
    console.error("admin inbox failed:", error);
    return empty(500);
  }
}

/* ---------------------------------------------------------------- server --- */

const TYPES: Record<string, string> = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  xml: "application/xml; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
  ico: "image/x-icon",
};

const NOT_FOUND = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found — OLNGO</title>
<link rel="stylesheet" href="/assets/app.css"></head>
<body class="bg-sand-50 text-ink-800"><main id="main" class="mx-auto w-full max-w-6xl px-5 sm:px-8 py-24">
<p class="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">Page not found</p>
<h1 class="mt-4 text-4xl font-semibold tracking-tight text-ink-950">That page is not here</h1>
<p class="mt-4 text-lg leading-relaxed text-ink-600">The address may have changed. The rest of the site is a click away.</p>
<p class="mt-8"><a href="/" class="inline-flex rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Back to the home page</a></p>
</main></body></html>`;

async function fileAt(path: string) {
  const file = Bun.file(STATIC_DIR + path);
  return (await file.exists()) ? file : null;
}

function respond(file: Blob, path: string, method: string) {
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  const headers: Record<string, string> = {
    "Content-Type": TYPES[ext] ?? "application/octet-stream",
    // Pages are edited by hand and republished; never serve a stale copy.
    "Cache-Control": ext === "html" ? "no-cache" : "public, max-age=3600",
  };
  return new Response(method === "HEAD" ? null : file, { headers });
}

Bun.serve({
  port: PORT,
  hostname: HOST,
  idleTimeout: IDLE_TIMEOUT,
  async fetch(req) {
    const { pathname } = new URL(req.url);
    const method = req.method;

    if (pathname === "/api/admin") return adminRequest(req);

    if (pathname === "/api/enquiry") {
      if (method !== "POST") return new Response("Method not allowed", { status: 405 });
      let input: EnquiryInput;
      try {
        input = (await req.json()) as EnquiryInput;
      } catch {
        return Response.json({ ok: false, errors: {} }, { status: 400 });
      }
      try {
        const result = await submitEnquiry(input);
        return Response.json(result, { status: result.ok ? 200 : 422 });
      } catch (error) {
        console.error("enquiry failed:", error);
        return Response.json({ ok: false, errors: {} }, { status: 500 });
      }
    }

    if (method !== "GET" && method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }

    // Normalise, then refuse anything that escapes the static directory.
    const clean = decodeURIComponent(pathname).replace(/\/{2,}/g, "/");
    const safe = clean.includes("..") ? "/" : clean;

    const direct = await fileAt(safe.endsWith("/") ? `${safe}index.html` : safe);
    if (direct) return respond(direct, safe.endsWith("/") ? `${safe}index.html` : safe, method);

    // Clean URLs still work: /about -> about.html, /campaigns/x -> campaigns/x.html
    if (!safe.endsWith("/") && !safe.includes(".")) {
      const html = await fileAt(`${safe}.html`);
      if (html) return respond(html, `${safe}.html`, method);
      const index = await fileAt(`${safe}/index.html`);
      if (index) return respond(index, `${safe}/index.html`, method);
    }

    return new Response(method === "HEAD" ? null : NOT_FOUND, {
      status: 404,
      headers: { "Content-Type": TYPES.html },
    });
  },
});

console.log(`OLNGO static site serving on http://${HOST}:${String(PORT)}`);
