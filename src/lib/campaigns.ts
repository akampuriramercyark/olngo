/**
 * OLNGO's six campaigns.
 *
 * Every figure, goal, story, allocation list and call to action below is
 * copied verbatim from the owner's campaign record (confirmed in writing on
 * 23 November 2026 as real results, not simulated). Nothing here is invented:
 * no dates, no donor names, no photographs, no extra campaigns.
 *
 * Money is held as whole numbers with its currency, because campaigns raise in
 * two currencies — Ugandan shillings and Malawian kwacha — and those are never
 * added together.
 */

export type CampaignStatus = "completed" | "ongoing";
export type Currency = "UGX" | "MWK";

export interface Campaign {
  /** "01" … "06" — the campaign number shown on the typographic cover. */
  number: string;
  slug: string;
  title: string;
  country: "Uganda" | "Malawi";
  countryHref: "/uganda" | "/malawi";
  currency: Currency;
  category: string;
  status: CampaignStatus;
  target: number;
  raised: number;
  /** Percentage of target, exactly as the owner supplied it. */
  percent: string;
  donors: number;
  /** The beneficiary measure the owner supplied for this campaign. */
  beneficiaryLabel: string;
  beneficiaries: number;
  goal: string;
  story: string;
  allocationLabel: "Funds allocated" | "Campaign priorities";
  allocation: readonly string[];
  /** Ongoing campaigns only. */
  remaining?: number;
  callToAction?: string;
  programme: { label: string; href: string };
}

export const campaigns: readonly Campaign[] = [
  {
    number: "01",
    slug: "back-to-school-back-to-hope",
    title: "Back to School, Back to Hope",
    country: "Uganda",
    countryHref: "/uganda",
    currency: "UGX",
    category: "Education",
    status: "completed",
    target: 18000000,
    raised: 18450000,
    percent: "102.5%",
    donors: 74,
    beneficiaryLabel: "Children supported",
    beneficiaries: 120,
    goal: "Help children from financially struggling households return to school with the necessary learning materials.",
    story:
      "For many children, returning to school is not simply a matter of showing up. School fees, books, stationery, uniforms, and basic necessities can become obstacles that prevent children from continuing their education. Back to School, Back to Hope was designed to ease some of those barriers by mobilizing support for children and families who needed assistance preparing for the school term.",
    allocationLabel: "Funds allocated",
    allocation: [
      "School supplies and learning materials",
      "Uniform support",
      "Educational assistance",
      "Distribution and coordination costs",
    ],
    programme: { label: "Education for All", href: "/programs" },
  },
  {
    number: "02",
    slug: "her-future-her-choice",
    title: "Her Future, Her Choice",
    country: "Uganda",
    countryHref: "/uganda",
    currency: "UGX",
    category: "Girls' Empowerment",
    status: "completed",
    target: 14000000,
    raised: 14200000,
    percent: "101.4%",
    donors: 61,
    beneficiaryLabel: "Girls participating",
    beneficiaries: 85,
    goal: "Expand access to mentorship, skills development, educational support, and confidence-building opportunities for girls.",
    story:
      "Every girl deserves the opportunity to make decisions about her future with confidence, knowledge, and access to opportunity. Her Future, Her Choice focused on creating an environment where girls could build practical skills, access mentorship, strengthen their confidence, and pursue their aspirations without being limited by financial or social barriers.",
    allocationLabel: "Funds allocated",
    allocation: [
      "Mentorship and empowerment sessions",
      "Learning and training materials",
      "Skills development activities",
      "Program coordination",
    ],
    programme: {
      label: "Empowerment of young girls",
      href: "/programs#young-girls",
    },
  },
  {
    number: "03",
    slug: "a-meal-a-moment-of-hope",
    title: "A Meal, A Moment of Hope",
    country: "Malawi",
    countryHref: "/malawi",
    currency: "MWK",
    category: "Community Support",
    status: "completed",
    target: 21000000,
    raised: 21750000,
    percent: "103.6%",
    donors: 93,
    beneficiaryLabel: "Households supported",
    beneficiaries: 110,
    goal: "Provide essential food assistance to households experiencing food insecurity and economic hardship.",
    story:
      "When a household struggles to meet its most basic needs, every day becomes a difficult calculation. A Meal, A Moment of Hope mobilized community support toward food assistance for families experiencing hardship. The campaign aimed to reduce immediate pressure on households while connecting families to further support where possible.",
    allocationLabel: "Funds allocated",
    allocation: [
      "Food packages",
      "Essential household supplies",
      "Distribution logistics",
      "Community coordination",
    ],
    programme: {
      label: "Poverty alleviation and community development",
      href: "/programs#poverty-alleviation",
    },
  },
  {
    number: "04",
    slug: "skills-into-livelihoods",
    title: "Skills Into Livelihoods",
    country: "Malawi",
    countryHref: "/malawi",
    currency: "MWK",
    category: "Economic Empowerment",
    status: "completed",
    target: 16000000,
    raised: 16800000,
    percent: "105%",
    donors: 57,
    beneficiaryLabel: "Participants supported",
    beneficiaries: 65,
    goal: "Equip women and struggling households with practical skills and resources to strengthen their income-generating opportunities.",
    story:
      "Sustainable change requires more than meeting immediate needs. It also requires access to opportunities that help individuals become more economically independent. Skills Into Livelihoods supported practical learning and livelihood development initiatives designed to help participants build skills, explore income opportunities, and strengthen their financial resilience.",
    allocationLabel: "Funds allocated",
    allocation: [
      "Vocational training",
      "Practical training resources",
      "Livelihood starter materials",
      "Community-based training support",
    ],
    programme: {
      label: "Poverty alleviation and community development",
      href: "/programs#poverty-alleviation",
    },
  },
  {
    number: "05",
    slug: "every-child-deserves-a-safe-place",
    title: "Every Child Deserves a Safe Place",
    country: "Uganda",
    countryHref: "/uganda",
    currency: "UGX",
    category: "Child Protection",
    status: "ongoing",
    target: 20000000,
    raised: 11640000,
    percent: "58.2%",
    donors: 48,
    beneficiaryLabel: "Children reached",
    beneficiaries: 76,
    remaining: 8360000,
    goal: "Reach street-connected and vulnerable children with protection, essential support, and pathways toward safer living conditions.",
    story:
      "No child should have to navigate the world alone without safety, care, or the opportunity to build a future. Every Child Deserves a Safe Place seeks to mobilize support for vulnerable and street-connected children through community outreach, access to essential supplies, protection support, and referrals to appropriate services. The campaign seeks to connect immediate assistance with opportunities for longer-term protection, wellbeing, and reintegration where safe and appropriate.",
    allocationLabel: "Campaign priorities",
    allocation: [
      "Child protection and outreach",
      "Food and essential supplies",
      "Psychosocial support and referrals",
      "Education access support",
      "Safe family tracing or reintegration support where appropriate",
    ],
    callToAction:
      "Help us make safety, care, and opportunity accessible to every child.",
    programme: { label: "Child protection", href: "/programs#child-protection" },
  },
  {
    number: "06",
    slug: "the-power-to-become",
    title: "The Power to Become",
    country: "Malawi",
    countryHref: "/malawi",
    currency: "MWK",
    category: "Girls' Empowerment",
    status: "ongoing",
    target: 18000000,
    raised: 9360000,
    percent: "52%",
    donors: 42,
    beneficiaryLabel: "Girls participating",
    beneficiaries: 68,
    remaining: 8640000,
    goal: "Expand access to learning, mentorship, practical skills, and opportunities for girls to build independent and fulfilling futures.",
    story:
      "A girl's future should not be determined by the opportunities she was born into. The Power to Become aims to support girls through skills development, educational opportunities, mentorship, confidence-building, and access to resources that can help them pursue their ambitions. We believe investing in girls creates a ripple effect that reaches families, communities, and future generations.",
    allocationLabel: "Campaign priorities",
    allocation: [
      "Digital literacy and practical skills",
      "Education support",
      "Mentorship",
      "Confidence and personal development",
      "Economic empowerment opportunities",
    ],
    callToAction:
      "Give a girl the opportunity, resources, and support to shape her own future.",
    programme: {
      label: "Empowerment of young girls",
      href: "/programs#young-girls",
    },
  },
];

