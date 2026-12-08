import type { ReactNode } from "react";

/**
 * Placeholder primitives.
 *
 * Nothing about OLNGO is invented on this site: every figure, name, quote,
 * date and photograph is a visibly labelled placeholder until the
 * organisation supplies the real material.
 */

/** A block-level placeholder for a whole section, paragraph or item. */
export function Placeholder({
  children,
  note,
  className = "",
}: {
  children: ReactNode;
  note?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-dashed border-sand-300 bg-sand-100/70 px-4 py-3.5 ${className}`}
    >
      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
        Placeholder
      </p>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-700">
        {children}
      </p>
      {note ? (
        <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{note}</p>
      ) : null}
    </div>
  );
}

/** An inline placeholder that can sit inside a sentence. */
export function Inline({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`rounded border border-dashed border-sand-300 bg-sand-100 px-1.5 py-0.5 text-[0.95em] text-ink-600 ${className}`}
    >
      {children}
    </span>
  );
}

/** A placeholder for a single headline figure. */
export function Stat({
  label,
  note,
}: {
  label: string;
  note?: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-sand-300 bg-sand-100/70 p-5">
      <p className="font-display text-2xl leading-none text-ink-400">—</p>
      <p className="mt-3 text-sm font-semibold text-ink-800">{label}</p>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
        {note ?? "[PLACEHOLDER — figure to be supplied by OLNGO]"}
      </p>
    </div>
  );
}

/**
 * A designed stand-in for photography.
 *
 * Safeguarding rule: no stock or AI-generated photographs of children or
 * beneficiaries appear anywhere on this site. Photographs may only be
 * published once documented informed consent is held.
 */
export function PhotoPlaceholder({
  caption,
  ratio = "4 / 3",
  className = "",
  index = 0,
}: {
  caption: string;
  ratio?: string;
  className?: string;
  index?: number;
}) {
  const palettes = [
    { a: "#16702f", b: "#141414", c: "#c99a06" },
    { a: "#2e2e2e", b: "#0f5b28", c: "#d8cbb0" },
    { a: "#c99a06", b: "#141414", c: "#1c8a3c" },
  ];
  const p = palettes[index % palettes.length];

  return (
    <figure className={className}>
      <div
        className="relative overflow-hidden rounded-xl bg-ink-900"
        style={{ aspectRatio: ratio }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect width="400" height="300" fill={p.b} />
          <circle cx="300" cy="70" r="96" fill={p.a} opacity="0.75" />
          <circle cx="118" cy="232" r="132" fill={p.a} opacity="0.35" />
          <path
            d="M0 300 L150 110 L262 300 Z"
            fill={p.c}
            opacity="0.45"
          />
          <path
            d="M196 300 L320 150 L400 262 L400 300 Z"
            fill="#f7f2e8"
            opacity="0.12"
          />
        </svg>
        <div className="absolute inset-0 flex items-end p-4">
          <p className="rounded-md bg-ink-950/55 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-sand-50 backdrop-blur-sm">
            Photo placeholder
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-600">
        <span className="font-semibold text-ink-800">Image to be supplied — </span>
        {caption}{" "}
        <span className="text-ink-500">
          Any photograph of a child or beneficiary is published only with
          documented informed consent; none is shown here.
        </span>
      </figcaption>
    </figure>
  );
}
