/**
 * POST /api/enquiry on Vercel.
 *
 * The static site on Vercel has no server, so this function is the endpoint the
 * three forms (contact, partner, sponsor) post to. It validates the same way
 * server.ts does and stores the row in the Postgres `enquiries` table.
 *
 * DATABASE_URL is a Vercel environment variable; it is never sent to a browser.
 */
import { neon } from "@neondatabase/serverless";

const ENQUIRY_FORMS = ["contact", "partner", "sponsor"];
const LIMIT = 2000;
const MESSAGE_LIMIT = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value, max = LIMIT) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const tooLong = (value, max = LIMIT) =>
  typeof value === "string" && value.trim().length > max;

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, errors: {} });
    return;
  }

  let input = req.body;
  if (typeof input === "string") {
    try {
      input = JSON.parse(input);
    } catch {
      res.status(400).json({ ok: false, errors: {} });
      return;
    }
  }
  if (!input || typeof input !== "object") {
    res.status(400).json({ ok: false, errors: {} });
    return;
  }

  // Honeypot: pretend it worked, store nothing.
  if (text(input.website) !== "") {
    res.status(200).json({ ok: true });
    return;
  }

  const form = text(input.form);
  const name = text(input.name);
  const email = text(input.email);
  const phone = text(input.phone);
  const country = text(input.country);
  const organisation = text(input.organisation);
  const topic = text(input.topic);
  const message = text(input.message, MESSAGE_LIMIT);
  const sourcePath = text(input.source_path);

  const errors = {};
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
  ]) {
    if (tooLong(value)) errors[field] = `Please keep this under ${LIMIT} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    res.status(422).json({ ok: false, errors });
    return;
  }

  try {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    const sql = neon(url);
    await sql`insert into enquiries (form, name, email, phone, country, organisation, topic, message, source_path)
      values (${form}, ${name}, ${email}, ${phone || null}, ${country || null},
        ${organisation || null}, ${topic || null}, ${message}, ${sourcePath || null})`;
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error("enquiry failed:", error);
    res.status(500).json({ ok: false, errors: {} });
  }
}