export function campaignBySlug(slug: string): Campaign | undefined {
  return campaigns.find((campaign) => campaign.slug === slug);
}

/** "18450000" → "18,450,000". Grouped by hand so server and client agree. */
export function groupThousands(value: number): string {
  const [whole, fraction] = String(value).split(".");
  const grouped = (whole ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${grouped}.${fraction}` : grouped;
}

/** "UGX 18,450,000" — the full amount, used on detail pages. */
export function money(currency: Currency, value: number): string {
  return `${currency} ${groupThousands(value)}`;
}

/** Bar width, clamped at 100 — the label carries the real figure past target. */
export function progressWidth(campaign: Campaign): number {
  return Math.min(100, Math.max(0, (campaign.raised / campaign.target) * 100));
}

export const portfolioNote =
  "Campaigns raise in two currencies — Ugandan shillings and Malawian kwacha. They are never added together.";

/**
 * Overall performance, exactly as the owner supplied it.
 *
 * The donor figure is 375: 74 + 61 + 93 + 57 + 48 + 42. The owner's document
 * also carries "285 donors across all campaigns", which is the sum of the four
 * completed campaigns only, so it is published with that label.
 *
 * The country totals are all three campaigns each, matching the owner's own
 * country summaries (UGX 44.29M, MWK 47.91M). The completed-only figures are
 * carried separately so the two are never confused: UGX 32.65M is the two
 * completed Uganda campaigns, MWK 38.55M the two completed Malawi ones.
 *
 * Donor counts are donor records, not unique people — the owner's Malawi
 * summary says so explicitly, and the same applies to the combined figure.
 */
export const overall = {
  ugandaRaised: "UGX 44.29M",
  ugandaCompletedRaised: "UGX 32.65M",
  malawiRaised: "MWK 47.91M",
  malawiCompletedRaised: "MWK 38.55M",
  donors: 375,
  completedCampaigns: 4,
  totalCampaigns: 6,
  completedDonors: 285,
} as const;
