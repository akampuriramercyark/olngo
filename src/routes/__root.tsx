import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { btn, Container } from "~/components/page";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "~/lib/seo";

const defaultTitle = "OLNGO — Child protection, empowerment and poverty alleviation";
const defaultDescription =
  "OLNGO works on child protection for street-connected children, the empowerment of young girls, and poverty alleviation in Uganda and Malawi.";

const ogImage = `${SITE_URL}${OG_IMAGE.path}`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: defaultTitle },
      { name: "description", content: defaultDescription },
      { name: "theme-color", content: "#0b0b0b" },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_GB" },
      { property: "og:title", content: defaultTitle },
      { property: "og:description", content: defaultDescription },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: ogImage },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: String(OG_IMAGE.width) },
      { property: "og:image:height", content: String(OG_IMAGE.height) },
      { property: "og:image:alt", content: OG_IMAGE.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: defaultTitle },
      { name: "twitter:description", content: defaultDescription },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: OG_IMAGE.alt },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/brand/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "64x64", href: "/brand/favicon-64.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/brand/apple-touch-icon.png" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  notFoundComponent: NotFound,
  component: RootComponent,
});

const notFoundLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About OLNGO" },
  { to: "/programs", label: "Programs" },
  { to: "/impact", label: "Impact" },
  { to: "/gallery", label: "Gallery" },
  { to: "/donate", label: "Donate" },
  { to: "/contact", label: "Contact" },
] as const;

function NotFound() {
  return (
    <section className="border-b border-sand-200 bg-sand-50">
      <Container className="py-20 sm:py-28">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-600">
          The page you were looking for does not exist, or it has moved. Every
          section of this site is listed below.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {notFoundLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="inline-flex rounded-full border border-ink-900/20 bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:border-ink-900/40 hover:bg-sand-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link to="/" className={btn.primary}>
            Back to the home page
          </Link>
        </div>
      </Container>
    </section>
  );
}

function RootComponent() {
  return (
    <RootDocument>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
