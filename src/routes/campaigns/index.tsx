import { createFileRoute, Link } from "@tanstack/react-router";

import {
  CampaignCard,
  ProgressBar,
  StatusBadge,
} from "~/components/campaign-card";
import {
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";
import {
  campaigns,
  money,
  overall,
  portfolioNote,
  type CampaignStatus,
} from "~/lib/campaigns";
import { pageHead } from "~/lib/seo";

type CampaignFilter = { status?: CampaignStatus };

const filters = [
  { label: "All campaigns", value: undefined },
  { label: "Completed", value: "completed" },
  { label: "Ongoing", value: "ongoing" },
] as const;

export const Route = createFileRoute("/campaigns/")({
  validateSearch: (search: Record<string, unknown>): CampaignFilter => {
    const value = search.status;
    return value === "completed" || value === "ongoing"
      ? { status: value }
      : {};
  },
  head: () =>
    pageHead({
      path: "/campaigns",
      title: "Campaigns — OLNGO",
      description:
        "OLNGO's six campaigns in Uganda and Malawi: what each one set out to raise, what it raised, and what it delivered for children, girls and households.",
    }),
  component: Campaigns,
});

function Campaigns() {
  const { status } = Route.useSearch();
  const visible = status
    ? campaigns.filter((campaign) => campaign.status === status)
    : campaigns;

  return (
    <>
      <PageHero
        eyebrow="Campaigns"
        title="Six campaigns, two countries"
        lead="Every OLNGO campaign in Uganda and Malawi — the target it set, what it raised, and what it delivered. Four are complete; two are still open for support."
      >
        <nav aria-label="Filter campaigns" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = status === filter.value;
            return (
              <Link
                key={filter.label}
                to="/campaigns"
                search={filter.value ? { status: filter.value } : {}}
                aria-current={active ? "true" : undefined}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "border-brand-700 bg-brand-700 text-white"
                    : "border-ink-900/20 bg-white text-ink-800 hover:border-ink-900/40 hover:bg-sand-50"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
        </nav>
      </PageHero>

      <Section tone="white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={
              status === "completed"
                ? "Completed campaigns"
                : status === "ongoing"
                  ? "Ongoing campaigns"
                  : "All campaigns"
            }
            title={
              status === "completed"
                ? "Four campaigns that reached their target"
                : status === "ongoing"
                  ? "Two campaigns still open"
                  : "What each campaign raised and delivered"
            }
            lead="Figures are as reported for each campaign. Ugandan campaigns raise in shillings and Malawian campaigns in kwacha; the two are never added together."
          />
          <p className="text-sm font-semibold text-ink-500">
            {visible.length} of {campaigns.length} campaigns
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((campaign) => (
            <CampaignCard
              key={campaign.slug}
              campaign={campaign}
              tone={Number(campaign.number) % 2 === 0 ? "gold" : "green"}
            />
          ))}
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Portfolio overview"
          title="All six campaigns at a glance"
          lead="Target, raised and status for every campaign, with progress shown as a share of each campaign's own target."
        />

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Campaign portfolio: campaign, country, target, raised and status.
            </caption>
            <thead>
              <tr className="border-b border-sand-300 text-[0.7rem] uppercase tracking-[0.14em] text-ink-600">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Campaign
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Country
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Target
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Raised
                </th>
                <th scope="col" className="py-3 pl-4 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr
                  key={campaign.slug}
                  className="border-b border-sand-200 align-top"
                >
                  <th scope="row" className="py-4 pr-4 font-semibold text-ink-900">
                    <Link
                      to="/campaigns/$slug"
                      params={{ slug: campaign.slug }}
                      className={btn.quiet}
                    >
                      {campaign.number}. {campaign.title}
                    </Link>
                  </th>
                  <td className="px-4 py-4 text-ink-700">{campaign.country}</td>
                  <td className="whitespace-nowrap px-4 py-4 text-ink-700">
                    {money(campaign.currency, campaign.target)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-ink-700">
                    {money(campaign.currency, campaign.raised)}
                  </td>
                  <td className="py-4 pl-4">
                    <StatusBadge status={campaign.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Note title="Two currencies, never summed" tone="clay">
          {portfolioNote}
        </Note>

        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-600">
            Progress as a share of target
          </h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {campaigns.map((campaign) => (
              <li key={campaign.slug}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-ink-900">
                    {campaign.number}. {campaign.title}
                  </span>
                  <span className="text-ink-500">{campaign.country}</span>
                </div>
                <ProgressBar campaign={campaign} className="mt-2" />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="ink">
        <SectionHeading
          eyebrow="Overall performance"
          title="Across all six campaigns"
          lead="Uganda and Malawi totals are reported side by side, because the two currencies are never added together."
          tone="light"
        />
        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              value: overall.ugandaRaised,
              label: "Raised across Uganda campaigns",
            },
            {
              value: overall.malawiRaised,
              label: "Raised across Malawi campaigns",
            },
            {
              value: String(overall.donors),
              label: "Donor records across all six campaigns",
            },
            {
              value: `${String(overall.completedCampaigns)} of ${String(overall.totalCampaigns)}`,
              label: "Campaigns completed",
            },
          ].map((figure) => (
            <div
              key={figure.label}
              className="rounded-xl border border-sand-50/20 bg-white/5 p-5"
            >
              <dt className="sr-only">{figure.label}</dt>
              <dd>
                <p className="font-display text-3xl leading-none tracking-tight text-sand-50">
                  {figure.value}
                </p>
                <p className="mt-3 text-sm font-semibold text-sand-200">
                  {figure.label}
                </p>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-[68ch] text-sm leading-relaxed text-sand-300">
          These are the totals across all three campaigns in each country. Of
          them, {overall.ugandaCompletedRaised} was raised by the two completed
          Uganda campaigns and {overall.malawiCompletedRaised} by the two
          completed Malawi campaigns, with{" "}
          {overall.completedDonors} donor records to the four completed
          campaigns. The two ongoing campaigns are still raising, so their
          totals move as new gifts are recorded. Donor figures count donor
          records, not unique people: someone who gave to more than one campaign
          is counted in each.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/donate" className={btn.onDark}>
            Donate to an ongoing campaign
          </Link>
          <Link to="/impact" className={btn.onDarkOutline}>
            How OLNGO measures its work
          </Link>
        </div>
      </Section>

    </>
  );
}
