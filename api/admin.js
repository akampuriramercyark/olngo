/**
 * POST /api/admin on Vercel — the enquiries inbox behind /admin.
 *
 * Body: { password, action: "list" } or { password, action: "delete", id }
 *
 * ADMIN_PASSWORD is a Vercel environment variable and never reaches a browser.
 * A wrong or missing password gets a 401 with an empty body: no rows, no hint.
 */
import { neon } from "@neondatabase/serverless";
import { createHash, timingSafeEqual } from "node:crypto";

const LIST_LIMIT = 500;

/** Constant-time comparison; hashing first keeps the buffers equal length. */
function passwordMatches(given) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof given !== "string" || given.length === 0) return false;
  const a = createHash("sha256").update(given, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }

  let input = req.body;
  if (typeof input === "string") {
    try {
      input = JSON.parse(input);
    } catch {
      input = null;
    }
  }
  if (!input || typeof input !== "object") {
    res.status(400).end();
    return;
  }

  if (!passwordMatches(input.password)) {
    // Slow a guesser down a little; say nothing about why it failed.
    await new Promise((resolve) => setTimeout(resolve, 400));
    res.status(401).end();
    return;
  }

  try {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    const sql = neon(url);

    if (input.action === "delete") {
      const id = Number(input.id);
      if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).end();
        return;
      }
      const rows = await sql`delete from enquiries where id = ${id} returning id`;
      res.status(200).json({ ok: true, deleted: rows.length > 0 ? id : null });
      return;
    }

    if (input.action === "list") {
      const rows = await sql`select id, form, name, email, phone, country,
          organisation, topic, message, source_path, created_at
        from enquiries
        order by created_at desc, id desc
        limit ${LIST_LIMIT}`;
      res.status(200).json({ ok: true, enquiries: rows });
      return;
    }

    res.status(400).end();
  } catch (error) {
    console.error("admin inbox failed:", error);
    res.status(500).end();
  }
}
