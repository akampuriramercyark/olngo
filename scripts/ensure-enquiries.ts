/**
 * One-off, idempotent: creates the enquiries table the public forms write to.
 * Run from the site directory: `bun scripts/ensure-enquiries.ts`.
 */
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set.");
const sql = neon(url);

await sql`create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form text not null,
  name text not null,
  email text not null,
  phone text,
  country text,
  organisation text,
  topic text,
  message text not null,
  source_path text,
  handled_at timestamptz
)`;
await sql`create index if not exists enquiries_created_at_idx on enquiries (created_at desc)`;

console.log("enquiries table ready");
