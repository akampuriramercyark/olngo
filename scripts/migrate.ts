import { SQL } from "bun";
import { existsSync, readdirSync, readFileSync } from "node:fs";

/** Applies each new db/migrations/*.sql once, in name order, each in its own transaction. */
const DIR = "db/migrations";
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set: call create_database first.");
const sql = new SQL(url);
await sql`create table if not exists _migrations (
  name text primary key, applied_at timestamptz not null default now())`;
const files = existsSync(DIR)
  ? readdirSync(DIR)
      .filter((f) => f.endsWith(".sql"))
      .sort()
  : [];
for (const name of files) {
  await sql.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(7311)`;
    const [done] = await tx`select 1 from _migrations where name = ${name}`;
    if (done) return;
    await tx.unsafe(readFileSync(`${DIR}/${name}`, "utf8"));
    await tx`insert into _migrations (name) values (${name})`;
    console.log(`applied ${name}`);
  });
}
await sql.close();
