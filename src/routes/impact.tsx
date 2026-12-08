import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";
import { storyLinks } from "~/lib/stories";

import {
  CombinedFigures,
  CountsCoverNote,
  FundraisingList,
  ParticipationsTable,
} from "~/components/country-figures";
import {
  ImpactFigures,
  ParticipationFigure,
} from "~/components/impact-figures";
import { Placeholder } from "~/components/placeholder";
import { ReachStat, campaignReach } from "~/components/country-page";
import {
  Card,
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/impact")({
  head: () =>
    pageHead({
      path: "/impact",
      title: "Our impact — OLNGO",
      description: "How OLNGO measures its work, and the impact figures it publishes once they can be evidenced.",
    }),
  component: Impact,
});

function Impact() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Evidence, not estimates"
        lead="This page carries OLNGO's impact figures, how they are measured, and the reports behind them."
      >
        <p className="text-sm leading-relaxed text-ink-500">
          The four headline figures below are OLNGO's own, as are the country
          programme participation figures further down. Every other figure on
          this page remains a labelled slot that will be filled with a verified
          number, its period and its source.
        </p>
      </PageHero>

      <Section tone="white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Headline figures"
            title="What the work has reached"
            lead="OLNGO's own figures, published as supplied. The period they cover is marked below."
          />
        </div>
        <ImpactFigures className="mt-10" />
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="How we measure"
          title="Method, period and limits"
          lead="What OLNGO counts, how it counts it, and what each figure does and does not mean."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="lg:col-span-2">
            <h3 className="text-xl font-semibold tracking-tight text-ink-950">
              What each figure means
            </h3>
            <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-ink-900">
                  Children reached through outreach
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-600">
                  One documented, meaningful interaction with a child. A child
                  seen in a crowd does not count.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-900">
                  Girls participating in empowerment programmes
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-600">
                  Unique girls taking part in at least one structured
                  programme.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-900">
                  Households supported
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-600">
                  Unique households. A household receiving several
                  interventions is counted once.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-900">
                  Community initiatives completed
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-600">
                  Counted when completed against an approved project plan, not
                  when started or planned.
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-ink-900">
                  Programme participations
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-600">
                  Each time a person takes part in a programme it is counted, so
                  one person can appear more than once.
                </dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold tracking-tight text-ink-950">
              How the figures are collected
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              Figures are counted within a reporting year and published against
              it: November 2024 to November 2025 for Year 1, and November 2025
              to November 2026 for Year 2. The published headline totals add the
              two years together. Sponsor and partnership figures are counts of
              what was active at the end of the period, not totals across it.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold tracking-tight text-ink-950">
              Known limits
            </h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink-600">
              <li>
                The headline totals add two annual counts together. They are not
                unique individuals across the two years: someone supported in
                both years is counted in each.
              </li>
              <li>
                Programme participations are not people. One person attending
                three activities counts three times.
              </li>
              <li>Donor figures count donor records, not unique donors.</li>
              <li>
                The division between Uganda and Malawi follows OLNGO's
                allocation, roughly 60% Uganda and 40% Malawi, rather than
                separately counted country totals.
              </li>
            </ul>
          </Card>

          <Placeholder className="lg:col-span-2">
            [PLACEHOLDER — who verifies each figure, and how, to be supplied by
            OLNGO]
          </Placeholder>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="By country"
          title="Uganda and Malawi"
          lead="Country-level figures, reported separately."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {(["Uganda", "Malawi"] as const).map((country) => (
            <Card key={country}>
              <h3 className="text-2xl font-semibold tracking-tight">
                {country}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {country}'s programme participation and campaign figures are
                OLNGO's own, and are set out in full below.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <ParticipationFigure country={country} className="sm:col-span-2" />
                {campaignReach[country].map((reach) => (
                  <ReachStat
                    key={reach.label}
                    value={reach.value}
                    label={reach.label}
                    qualifier={`Campaign reach in ${country} — not a country-wide total.`}
                  />
                ))}
              </div>
              <Link
                to={country === "Uganda" ? "/uganda" : "/malawi"}
                className="mt-5 inline-flex text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
              >
                Our work in {country} →
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Stories"
          title="The work behind the figures"
          lead="Four accounts from OLNGO's work, published in full with children's identities protected."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {storyLinks.map((story) => (
            <Card key={story.title} className="flex flex-col">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                {story.theme}
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink-950">
                {story.title}
              </h3>
              <Link to="/stories" className={`${btn.quiet} mt-auto pt-4`}>
                Read the story →
              </Link>
            </Card>
          ))}
        </div>
        <Link to="/stories" className={`${btn.quiet} mt-8`}>
          Read all four stories →
        </Link>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Programme reach"
          title="Participations by country and programme area"
          lead="OLNGO's own two-year counts, reported separately for each country and each programme area."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <ParticipationsTable country="Uganda" />
          <ParticipationsTable country="Malawi" />
        </div>

        <CombinedFigures className="mt-10" />

        <div className="mt-6 grid gap-4">
          <Note title="Participations are not people" tone="brand">
            The country figures count programme participations between November
            2024 and November 2026, not unique individuals: each time a person
            takes part in a programme it is counted, so one person can appear
            more than once. They are a different measure from the headline
            figures above, which count individuals, so the two are not added
            together and the country totals are not a split of them.
          </Note>
          <CountsCoverNote />
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
            Campaign fundraising by country
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {(["Uganda", "Malawi"] as const).map((country) => (
              <Card key={country}>
                <FundraisingList country={country} />
              </Card>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-ink-500">
            Ugandan shilling and Malawian kwacha totals are reported separately
            and never added together.
          </p>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support"
            title="Fund work that reports back"
            lead="Giving, sponsorship and partnership each start with a conversation — nothing is charged on this site."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/donate" className={btn.onDark}>
              Donate
            </Link>
            <Link to="/sponsor" className={btn.onDarkOutline}>
              Become a sponsor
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
