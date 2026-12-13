import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Card, Container, Eyebrow, btn } from "~/components/page";
import { adminDeleteEnquiry, adminListEnquiries, type EnquiryRow } from "~/lib/admin";

/**
 * The enquiries inbox.
 *
 * Deliberately not linked from anywhere on the site, and marked noindex: the
 * page is for OLNGO's office team, who reach it by typing /admin. The password
 * is checked on the server by `~/lib/admin`; this page never sees it.
 */
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Enquiries — OLNGO" },
      { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
      { name: "googlebot", content: "noindex, nofollow" },
    ],
  }),
  component: AdminInbox,
});

/** One CSV field: quote it, and double any quote inside it. */
const cell = (value: unknown): string => {
  if (value === null || value === undefined) return "";
  const text = String(value).replace(/\r?\n/g, " ").trim();
  return `"${text.replace(/"/g, '""')}"`;
};

const csvFor = (rows: EnquiryRow[]): string => {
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
    ...rows.map((row) =>
      [
        row.created_at,
        row.form,
        row.source_path,
        row.name,
        row.email,
        row.phone,
        row.country,
        row.organisation,
        row.topic,
        row.message,
      ]
        .map(cell)
        .join(","),
    ),
  ];
  return `${lines.join("\n")}\n`;
};

const formatDate = (value: string): string => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
};

const metaLine = (row: EnquiryRow): string =>
  [row.topic, row.organisation, row.country, row.phone, row.source_path]
    .filter((bit): bit is string => Boolean(bit))
    .join(" · ");

const inputClass =
  "mt-1.5 w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700";

function AdminInbox() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [rows, setRows] = useState<EnquiryRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const load = async (secret: string) => {
    setBusy(true);
    setError("");
    setStatus("Opening the inbox…");
    const result = await adminListEnquiries({ data: { password: secret } });
    setBusy(false);
    if (!result.ok) {
      setUnlocked(false);
      setRows([]);
      setStatus("");
      setError(
        result.reason === "unauthorised"
          ? "That password did not work."
          : "The inbox could not be opened. Please try again.",
      );
      return;
    }
    setRows(result.data);
    setUnlocked(true);
    setStatus("");
  };

  const signIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      setError("Please enter the password.");
      return;
    }
    await load(password);
  };

  const signOut = () => {
    setPassword("");
    setRows([]);
    setUnlocked(false);
    setStatus("");
    setError("");
  };

  const refresh = () => {
    if (password) void load(password);
  };

  const remove = async (row: EnquiryRow) => {
    const label = row.name || row.email || `enquiry ${row.id}`;
    if (!window.confirm(`Delete the enquiry from ${label}? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    const result = await adminDeleteEnquiry({ data: { password, id: row.id } });
    setBusy(false);
    if (!result.ok) {
      setError(
        result.reason === "unauthorised"
          ? "That password did not work."
          : "That enquiry could not be deleted. Please try again.",
      );
      return;
    }
    setRows((current) => current.filter((item) => item.id !== row.id));
    setStatus("Enquiry deleted.");
  };

  const download = () => {
    const blob = new Blob([csvFor(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    anchor.href = url;
    anchor.download = `enquiries-${stamp}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setStatus(`Downloaded ${rows.length} enquir${rows.length === 1 ? "y" : "ies"}.`);
  };

  return (
    <section className="border-b border-sand-200 bg-sand-50">
      <Container className="max-w-4xl py-12 sm:py-16">
        <Eyebrow>Enquiries</Eyebrow>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl">
          Enquiries inbox
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">
          Every message sent through the contact, partner and sponsor forms, newest first.
        </p>

        {!unlocked ? (
          <Card className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950">Password</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              This page is for OLNGO's office team. Enter the enquiries password to read the
              inbox.
            </p>
            <form className="mt-6" onSubmit={signIn}>
              <label htmlFor="password" className="text-sm font-medium text-ink-800">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={inputClass}
              />
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button type="submit" className={btn.primary} disabled={busy}>
                  {busy ? "Opening…" : "Open inbox"}
                </button>
                {error ? (
                  <p role="alert" className="text-sm font-medium text-clay-600">
                    {error}
                  </p>
                ) : null}
              </div>
            </form>
          </Card>
        ) : (
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-800">
                {rows.length} enquir{rows.length === 1 ? "y" : "ies"}
                {rows.length === 500 ? " (showing the newest 500)" : ""}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={download} className={btn.secondary} disabled={busy}>
                  Download CSV
                </button>
                <button type="button" onClick={refresh} className={btn.secondary} disabled={busy}>
                  Refresh
                </button>
                <button type="button" onClick={signOut} className={btn.secondary}>
                  Sign out
                </button>
              </div>
            </div>

            {error ? (
              <p role="alert" className="mt-4 text-sm font-medium text-clay-600">
                {error}
              </p>
            ) : null}
            {status ? (
              <p role="status" aria-live="polite" className="mt-4 text-sm font-medium text-ink-600">
                {status}
              </p>
            ) : null}

            {rows.length === 0 ? (
              <Card className="mt-6">
                <p className="text-sm leading-relaxed text-ink-600">No enquiries yet.</p>
              </Card>
            ) : (
              <ul className="mt-6 grid gap-4">
                {rows.map((row) => (
                  <li
                    key={row.id}
                    className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_1px_2px_rgba(16,42,56,0.04)]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                          {row.form}
                        </span>
                        <p className="mt-2 text-lg font-semibold tracking-tight text-ink-950">
                          {row.name || "(no name)"}
                        </p>
                        <p className="mt-1 text-sm text-ink-600">
                          <a href={`mailto:${row.email}`} className={btn.quiet}>
                            {row.email}
                          </a>
                          {metaLine(row) ? ` · ${metaLine(row)}` : ""}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-500">
                          {formatDate(row.created_at)}
                        </p>
                        <button
                          type="button"
                          onClick={() => void remove(row)}
                          disabled={busy}
                          className="mt-3 rounded-full border border-clay-500/40 px-4 py-2 text-sm font-semibold text-clay-600 transition hover:bg-clay-100/60 disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink-700">
                      {row.message}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
