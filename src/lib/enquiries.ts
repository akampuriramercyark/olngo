import { createServerFn } from "@tanstack/react-start";

import { sql } from "~/db";

/** The three enquiry forms this site receives. */
export const ENQUIRY_FORMS = ["contact", "partner", "sponsor"] as const;
export type EnquiryFormName = (typeof ENQUIRY_FORMS)[number];

export type EnquiryInput = {
  form: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  organisation?: string;
  topic?: string;
  message: string;
  source_path?: string;
  /** Honeypot: real visitors never fill it in. */
  website?: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export type EnquiryResult = { ok: true } | { ok: false; errors: EnquiryErrors };

const LIMIT = 2000;
const MESSAGE_LIMIT = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value: unknown, max = LIMIT): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const tooLong = (value: unknown, max = LIMIT): boolean =>
  typeof value === "string" && value.trim().length > max;

/** Validates one enquiry and, when it passes, stores it. */
const submit = async (input: EnquiryInput): Promise<EnquiryResult> => {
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
  if (!ENQUIRY_FORMS.includes(form as EnquiryFormName)) errors.form = "Unknown form.";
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

  const db = sql();
  await db`insert into enquiries (form, name, email, phone, country, organisation, topic, message, source_path)
    values (${form}, ${name}, ${email}, ${phone || null}, ${country || null},
      ${organisation || null}, ${topic || null}, ${message}, ${sourcePath || null})`;

  return { ok: true };
};

/** Receives one enquiry from a public form. */
export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as EnquiryInput)
  .handler(async ({ data }) => submit(data));
