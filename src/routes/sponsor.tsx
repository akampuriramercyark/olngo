import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { InquiryForm } from "~/components/forms";
import {
  Card,
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

/**
 * Sponsorship levels: monthly amounts from $10 to $1,000, set by the owner on
 * 2026-12-05. The coverage lines deliberately describe the commitment and the
 * choice a sponsor makes, not a number of children, places or meals — OLNGO has
 * not published a price per outcome, and the site must not imply one.
 */
const sponsorshipLevels = [
  {
    name: "Friend",
    amount: 10,
    covers:
      "A regular gift towards OLNGO's work in Uganda and Malawi. Direct it to a programme area, or leave it unrestricted.",
  },
  {
    name: "Supporter",
    amount: 25,
    covers:
      "The same choice at a larger commitment: one programme area, one country programme, or unrestricted.",
  },
  {
    name: "Advocate",
    amount: 50,
    covers:
      "A monthly commitment to a named programme area or country programme, agreed with the office team.",
  },
  {
    name: "Partner",
    amount: 100,
    covers:
      "A monthly commitment to a named programme area or country programme, written down and reported on.",
  },
  {
    name: "Steward",
    amount: 250,
    covers:
      "A larger monthly commitment, directed to the programme area or country programme you choose.",
  },
  {
    name: "Champion",
    amount: 500,
    covers:
      "A major monthly commitment, directed as you choose, with sponsor reporting agreed at the start.",
  },
  {
    name: "Principal sponsor",
    amount: 1000,
    covers:
      "The highest regular level on this page: a principal commitment to the country programme or programme area you name.",
  },
] as const;

/** "Friend — $10 a month": the level option shown in the enquiry form. */
const levelLabel = (l: { name: string; amount: number }) =>
  `${l.name} — $${l.amount.toLocaleString("en-US")} a month`;

export const Route = createFileRoute("/sponsor")({
  head: () =>
    pageHead({
      path: "/sponsor",
      title: "Become a sponsor — OLNGO",
      description: "Sponsor OLNGO's work in Uganda and Malawi. Sponsorship starts with an enquiry — nothing is charged on this site.",
    }),
  component: Sponsor,
});

function Sponsor() {
  // Which level the visitor tapped. It carries down to the enquiry form, which
  // is remounted (via key) so the pre-filled value actually takes effect.
  const [levelName, setLevelName] = useState<string | null>(null);
  const chosen = sponsorshipLevels.find((l) => l.name === levelName) ?? null;

  return (
    <>
      <PageHero
        eyebrow="Become a sponsor"
        title="Become a sponsor"
        lead="Sponsorship funds a programme area over time and comes with a real relationship with the work. It starts with an enquiry, not a payment."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#sponsorship-enquiry" className={btn.primary}>
            Start an enquiry
          </a>
          <Link to="/programs" className={btn.secondary}>
            See the programme areas
          </Link>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <SectionHeading
            eyebrow="What sponsorship is"
            title="A commitment to a programme, not a checkout"
            lead="Sponsorship is arranged with OLNGO directly. This page collects interest; it does not take money."
          />
          <div className="space-y-4">
            <Note title="No payment is taken here" tone="clay">
              Nothing on this page charges a card or starts a subscription.
              Sponsorship amounts, payment methods and agreements are confirmed
              in a conversation with OLNGO.
            </Note>
          </div>
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Sponsorship options"
          title="What you can sponsor"
          lead="Seven levels of regular sponsorship, from $10 to $1,000 a month. You choose the programme or country programme your sponsorship supports, and OLNGO confirms in writing what it will fund before the first payment."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sponsorshipLevels.map((s) => (
            <Card key={s.name} className="flex flex-col">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                {s.name}
              </p>
              <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900">
                ${s.amount.toLocaleString("en-US")}
                <span className="ml-1 text-sm font-medium text-ink-500">
                  a month
                </span>
              </p>
              <p className="mt-1 text-xs text-ink-500">
                ${(s.amount * 12).toLocaleString("en-US")} over twelve months
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
                {s.covers}
              </p>
              <a
                href="#sponsorship-enquiry"
                onClick={() => setLevelName(s.name)}
                className="mt-4 inline-flex text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
              >
                Enquire about this level →
              </a>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Note title="What an amount does and does not mean">
            OLNGO has not published a fixed price per child, place or meal, so no
            level above claims to buy a set number of anything. Each level states
            the commitment you would be making; what it funds is agreed with the
            office team, recorded, and reported back to you as a sponsor.
          </Note>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="How it works"
            title="From enquiry to sponsorship"
            lead="Sponsorship starts with an enquiry and is agreed in writing. Nothing is charged on this website."
          />
          <ol className="space-y-4">
            {[
              [
                "You send an enquiry",
                "Fill in the form at the bottom of this page. It reaches OLNGO's office team, who reply by email. No money is taken here.",
              ],
              [
                "The office team replies",
                "They answer by email from olngogm@gmail.com and agree the programme, the amount and how often it is paid.",
              ],
              [
                "You choose what to sponsor",
                "You name a programme area, or a country programme in Uganda or Malawi, or leave the sponsorship unrestricted.",
              ],
              [
                "OLNGO confirms and reports back",
                "What your sponsorship funds is confirmed in writing before the first payment, and OLNGO reports back on it — the form that reporting takes is agreed with you at the start.",
              ],
            ].map(([title, detail], i) => (
              <li key={title} className="flex gap-4 rounded-xl border border-sand-200 bg-white p-5">
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 font-display text-sm font-semibold text-brand-700"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-ink-900">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="sand100">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <SectionHeading
            eyebrow="Safeguarding"
            title="Sponsorship and children's safety"
            lead="Safeguarding governs what a sponsor receives and what they do not."
          />
          <div className="space-y-4">
            <Note title="No direct contact with children" tone="clay">
              Sponsorship does not create direct contact between a sponsor and a
              child. Communication and updates are managed by OLNGO.
            </Note>
          </div>
        </div>
      </Section>

      <Section tone="white" id="sponsorship-enquiry">
        <div className="mx-auto max-w-3xl">
          {chosen ? (
            <div className="mb-4 rounded-xl border border-brand-700/30 bg-brand-50 px-4 py-3.5 text-sm leading-relaxed text-ink-800">
              <span className="font-semibold">You are enquiring about {chosen.name}</span>{" "}
              — ${chosen.amount.toLocaleString("en-US")} a month, already filled in
              below. Change it if you meant a different level.
            </div>
          ) : null}
          <InquiryForm
            key={chosen?.name ?? "no-level"}
            form="sponsor"
            title="Sponsorship enquiry"
            intro="Tell OLNGO what you would like to sponsor and how to reach you. This is an enquiry form, not a payment: no money is taken and no sponsorship begins until it is agreed with OLNGO directly."
            submitLabel="Send sponsorship enquiry"
            fields={[
              { name: "name", label: "Your name", required: true },
              { name: "email", label: "Email address", type: "email", required: true },
              { name: "phone", label: "Phone number", type: "tel", hint: "Optional" },
              { name: "country", label: "Country you are based in" },
              {
                name: "level",
                label: "Sponsorship level you are considering",
                type: "select",
                full: true,
                defaultValue: chosen ? levelLabel(chosen) : "",
                options: [
                  ...sponsorshipLevels.map(levelLabel),
                  "Not sure yet — I would like to discuss it",
                ],
              },
              {
                name: "interest",
                label: "What would you like to sponsor?",
                type: "select",
                full: true,
                options: [
                  "A specific programme area",
                  "The Uganda country programme",
                  "The Malawi country programme",
                  "General support for the work",
                  "Not sure yet — I would like to discuss it",
                ],
              },
              {
                name: "frequency",
                label: "Preferred commitment",
                type: "select",
                defaultValue: chosen ? "Monthly" : "",
                options: ["Monthly", "Quarterly", "Annual", "One-off", "To be discussed"],
              },
              {
                name: "contactPreference",
                label: "Preferred contact method",
                type: "select",
                options: ["Email", "Phone", "Either"],
              },
              {
                name: "message",
                label: "Anything you would like us to know",
                type: "textarea",
                full: true,
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="ink" size="tight">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Other ways to help"
            title="Give once, or partner as an institution"
            lead="If sponsorship is not the right fit, a single gift or an institutional partnership may be."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/donate" className={btn.onDark}>
              Donate
            </Link>
            <Link to="/partner" className={btn.onDarkOutline}>
              Partner with us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
