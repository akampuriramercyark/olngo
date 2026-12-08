import { useState } from "react";

import { submitEnquiry, type EnquiryErrors } from "~/lib/enquiries";
import { Card } from "./page";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: readonly string[];
  required?: boolean;
  full?: boolean;
  hint?: string;
  placeholder?: string;
  /**
   * Value the field starts with. The form is uncontrolled, so this only takes
   * effect when the form mounts — pass a `key` to InquiryForm to change it.
   */
  defaultValue?: string;
  /** The stored column this field fills, when it is not obvious from its name. */
  mapsTo?: "name" | "email" | "phone" | "country" | "organisation" | "message";
};

type StoredColumn = "name" | "email" | "phone" | "country" | "organisation" | "message";

/** Said under every enquiry form: what is collected, who reads it, deletion. */
export const ENQUIRY_DATA_NOTE =
  "What you type here — your name, email, phone, country, organisation, topic and message — is stored in OLNGO's database and read only by OLNGO's office team. It is kept for as long as the enquiry needs, then deleted. You can ask for it to be deleted at any time by emailing olngogm@gmail.com.";

const STORED: readonly string[] = [
  "name",
  "email",
  "phone",
  "country",
  "organisation",
  "message",
];

/**
 * The enquiry form used by /contact, /partner and /sponsor.
 *
 * Submissions go to `submitEnquiry`, which validates them and stores them in the
 * enquiries table. The form is uncontrolled, so a rejected submission keeps what
 * the visitor typed while the field errors are shown.
 */
export function InquiryForm({
  form,
  title,
  intro,
  fields,
  submitLabel,
  dataNote = ENQUIRY_DATA_NOTE,
}: {
  form: "contact" | "partner" | "sponsor";
  title: string;
  intro: string;
  fields: readonly FormField[];
  submitLabel: string;
  dataNote?: string;
}) {
  const [state, setState] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const el = event.currentTarget;
    const values = new FormData(el);

    const payload = {
      form,
      name: "",
      email: "",
      phone: "",
      country: "",
      organisation: "",
      topic: "",
      message: "",
      source_path: `/${form}`,
      website: String(values.get("website") ?? ""),
    };
    const extraTopics: string[] = [];

    for (const field of fields) {
      const value = String(values.get(field.name) ?? "").trim();
      if (!value) continue;
      const target =
        field.mapsTo ?? (STORED.includes(field.name) ? field.name : field.name === "topic" ? "topic" : null);
      if (target) {
        payload[target as StoredColumn] = value;
      } else {
        extraTopics.push(`${field.label.replace(/\s*\?$/, "")}: ${value}`);
      }
    }
    if (extraTopics.length > 0) {
      payload.topic = [payload.topic, ...extraTopics].filter(Boolean).join(" · ");
    }

    setState("submitting");
    setErrors({});

    try {
      const result = await submitEnquiry({ data: payload });
      if (result.ok) {
        setState("sent");
        el.reset();
      } else {
        setErrors(result.errors);
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <Card className="bg-white">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p
          role="status"
          className="mt-4 rounded-lg border border-brand-700/25 bg-brand-50 px-4 py-3.5 text-sm leading-relaxed text-ink-800"
        >
          Thank you — your message has reached OLNGO's office team. They answer by
          email at{" "}
          <a
            href="mailto:olngogm@gmail.com"
            className="font-semibold underline decoration-2 underline-offset-2"
          >
            olngogm@gmail.com
          </a>
          .
        </p>
      </Card>
    );
  }

  const base =
    "mt-1.5 w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 disabled:cursor-not-allowed disabled:bg-sand-100/60";
  const busy = state === "submitting";

  return (
    <Card className="bg-white">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-600">{intro}</p>

      <form className="mt-6" onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => {
            const id = `f-${f.name}`;
            const errorId = `${id}-error`;
            const hintId = `${id}-hint`;
            const fieldError = errors[f.name as keyof EnquiryErrors];
            const describedBy =
              [f.hint ? hintId : null, fieldError ? errorId : null].filter(Boolean).join(" ") ||
              undefined;
            const ring = fieldError ? " border-clay-600" : "";
            return (
              <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
                <label htmlFor={id} className="text-sm font-medium text-ink-800">
                  {f.label}
                  {f.required ? (
                    <span className="ml-1 text-clay-600" aria-hidden="true">
                      *
                    </span>
                  ) : null}
                </label>
                {f.type === "textarea" ? (
                  <textarea
                    id={id}
                    name={f.name}
                    rows={5}
                    placeholder={f.placeholder}
                    defaultValue={f.defaultValue}
                    required={f.required}
                    disabled={busy}
                    aria-invalid={fieldError ? true : undefined}
                    aria-describedby={describedBy}
                    className={base + ring}
                  />
                ) : f.type === "select" ? (
                  <select
                    id={id}
                    name={f.name}
                    defaultValue={f.defaultValue ?? ""}
                    required={f.required}
                    disabled={busy}
                    aria-invalid={fieldError ? true : undefined}
                    aria-describedby={describedBy}
                    className={base + ring}
                  >
                    <option value="">Please choose…</option>
                    {(f.options ?? []).map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={id}
                    name={f.name}
                    type={f.type ?? "text"}
                    placeholder={f.placeholder}
                    defaultValue={f.defaultValue}
                    required={f.required}
                    disabled={busy}
                    aria-invalid={fieldError ? true : undefined}
                    aria-describedby={describedBy}
                    className={base + ring}
                  />
                )}
                {f.hint ? (
                  <p id={hintId} className="mt-1.5 text-xs text-ink-500">
                    {f.hint}
                  </p>
                ) : null}
                {fieldError ? (
                  <p id={errorId} className="mt-1.5 text-xs font-semibold text-clay-600">
                    {fieldError}
                  </p>
                ) : null}
              </div>
            );
          })}

          {/* Honeypot: hidden from people, filled in by bots. */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="f-website">Website</label>
            <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="sm:col-span-2">
            {state === "error" && Object.keys(errors).length === 0 ? (
              <p
                role="alert"
                className="mb-3 rounded-lg border border-clay-600/40 bg-clay-100/70 px-4 py-3 text-sm leading-relaxed text-ink-800"
              >
                Your message could not be sent just now. Please try again, or email{" "}
                <a
                  href="mailto:olngogm@gmail.com"
                  className="font-semibold underline decoration-2 underline-offset-2"
                >
                  olngogm@gmail.com
                </a>
                .
              </p>
            ) : null}
            {state === "error" && Object.keys(errors).length > 0 ? (
              <p
                role="alert"
                className="mb-3 rounded-lg border border-clay-600/40 bg-clay-100/70 px-4 py-3 text-sm leading-relaxed text-ink-800"
              >
                Please check the highlighted fields and send again.
              </p>
            ) : null}
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center justify-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-ink-900/20 disabled:text-ink-700"
            >
              {busy ? "Sending…" : submitLabel}
            </button>
            <p aria-live="polite" className="sr-only">
              {busy ? "Sending your message" : ""}
            </p>
          </div>
        </div>
      </form>

      <p className="mt-5 border-t border-sand-200 pt-4 text-xs leading-relaxed text-ink-500">
        {dataNote}
      </p>
    </Card>
  );
}
