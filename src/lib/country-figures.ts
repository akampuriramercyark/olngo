/**
 * Country programme figures.
 *
 * Owner-supplied, 23 November 2026, from `Uganda OLNGO.pdf` and
 * `Malawi OLNGo.pdf`. Every number here is the owner's own and is published as
 * supplied: nothing is derived, rounded or totalled. Ugandan shilling and
 * Malawian kwacha amounts are never added together.
 *
 * Participations are programme attendances, not unique individuals, and are a
 * different measure from the organisation-wide headline figures.
 */

export const countryFigures = {
  Uganda: {
    year1Total: 270,
    year2Total: 396,
    total: 666,
    byArea: [
      { area: "Child protection", year1: 100, year2: 145 },
      { area: "Girls' empowerment", year1: 80, year2: 120 },
      { area: "Poverty alleviation", year1: 90, year2: 131 },
    ],
    completedCampaigns: 2,
    ongoingCampaigns: 1,
    campaignTarget: "UGX 52M",
    campaignRaised: "UGX 44.29M",
    achievement: "85.2%",
    donorRecords: 183,
  },
  Malawi: {
    year1Total: 180,
    year2Total: 294,
    total: 474,
    byArea: [
      { area: "Child protection", year1: 65, year2: 100 },
      { area: "Girls' empowerment", year1: 55, year2: 95 },
      { area: "Poverty alleviation", year1: 60, year2: 99 },
    ],
    completedCampaigns: 2,
    ongoingCampaigns: 1,
    campaignTarget: "MWK 55M",
    campaignRaised: "MWK 47.91M",
    achievement: "87.1%",
    donorRecords: 192,
  },
} as const;

export const combined = {
  participations: "1,140",
  campaigns: 6,
  completedCampaigns: 4,
  ongoingCampaigns: 2,
  donorRecords: 375,
} as const;

export type Country = keyof typeof countryFigures;
