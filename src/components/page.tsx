import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

const tones = {
  sand: "bg-sand-50 text-ink-800",
  sand100: "bg-sand-100 text-ink-800",
  white: "bg-white text-ink-800",
  ink: "bg-ink-950 text-sand-100",
  brand: "bg-brand-700 text-brand-50",
} as const;

export function Section({
  children,
  tone = "sand",
  id,
  className = "",
  size = "normal",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  size?: "normal" | "tight";
}) {
  const pad = size === "tight" ? "py-12 sm:py-16" : "py-16 sm:py-24";
  return (
    <section id={id} className={`${tones[tone]} ${pad} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  const color = tone === "light" ? "text-brand-200" : "text-brand-700";
  return (
    <p
      className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${color}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={`mt-3 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-[2.4rem] ${
          tone === "light" ? "text-sand-50" : "text-ink-950"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            tone === "light" ? "text-sand-200" : "text-ink-600"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-sand-200 bg-sand-100">
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600 sm:text-xl">
            {lead}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/20 bg-white px-6 py-3 text-sm font-semibold text-ink-900 transition hover:border-ink-900/40 hover:bg-sand-100",
  onDark:
    "inline-flex items-center justify-center gap-2 rounded-full bg-sand-50 px-6 py-3 text-sm font-semibold text-ink-950 transition hover:bg-white",
  onDarkOutline:
    "inline-flex items-center justify-center gap-2 rounded-full border border-sand-50/35 px-6 py-3 text-sm font-semibold text-sand-50 transition hover:bg-white/10",
  quiet:
    "inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 transition hover:decoration-brand-700",
};

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_1px_2px_rgba(16,42,56,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Note({
  title,
  children,
  tone = "sand",
}: {
  title: string;
  children: ReactNode;
  tone?: "sand" | "clay" | "brand";
}) {
  const styles = {
    sand: "border-sand-300 bg-sand-100/70",
    clay: "border-clay-500/40 bg-clay-100/60",
    brand: "border-brand-200 bg-brand-50",
  } as const;
  return (
    <div className={`rounded-xl border px-5 py-4 ${styles[tone]}`}>
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      <div className="mt-1.5 text-sm leading-relaxed text-ink-700">
        {children}
      </div>
    </div>
  );
}
