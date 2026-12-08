import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * OLNGO's impact figures.
 *
 * Owner-supplied, 23 November 2026, taken from the organizational indicator
 * table. These are annual counts added together over November 2024 – November
 * 2026, not unique individuals; the caveat is shown with them. No methodology
 * or source line is invented.
 *
 * Animation rules:
 *  - The final value is what the server renders. "0" is never shipped in the
 *    HTML, so a crawler, a screen reader or a no-JS visitor sees 440.
 *  - On the client the figure drops to zero and counts up once, when it first
 *    scrolls into view. It never re-runs.
 *  - prefers-reduced-motion: reduce — the final value is shown immediately.
 *  - The ticking digits are hidden from assistive technology; the final value
 *    is exposed once, as "Children reached through outreach: 440".
 */

export const impactFigures = [
  { label: "Children reached through outreach", value: 440 },
  { label: "Girls in empowerment programmes", value: 300 },
  { label: "Households supported", value: 370 },
  { label: "Community initiatives completed", value: 10 },
] as const;

export const reportingPeriod =
  "Figures cover November 2024 to November 2026.";

export const figuresCaveat =
  "Programme totals are annual counts added together, not unique individuals — some people take part in more than one programme.";

/**
 * Country-level programme participations.
 *
 * Owner-supplied, from the same indicator table: Uganda 270 (year 1) + 396
 * (year 2) = 666; Malawi 180 + 294 = 474, over November 2024 – November 2026.
 * These count participations, not people: one person taking part in two
 * programmes is counted twice. They are therefore not comparable with the
 * organisation-wide headline figures above, which count individuals, and the
 * two are never added together.
 */
export const countryParticipations = {
  Uganda: 666,
  Malawi: 474,
} as const;

export const participationPeriod = "November 2024 to November 2026";

export const participationCaveat =
  "Programme participations, not unique individuals — each time a person takes part in a programme it is counted, so one person may be counted more than once.";

/** A country's real participation figure, with its period and caveat. */
export function ParticipationFigure({
  country,
  className = "",
}: {
  country: "Uganda" | "Malawi";
  className?: string;
}) {
  const value = countryParticipations[country];

  return (
    <div
      className={`rounded-xl border border-sand-200 bg-white p-5 ${className}`}
    >
      <span className="sr-only">{`${country} programme participations, ${participationPeriod}: ${value}`}</span>
      <p
        aria-hidden="true"
        className="font-display text-3xl leading-none tracking-tight text-brand-700"
      >
        {value}
      </p>
      <p
        aria-hidden="true"
        className="mt-3 text-sm font-semibold text-ink-800"
      >
        Programme participations
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
        {participationPeriod}. {participationCaveat}
      </p>
    </div>
  );
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DURATION_MS = 1400;

function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);
  const [display, setDisplay] = useState(target);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || started.current) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") return;

    setDisplay(0);

    let frame = 0;
    const run = () => {
      if (started.current) return;
      started.current = true;
      const from = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - from) / DURATION_MS);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(Math.round(target * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
        else setDisplay(target);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            run();
            return;
          }
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return { ref, display };
}

function Figure({
  label,
  value,
  size,
  align = "left",
}: {
  label: string;
  value: number;
  size: "large" | "compact";
  align?: "left" | "center";
}) {
  const { ref, display } = useCountUp(value);
  const number =
    size === "large"
      ? "text-4xl sm:text-5xl"
      : "text-3xl sm:text-[2.35rem]";

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <span className="sr-only">{`${label}: ${value}`}</span>
      <p
        aria-hidden="true"
        className={`font-display leading-none tracking-tight text-brand-700 ${number}`}
      >
        <span ref={ref}>{display}</span>
      </p>
      <p
        aria-hidden="true"
        className={`mt-3 text-sm font-semibold leading-snug text-ink-800 ${
          size === "compact" ? "text-[0.82rem] uppercase tracking-[0.12em] text-ink-600" : ""
        }`}
      >
        {label}
      </p>
    </div>
  );
}

/** The primary figures, for the Impact page. */
export function ImpactFigures({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {impactFigures.map((figure) => (
          <div
            key={figure.label}
            className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_1px_2px_rgba(16,42,56,0.04)]"
          >
            <Figure
              label={figure.label}
              value={figure.value}
              size="large"
            />
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-ink-500">
        {reportingPeriod}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-500">
        {figuresCaveat}
      </p>
    </div>
  );
}

/** The compact strip, for Home below the hero. */
export function ImpactStrip({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-sand-200">
        {impactFigures.map((figure) => (
          <div key={figure.label} className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <Figure label={figure.label} value={figure.value} size="compact" />
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-ink-500">
        {reportingPeriod}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-500">
        {figuresCaveat}
      </p>
    </div>
  );
}
