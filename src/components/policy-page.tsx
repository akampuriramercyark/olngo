import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Note, PageHero, Section, SectionHeading, btn } from "./page";
import { Placeholder } from "./placeholder";

const policies = [
  { to: "/privacy", label: "Privacy Notice" },
  { to: "/safeguarding", label: "Safeguarding Policy" },
] as const;

/**
 * The shell every policy page shares.
 *
 * The organisation's own policy wording has not been supplied, so each page
 * states plainly that the policy is being finalised and marks every section the
 * finished policy must contain. No legal text is drafted here on OLNGO's behalf.
 */
export function PolicyPage({
  title,
  lead,
  status,
  sections,
  children,
}: {
  title: string;
  lead: string;
  status: string;
  sections: ReadonlyArray<{ title: string; required: string }>;
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Policies" title={title} lead={lead}>
        <p className="text-sm leading-relaxed text-ink-500">{status}</p>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="On this page"
              title="What this policy will cover"
              lead="Each section below is a labelled placeholder. The wording will be published once OLNGO has supplied and approved it."
            />
            <div className="mt-6">
              <Note title="Not yet in force" tone="clay">
                This page is a structure, not a policy. Until OLNGO supplies the
                approved wording, nothing here should be relied on as the
                organisation's position.
              </Note>
            </div>
          </div>

          <div className="space-y-4">
            {sections.map((s, i) => (
              <div key={s.title}>
                <h2 className="text-lg font-semibold tracking-tight text-ink-950">
                  {i + 1}. {s.title}
                </h2>
                <Placeholder className="mt-2.5">
                  [PLACEHOLDER — {s.required}]
                </Placeholder>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {children}

      <Section tone="sand100" size="tight">
        <SectionHeading
          eyebrow="Policies"
          title="The other policy pages"
          lead="All four policies are linked from the footer of every page."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {policies
            .filter((p) => p.label !== title)
            .map((p) => (
              <li key={p.to}>
                <Link
                  to={p.to}
                  className="flex items-center justify-between rounded-xl border border-sand-200 bg-white px-5 py-4 text-sm font-semibold text-ink-900 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  {p.label}
                  <span aria-hidden="true" className="text-brand-700">
                    →
                  </span>
                </Link>
              </li>
            ))}
        </ul>
        <div className="mt-8">
          <Link to="/contact" className={btn.quiet}>
            Contact OLNGO →
          </Link>
        </div>
      </Section>
    </>
  );
}
