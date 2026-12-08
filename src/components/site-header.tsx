import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { Logo } from "./logo";
import { Container } from "./page";

const primary = [
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/uganda", label: "Uganda" },
  { to: "/malawi", label: "Malawi" },
  { to: "/impact", label: "Impact" },
  { to: "/campaigns", label: "Campaigns" },
  { to: "/stories", label: "Stories" },
  { to: "/gallery", label: "Gallery" },
] as const;

const secondary = [
  { to: "/sponsor", label: "Become a sponsor" },
  { to: "/partner", label: "Partner with us" },
  { to: "/contact", label: "Contact" },
] as const;

const allMobile = [
  { to: "/", label: "Home" },
  ...primary,
  ...secondary,
  { to: "/donate", label: "Donate" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200 bg-sand-50/95 backdrop-blur">
      {/* Emblem rule — green, gold and red, carried as a single hairline. */}
      <div
        aria-hidden="true"
        className="h-[3px] bg-[linear-gradient(90deg,var(--color-brand-600)_0%,var(--color-brand-600)_42%,var(--color-clay-500)_42%,var(--color-clay-500)_76%,var(--color-crimson-500)_76%,var(--color-crimson-500)_100%)]"
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-ink-950 focus:px-3 focus:py-2 focus:text-sm focus:text-sand-50"
      >
        Skip to content
      </a>

      {/* Utility strip — carries the three engagement routes on wider screens. */}
      <div className="hidden border-b border-ink-900/10 bg-ink-950 text-sand-200 sm:block">
        <Container className="flex items-center justify-between gap-6 py-2 text-[0.72rem]">
          <p className="tracking-wide text-sand-300">
            Child protection · Empowerment of young girls · Poverty alleviation
            · Uganda &amp; Malawi
          </p>
          <nav aria-label="Secondary" className="flex items-center gap-5">
            {secondary.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-medium text-sand-200 transition hover:text-white"
                activeProps={{ className: "text-white underline" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>

      <Container className="flex items-center justify-between gap-6 py-3.5">
        <Link to="/" aria-label="OLNGO home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {primary.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-sm font-medium transition hover:text-brand-700 ${
                isActive(item.to) ? "text-brand-700" : "text-ink-700"
              }`}
              aria-current={isActive(item.to) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/donate"
            className="hidden rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:inline-flex"
          >
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex items-center gap-2 rounded-full border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 lg:hidden"
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true" className="text-xs">
              {open ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[70vh] overflow-y-auto border-t border-sand-200 bg-sand-50 lg:hidden"
        >
          <Container className="py-4">
            <ul className="grid gap-1 sm:grid-cols-2">
              {allMobile.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`block rounded-lg px-3 py-2.5 text-[0.95rem] font-medium ${
                      isActive(item.to)
                        ? "bg-brand-50 text-brand-700"
                        : "text-ink-800 hover:bg-sand-100"
                    }`}
                    aria-current={isActive(item.to) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
