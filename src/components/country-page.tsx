import { Link } from "@tanstack/react-router";

import { ParticipationFigure } from "./impact-figures";
import {
  CountsCoverNote,
  CountryFactsLine,
  FundraisingList,
  ParticipationsTable,
} from "./country-figures";
import { Photo } from "./photo";
import { communityEducation, healthDriveGift } from "~/lib/photos";
import { storyLinks } from "~/lib/stories";
import { countryFigures, type Country } from "~/lib/country-figures";
import {
  Card,
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "./page";

/**
 * The three programme areas. `areaKey` matches the row name in
 * `~/lib/country-figures`, so the two-year sum under each card is the sum of
 * that area's two years in OLNGO's own table — never a separate figure — and
 * the three sums reconcile to the published country total (666 / 474).
 */
const areas = [
  {
    title: "Child protection",
    areaKey: "Child protection",
    body: "Work with street-connected children — protecting children at risk and supporting their safety, dignity and access to services.",
  },
  {
    title: "Empowerment of young girls",
    areaKey: "Girls' empowerment",
    body: "Support for young girls so they can stay in school, make their own choices and take up opportunities on their own terms.",
  },
  {
    title: "Poverty alleviation and community development",
    areaKey: "Poverty alleviation",
    body: "Work with households and communities to reduce poverty and strengthen local structures.",
  },
] as const;

/**
 * Campaign reach figures for each country — owner-supplied, from the same two
 * country reports. These are the reach of one named campaign, not a country
 * total, so each is shown with that qualifier.
 */
export const campaignReach = {
  Uganda: [
    { value: 120, label: "Children supported through the education campaign" },
    { value: 85, label: "Girls in the empowerment programme" },
  ],
  Malawi: [
    { value: 110, label: "Households supported through the food campaign" },
    { value: 65, label: "Livelihood training participants" },
  ],
} as const;

function twoYearParticipations(country: Country, areaKey: string) {
  const row = countryFigures[country].byArea.find((r) => r.area === areaKey);
  return row ? row.year1 + row.year2 : null;
}

/** A real campaign reach figure, with the qualifier that keeps it honest. */
export function ReachStat({
  value,
  label,
  qualifier,
}: {
  value: number;
  label: string;
  qualifier: string;
}) {
  return (
    <div className="rounded-xl border border-sand-200 bg-white p-5">
      <p className="font-display text-3xl leading-none tracking-tight text-brand-700">
        {value}
      </p>
      <p className="mt-3 text-sm font-semibold leading-snug text-ink-800">
        {label}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{qualifier}</p>
    </div>
  );
}

/** OLNGO's own country overview, from the two country reports. */
const overview = {
  Uganda:
    "OLNGO works in Uganda on child protection for street-connected children, the empowerment of young girls, and poverty alleviation and community development. Over the two reporting years to November 2026 the Uganda programme recorded 666 programme participations across those three areas, and three campaigns — two completed, one still raising — have brought in UGX 44.29M against a UGX 52M target.",
  Malawi:
    "OLNGO works in Malawi on child protection for street-connected children, the empowerment of young girls, and poverty alleviation and community development. Over the two reporting years to November 2026 the Malawi programme recorded 474 programme participations across those three areas, and three campaigns — two completed, one still raising — have brought in MWK 47.91M against a MWK 55M target.",
} as const;

export function CountryPage({ country }: { country: "Uganda" | "Malawi" }) {
  // Only the Malawian family story states a country in OLNGO's documents, so
  // it is the only story featured against a country page. Uganda has no story
  // attributed to it, and none is invented.
  const featuredStory = storyLinks[2];
  const listedStories =
    country === "Malawi"
      ? storyLinks.filter((story) => story !== featuredStory)
      : storyLinks;

  return (
    <>
      <PageHero
        eyebrow="Where we work"
        title={country}
        lead={`OLNGO works in ${country} on child protection, the empowerment of young girls, and poverty alleviation and community development.`}
      >
        <p className="text-sm leading-relaxed text-ink-500">
          The programme participation and fundraising figures below are OLNGO's
          own, published as supplied.
        </p>
      </PageHero>

      <Section tone="white">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={`Our work in ${country}`}
              title={`What OLNGO does in ${country}`}
              lead={`The programme areas OLNGO works on in ${country}, described in the organisation's own terms.`}
            />
            <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-700">
              {overview[country]}
            </p>
            <div className="mt-6 grid gap-4">
              {areas.map((a) => (
                <Card key={a.title}>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {a.body}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    Two-year participations:{" "}
                    <span className="font-semibold tabular-nums text-ink-900">
                      {twoYearParticipations(country, a.areaKey)}
                    </span>
                  </p>
                </Card>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <Photo
              src={country === "Uganda" ? healthDriveGift.src : communityEducation.src}
              srcSet={country === "Uganda" ? healthDriveGift.srcSet : communityEducation.srcSet}
              sizes="(min-width: 1024px) 40vw, 90vw"
              width={country === "Uganda" ? healthDriveGift.width : communityEducation.width}
              height={country === "Uganda" ? healthDriveGift.height : communityEducation.height}
              alt={country === "Uganda" ? healthDriveGift.alt : communityEducation.alt}
              caption={country === "Uganda" ? healthDriveGift.caption : communityEducation.caption}
              ratio="4 / 3"
            />
          </div>
        </div>
      </Section>

      <Section tone="sand100">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our impact"
            title={`${country} in figures`}
            lead={`Figures OLNGO has supplied for ${country}, reported in its own currency.`}
          />
          <Link to="/impact" className={btn.quiet}>
            How we measure →
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <CountryFactsLine country={country} className="mt-5" />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ParticipationsTable country={country} />
          <Card>
            <h3 className="text-lg font-semibold tracking-tight text-ink-950">
              Campaign fundraising
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
              {`OLNGO's campaign figures for ${country}, in its own currency.`}
            </p>
            <FundraisingList country={country} className="mt-5" />
          </Card>
        </div>

        <div className="mt-6">
          <CountsCoverNote />
        </div>

        <div className="mt-6">
          <Note title="Participations are not people" tone="brand">
            The figure above counts programme participations in {country}{" "}
            between November 2024 and November 2026, not unique individuals:
            each time a person takes part in a programme it is counted, so one
            person can appear more than once. It is a different measure from
            OLNGO's organisation-wide headline figures, which count individuals,
            so the two are not added together and the country total is not a
            split of them.
          </Note>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Stories"
          title="Stories from OLNGO's work"
          lead="OLNGO publishes its stories together, with children's names, schools, locations and case histories withheld."
        />
        {country === "Malawi" ? (
          <Card className="mt-10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
              {featuredStory.theme}
            </p>
            <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-ink-950">
              {featuredStory.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              A household in a rural community in Malawi.
            </p>
            <Link to="/stories" className={`${btn.quiet} mt-5`}>
              Read the story →
            </Link>
          </Card>
        ) : null}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {listedStories.map((story) => (
            <li key={story.title}>
              <Link
                to="/stories"
                className="group block h-full rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_1px_2px_rgba(16,42,56,0.04)] transition hover:border-brand-300"
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                  {story.theme}
                </p>
                <span className="mt-3 block text-lg font-semibold leading-snug tracking-tight text-ink-950 group-hover:text-brand-700">
                  {story.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/stories" className={`${btn.quiet} mt-8`}>
          Read the stories →
        </Link>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support"
            title={`Support the work in ${country}`}
            lead="Give to the country programme, sponsor a programme area, or partner with us as an institution."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/donate" className={btn.onDark}>
              Donate
            </Link>
            <Link to="/sponsor" className={btn.onDarkOutline}>
              Become a sponsor
            </Link>
            <Link to="/contact" className={btn.onDarkOutline}>
              Contact us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
