/**
 * OLNGO's official social accounts, as supplied by the owner on 2026-12-05.
 * Handles are the owner's own; no account was verified by the team.
 */
export const socials = [
  {
    name: "Instagram",
    handle: "@olngo_1",
    href: "https://www.instagram.com/olngo_1/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: "TikTok",
    handle: "@olngo01",
    href: "https://www.tiktok.com/@olngo01",
    icon: (
      <>
        <path d="M14 3v9.2a3.3 3.3 0 1 1-2.6-3.23" />
        <path d="M14 3c.35 2.5 2.1 4.05 4.6 4.3" />
      </>
    ),
  },
  {
    name: "X",
    handle: "@OLNGO_1",
    href: "https://x.com/OLNGO_1",
    icon: (
      <>
        <path d="M4 4l16 16" />
        <path d="M20 4L4 20" />
      </>
    ),
  },
  {
    name: "Facebook",
    handle: "@OLNGO",
    href: "https://www.facebook.com/OLNGO",
    icon: (
      <>
        <path d="M15 4h-2.2A3.8 3.8 0 0 0 9 7.8V10H6.8v3H9v7h3.2v-7h2.6l.5-3h-3.1V8.1c0-.6.4-1.1 1-1.1H15z" />
      </>
    ),
  },
] as const;

/** Icon-only row of social links, used in the footer. */
export function SocialIconRow({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`OLNGO on ${s.name} (${s.handle})`}
            title={`${s.name} ${s.handle}`}
            className="grid size-9 place-items-center rounded-full border border-sand-50/25 text-sand-200 transition hover:border-sand-50/60 hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {s.icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Named, clickable list of social accounts, used where there is room for the handle. */
export function SocialLinkList({ tone = "light" }: { tone?: "light" | "dark" }) {
  const label = tone === "dark" ? "text-ink-800" : "text-sand-200";
  const handle = tone === "dark" ? "text-ink-500" : "text-sand-400";
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-lg border border-sand-200/70 px-3 py-2 transition hover:border-clay-500/60"
          >
            <svg
              viewBox="0 0 24 24"
              className={`size-4 shrink-0 ${label}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {s.icon}
            </svg>
            <span className={`text-sm font-semibold ${label}`}>{s.name}</span>
            <span className={`ml-auto text-xs ${handle}`}>{s.handle}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
