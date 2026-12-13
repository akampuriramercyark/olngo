import { createServerFn } from "@tanstack/react-start";
import { createHash, timingSafeEqual } from "node:crypto";

import { sql } from "~/db";

/**
 * The enquiries inbox behind /admin.
 *
 * ADMIN_PASSWORD is a server environment variable and never reaches a browser.
 * A wrong or missing password gets the same generic refusal: no rows, no hint.
 * The comparison is constant-time (hashing first keeps the buffers equal length),
 * and a failed attempt is delayed so a guesser cannot hammer the endpoint.
 */
export const LIST_LIMIT = 500;

export type EnquiryRow = {
  id: number;
  form: string;
  name: string;
  email: string;
  phone: string | null;
  country: string | null;
  organisation: string | null;
  topic: string | null;
  message: string;
  source_path: string | null;
  created_at: string;
};

export type AdminResult<T> =
  | { ok: true; data: T }
  | { ok: false; reason: "unauthorised" | "failed" };

/** Constant-time comparison; hashing first keeps the buffers equal length. */
const passwordMatches = (given: unknown): boolean => {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof given !== "string" || given.length === 0) return false;
  const a = createHash("sha256").update(given, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
};

const refuse = async (): Promise<{ ok: false; reason: "unauthorised" }> => {
  // Slow a guesser down a little; say nothing about why it failed.
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ok: false, reason: "unauthorised" };
};

const list = async (password: unknown): Promise<AdminResult<EnquiryRow[]>> => {
  if (!passwordMatches(password)) return refuse();
  try {
    const db = sql();
    const rows = (await db`select id, form, name, email, phone, country,
        organisation, topic, message, source_path, created_at
      from enquiries
      order by created_at desc, id desc
      limit ${LIST_LIMIT}`) as EnquiryRow[];
    return {
      ok: true,
      data: rows.map((row) => ({ ...row, created_at: new Date(row.created_at).toISOString() })),
    };
  } catch (error) {
    console.error("admin inbox list failed:", error);
    return { ok: false, reason: "failed" };
  }
};

const remove = async (password: unknown, id: unknown): Promise<AdminResult<number | null>> => {
  if (!passwordMatches(password)) return refuse();
  const numeric = Number(id);
  if (!Number.isSafeInteger(numeric) || numeric <= 0) {
    return { ok: false, reason: "failed" };
  }
  try {
    const db = sql();
    const rows = (await db`delete from enquiries where id = ${numeric} returning id`) as {
      id: number;
    }[];
    return { ok: true, data: rows.length > 0 ? numeric : null };
  } catch (error) {
    console.error("admin inbox delete failed:", error);
    return { ok: false, reason: "failed" };
  }
};

/** Every enquiry, newest first, for the inbox behind /admin. */
export const adminListEnquiries = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as { password?: string })
  .handler(async ({ data }) => list(data?.password));

/** Deletes one enquiry. Returns the id deleted, or null if it was already gone. */
export const adminDeleteEnquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as { password?: string; id?: number })
  .handler(async ({ data }) => remove(data?.password, data?.id));
