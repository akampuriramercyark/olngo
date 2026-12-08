import { Link } from "@tanstack/react-router";

import type { Campaign } from "~/lib/campaigns";
import { money, progressWidth } from "~/lib/campaigns";
import { btn } from "./page";

/**
 * Campaign artwork is typographic, never photographic.
 *
 * A campaign cover showing a real child's photograph next to "Uganda" would
 * imply that child took part in that campaign, which nobody can claim. So the
 * cover is built from the design system instead: an emblem-green or gold
 * ground, the campaign number, the category, and the OLNGO emblem mark.
 */
export function CampaignCover({
  campaign,
  tone,
  variant = "card",
}: {
  campaign: Campaign;
  tone: "green" | "gold";
  variant?: "card" | "header";
}) {
  const ground =
    tone === "green"
      ? "bg-brand-700 text-brand-50"
      : "bg-clay-500 text-ink-950";
  const muted = tone === "green" ? "text-brand-100" : "text-ink-900/75";
  const height =
    variant === "card"
      ? "aspect-[16/10]"
      : "aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[19rem]";

  return (
    <div
      className={`relative isolate flex flex-col justify-between overflow-hidden rounded-xl ${ground} ${height} p-5 sm:p-6`}
    >
      {/* Emblem rule — green, gold and red, carried as a hairline. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,var(--color-brand-600)_0%,var(--color-brand-600)_42%,var(--color-clay-500)_42%,var(--color-clay-500)_76%,var(--color-crimson-500)_76%,var(--color-crimson-500)_100%)]"
      />
      <div className="flex items-start justify-between gap-4">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] opacity-90">
          Campaign {campaign.number}
        </p>
        <img
          src="/brand/emblem-96.png"
          alt=""
          aria-hidden="true"
          width={44}
          height={44}
          decoding="async"
          className="shrink-0 rounded-full opacity-95"
        />
      </div>
      <div>
        <p className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${muted}`}>
          {campaign.category}
        </p>
        <p
          aria-hidden="true"
          className="font-display text-6xl font-semibold leading-none tracking-tight sm:text-7xl"
        >
          {campaign.number}
        </p>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] opacity-90">
          {campaign.country}
        </p>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: Campaign["status"] }) {
  const styles =
    status === "completed"
      ? "border-brand-200 bg-brand-50 text-brand-700"
      : "border-clay-500/40 bg-clay-100 text-clay-600";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${styles}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${status === "completed" ? "bg-brand-600" : "bg-clay-500"}`}
      />
      {status === "completed" ? "Completed" : "Ongoing"}
    </span>
  );
}

export function ProgressBar({
  campaign,
  className = "",
}: {
  campaign: Campaign;
  className?: string;
}) {
  const width = progressWidth(campaign);
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3 text-xs font-semibold text-ink-600">
        <span>{campaign.percent} of target</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(width)}
        aria-label={`${campaign.percent} of target raised`}
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sand-200"
      >
        <div
          className="h-full rounded-full bg-brand-600"
          style={{ width: `${width.toFixed(2)}%` }}
        />
      </div>
    </div>
  );
}

export function CampaignCard({
  campaign,
  tone,
}: {
  campaign: Campaign;
  tone: "green" | "gold";
}) {
  const detail = { to: "/campaigns/$slug" as const, params: { slug: campaign.slug } };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,42,56,0.04)]">
      <CampaignCover campaign={campaign} tone={tone} />

      <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={campaign.status} />
          <span className="rounded-full border border-sand-300 bg-sand-100 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-700">
            {campaign.country}
          </span>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
            {campaign.category}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink-950">
          <Link
            {...detail}
            className="underline decoration-transparent decoration-2 underline-offset-4 transition hover:decoration-brand-700"
          >
            {campaign.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
          {campaign.goal}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-sand-200 pt-4 text-sm">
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
        </dl>

        <ProgressBar campaign={campaign} className="mt-4" />

        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
          {campaign.donors} donors
        </p>

        <div className="mt-5 pt-1">
          {campaign.status === "ongoing" ? (
            <Link to="/donate" className={btn.primary}>
              Donate
            </Link>
          ) : (
            <Link {...detail} className={btn.secondary}>
              View results
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
