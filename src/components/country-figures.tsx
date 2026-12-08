import { combined, countryFigures, type Country } from "~/lib/country-figures";

import { Note } from "./page";

/**
 * The country figures sections shared by `/impact` and the Uganda and Malawi
 * pages. Every figure comes from `~/lib/country-figures` — the owner's own,
 * published as supplied. Nothing here totals or converts a currency.
 */

/** By-area, by-year participations for one country, with its two-year total. */
export function ParticipationsTable({
  country,
  className = "",
}: {
  country: Country;
  className?: string;
}) {
  const f = countryFigures[country];
  const rows: ReadonlyArray<{ area: string; year1: number; year2: number }> =
    f.byArea;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold tracking-tight text-ink-950">
          {country}
        </h3>
        <p className="text-sm text-ink-600">
          <span className="font-display text-xl text-brand-700">{f.total}</span>{" "}
          participations
        </p>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-sand-200 bg-white">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            {`${country} programme participations by programme area and year`}
          </caption>
          <thead>
            <tr className="bg-sand-100 text-left">
              <th scope="col" className="px-4 py-3 font-semibold text-ink-800">
                Programme area
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right font-semibold text-ink-800"
              >
                Year 1
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right font-semibold text-ink-800"
              >
                Year 2
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.area} className="border-t border-sand-200">
                <th
                  scope="row"
                  className="px-4 py-3 text-left font-normal text-ink-700"
                >
                  {row.area}
                </th>
                <td className="px-4 py-3 text-right tabular-nums text-ink-800">
                  {row.year1}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-ink-800">
                  {row.year2}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-sand-300 bg-sand-100/70">
              <th
                scope="row"
                className="px-4 py-3 text-left font-semibold text-ink-950"
              >
                Total
              </th>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-ink-950">
                {f.year1Total}
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-ink-950">
                {f.year2Total}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

/** Target, raised, achievement and donor records for one country. */
export function FundraisingList({
  country,
  className = "",
}: {
  country: Country;
  className?: string;
}) {
  const f = countryFigures[country];
  const rows = [
    { term: "Campaign target", value: f.campaignTarget },
    { term: "Raised", value: f.campaignRaised },
    { term: "Of target", value: f.achievement },
    { term: "Donor records", value: String(f.donorRecords) },
  ];

  return (
    <div className={className}>
      <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-600">
        {country}
      </h4>
      <dl className="mt-3 text-sm">
        {rows.map((row) => (
          <div
            key={row.term}
            className="flex items-baseline justify-between gap-4 border-b border-sand-200 py-2 first:pt-0 last:border-0 last:pb-0"
          >
            <dt className="text-ink-600">{row.term}</dt>
            <dd className="font-semibold tabular-nums text-ink-950">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** A country's campaign count and donor records, on one line. */
export function CountryFactsLine({
  country,
  className = "",
}: {
  country: Country;
  className?: string;
}) {
  const f = countryFigures[country];

  return (
    <p className={`text-sm leading-relaxed text-ink-600 ${className}`}>
      <span className="font-semibold text-ink-900">
        {f.completedCampaigns}
      </span>{" "}
      campaigns completed ·{" "}
      <span className="font-semibold text-ink-900">{f.ongoingCampaigns}</span>{" "}
      ongoing ·{" "}
      <span className="font-semibold text-ink-900">{f.donorRecords}</span> donor
      records
    </p>
  );
}

/** The four organisation-wide figures that sit under the country tables. */
export function CombinedFigures({ className = "" }: { className?: string }) {
  const figures = [
    { value: combined.participations, label: "Two-year participations" },
    { value: String(combined.campaigns), label: "Campaigns" },
    {
      value: String(combined.completedCampaigns),
      label: "Campaigns completed",
      sub: `${combined.ongoingCampaigns} ongoing`,
    },
    { value: String(combined.donorRecords), label: "Donor records" },
  ];

  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {figures.map((figure) => (
        <div
          key={figure.label}
          className="rounded-xl border border-sand-200 bg-white p-5"
        >
          <p className="font-display text-3xl leading-none tracking-tight text-brand-700">
            {figure.value}
          </p>
          <p className="mt-3 text-sm font-semibold text-ink-800">
            {figure.label}
          </p>
          {figure.sub ? (
            <p className="mt-1 text-xs leading-relaxed text-ink-500">
              {figure.sub}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** What the two reporting years and the donor counts mean. */
export function CountsCoverNote({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Note title="What the counts cover" tone="clay">
        Year 1 runs from November 2024 to November 2025 and Year 2 from November
        2025 to November 2026. The division between Uganda and Malawi follows
        OLNGO's own allocation of combined programme participation — roughly 60%
        Uganda, 40% Malawi — rather than separately counted country totals.
        Donor figures count donor records, not unique people: someone who gave to
        more than one campaign is counted in each. Ugandan shilling and Malawian
        kwacha totals are never added together.
      </Note>
    </div>
  );
}
