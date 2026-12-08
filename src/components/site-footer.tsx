import { Link } from "@tanstack/react-router";

import { Logo } from "./logo";
import { Container } from "./page";
import { SocialIconRow } from "./social-links";

const explore = [
  { to: "/about", label: "About OLNGO" },
  { to: "/programs", label: "Our programs" },
  { to: "/impact", label: "Our impact" },
  { to: "/campaigns", label: "Campaigns" },
  { to: "/stories", label: "Stories and news" },
  { to: "/gallery", label: "Gallery" },
] as const;

const countries = [
  { to: "/uganda", label: "Uganda" },
  { to: "/malawi", label: "Malawi" },
] as const;

const policies = [
  { to: "/privacy", label: "Privacy Notice" },
  { to: "/safeguarding", label: "Safeguarding Policy" },
] as const;

const support = [
  { to: "/sponsor", label: "Become a sponsor" },
  { to: "/donate", label: "Donate" },
  { to: "/partner", label: "Partner with us" },
  { to: "/contact", label: "Contact" },
] as const;

function Column({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ to: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-200">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="text-sm text-sand-200 transition hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink-950 text-sand-200">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" aria-label="OLNGO home">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-300">
              OLNGO works on child protection for street-connected children,
              the empowerment of young girls, and poverty alleviation in Uganda
              and Malawi.
            </p>
            <div className="mt-5 max-w-sm rounded-lg border border-sand-50/20 px-3.5 py-3 text-xs leading-relaxed text-sand-300">
              <p className="font-semibold text-sand-200">
                Registered in Uganda and Malawi
              </p>
              <p className="mt-1.5">
                Enquiries:{" "}
                <a
                  href="mailto:olngogm@gmail.com"
                  className="underline decoration-2 underline-offset-2 hover:opacity-80"
                >
                  olngogm@gmail.com
                </a>
              </p>
            </div>

            <div className="mt-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-200">
                Follow OLNGO
              </p>
              <SocialIconRow className="mt-3" />
            </div>
          </div>

          <Column title="Explore" links={explore} />
          <Column title="Where we work" links={countries} />
          <Column title="Support us" links={support} />
          <Column title="Policies" links={policies} />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-sand-50/15 pt-6 text-xs text-sand-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OLNGO. All rights reserved.</p>
          <p className="max-w-md sm:text-right">
            Photographs of children appear on this site only where documented
            informed consent is held, with no names, ages or locations, and with
            embedded metadata removed.
          </p>
        </div>
      </Container>
    </footer>
  );
}
