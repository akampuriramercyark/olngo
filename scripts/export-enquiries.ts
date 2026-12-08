/**
 * Exports every stored enquiry to a CSV file, for the office team to read while
 * there is no signed-in inbox on the site.
 *
 *   bun run scripts/export-enquiries.ts
 *
 * Writes to /home/team/shared/exports/enquiries-YYYY-MM-DD.csv and prints the
 * path and row count. Reads DATABASE_URL from the environment; never prints it.
 *
 * This is a stopgap. It is not a substitute for the private inbox: the file
 * contains personal data (names, email addresses, phone numbers), so keep it off
 * shared drives and delete it when the enquiries have been answered.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { neon } from "@neondatabase/serverless";

type Row = {
  id: number;
  created_at: Date | string;
  form: string;
  source_path: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  country: string | null;
  organisation: string | null;
  topic: string | null;
  message: string | null;
};

const OUT_DIR = "/home/team/shared/exports";

/** One CSV field: quote it, and double any quote inside it. */
const cell = (value: unknown): string => {
  if (value === null || value === undefined) return "";
  const text = String(value).replace(/\r?\n/g, " ").trim();
  return `"${text.replace(/"/g, '""')}"`;
};

const main = async () => {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set. Nothing exported.");
    process.exit(1);
  }

  const sql = neon(url);
  const rows = (await sql`
    select id, created_at, form, source_path, name, email, phone, country,
           organisation, topic, message
    from enquiries
    order by created_at desc
  `) as Row[];

  const header = [
    "received",
    "form",
    "page",
    "name",
    "email",
    "phone",
    "country",
    "organisation",
    "topic",
    "message",
  ];

  const lines = [
    header.map(cell).join(","),
    ...rows.map((r) =>
      [
        new Date(r.created_at).toISOString(),
        r.form,
        r.source_path,
        r.name,
        r.email,
        r.phone,
        r.country,
        r.organisation,
        r.topic,
        r.message,
      ]
        .map(cell)
        .join(","),
    ),
  ];

  mkdirSync(OUT_DIR, { recursive: true });
  const stamp = new Date().toISOString().slice(0, 10);
  const path = join(OUT_DIR, `enquiries-${stamp}.csv`);
  writeFileSync(path, `${lines.join("\n")}\n`, "utf8");

  console.log(`Exported ${rows.length} enquir${rows.length === 1 ? "y" : "ies"} to ${path}`);
};

await main();
