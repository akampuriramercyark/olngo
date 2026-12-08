import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import {
  CampaignCover,
  ProgressBar,
  StatusBadge,
} from "~/components/campaign-card";
import { Container, Note, Section, btn } from "~/components/page";
import {
  campaignBySlug,
  money,
  type Campaign,
} from "~/lib/campaigns";
import { pageHead } from "~/lib/seo";

export const Route = createFileRoute("/campaigns/$slug")({
  loader: ({ params }) => {
    const campaign = campaignBySlug(params.slug);
    if (!campaign) throw notFound();
    return { campaign };
  },
  head: ({ loaderData }) => {
    const campaign = loaderData?.campaign;
    return pageHead({
      path: `/campaigns/${campaign?.slug ?? ""}`,
      title: campaign
        ? `${campaign.title} — OLNGO campaign`
        : "Campaign — OLNGO",
      description: campaign
        ? campaign.goal
        : "An OLNGO campaign in Uganda and Malawi.",
    });
  },
  component: CampaignDetail,
});

function CampaignDetail() {
  const { campaign } = Route.useLoaderData() as { campaign: Campaign };
  const tone = Number(campaign.number) % 2 === 0 ? "gold" : "green";
  const ongoing = campaign.status === "ongoing";

  return (
    <>
      {/* Header — typographic cover, never a photograph. */}
      <section className="border-b border-sand-200 bg-sand-100">
        <Container className="py-10 sm:py-14">
          <Link
            to="/campaigns"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 transition hover:decoration-brand-700"
          >
            ← All campaigns
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-12">
            <CampaignCover campaign={campaign} tone={tone} variant="header" />

            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                Campaign {campaign.number} · {campaign.category}
              </p>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl">
                {campaign.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <StatusBadge status={campaign.status} />
                <a
                  href={campaign.countryHref}
                  className="rounded-full border border-sand-300 bg-white px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-700 transition hover:border-ink-900/40"
                >
                  {campaign.country}
                </a>
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {campaign.category}
                </span>
              </div>

              <ProgressBar campaign={campaign} className="mt-6" />

              <dl className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Target
                  </dt>
                  <dd className="mt-1 font-semibold text-ink-900">
                    {money(campaign.currency, campaign.target)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Raised
                  </dt>
                  <dd className="mt-1 font-semibold text-ink-900">
                    {money(campaign.currency, campaign.raised)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Progress
                  </dt>
                  <dd className="mt-1 font-semibold text-ink-900">
                    {campaign.percent}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Donor records
                  </dt>
                  <dd className="mt-1 font-semibold text-ink-900">
                    {campaign.donors}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    {campaign.beneficiaryLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-ink-900">
                    {campaign.beneficiaries}
                  </dd>
                </div>
              </dl>

              {ongoing ? (
                <div className="mt-7 rounded-xl border border-brand-200 bg-white p-5">
                  <p className="text-sm leading-relaxed text-ink-700">
                    {campaign.callToAction}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link to="/donate" className={btn.primary}>
                      Donate to this campaign
                    </Link>
                    <a href="#results" className={btn.secondary}>
                      Progress to date
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-7 rounded-xl border border-sand-300 bg-sand-50 p-5">
                  <p className="text-sm font-semibold text-ink-900">
                    This campaign is closed and is no longer accepting
                    donations.
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    It reached its target. What it raised and what it delivered
                    are recorded below.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
              Goal
            </h2>
            <p className="mt-3 max-w-[68ch] text-xl leading-relaxed text-ink-900">
              {campaign.goal}
            </p>

            <h2 className="mt-10 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
              The campaign story
            </h2>
            <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-ink-700">
              {campaign.story}
            </p>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
              {campaign.allocationLabel}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {campaign.allocation.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-ink-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="sand100" id="results">
        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink-950 sm:text-[2.4rem]">
          {ongoing ? "Progress to date" : "Results"}
        </h2>
        <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-ink-600">
          {ongoing
            ? "What the campaign has reached so far, and how much of its target is still to raise."
            : "What the campaign reached by the time it closed."}
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              {ongoing ? "Progress to date" : "Results"} for {campaign.title}:
              metric and result.
            </caption>
            <thead>
              <tr className="border-b border-sand-300 text-[0.7rem] uppercase tracking-[0.14em] text-ink-600">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Metric
                </th>
                <th scope="col" className="py-3 pl-4 font-semibold">
                  {ongoing ? "Progress to date" : "Result"}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-sand-200">
                <th scope="row" className="py-4 pr-4 font-semibold text-ink-900">
                  {campaign.beneficiaryLabel}
                </th>
                <td className="py-4 pl-4 text-ink-700">
                  {campaign.beneficiaries}
                </td>
              </tr>
              {ongoing && campaign.remaining !== undefined ? (
                <tr className="border-b border-sand-200">
                  <th
                    scope="row"
                    className="py-4 pr-4 font-semibold text-ink-900"
                  >
                    Remaining target
                  </th>
                  <td className="py-4 pl-4 text-ink-700">
                    {money(campaign.currency, campaign.remaining)}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <Note title="Two currencies, never summed" tone="clay">
          Campaigns raise in two currencies — Ugandan shillings and Malawian
          kwacha. They are never added together.
        </Note>
      </Section>

      <Section tone="white" size="tight">
        <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
          Keep reading
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <a
            href={campaign.countryHref}
            className="rounded-xl border border-sand-200 bg-white p-5 transition hover:border-ink-900/30 hover:bg-sand-50"
          >
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
              Country
            </p>
            <p className="mt-1.5 font-semibold text-ink-900">
              OLNGO in {campaign.country}
            </p>
          </a>
          <a
            href={campaign.programme.href}
            className="rounded-xl border border-sand-200 bg-white p-5 transition hover:border-ink-900/30 hover:bg-sand-50"
          >
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
              Programme area
            </p>
            <p className="mt-1.5 font-semibold text-ink-900">
              {campaign.programme.label}
            </p>
          </a>
          <Link
            to="/campaigns"
            className="rounded-xl border border-sand-200 bg-white p-5 transition hover:border-ink-900/30 hover:bg-sand-50"
          >
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
              Portfolio
            </p>
            <p className="mt-1.5 font-semibold text-ink-900">All campaigns</p>
          </Link>
        </div>
      </Section>
    </>
  );
}
