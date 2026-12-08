/**
 * Shared page metadata.
 *
 * One place decides the site's absolute address, the social preview image and
 * the shape of every page's head. Each route calls `pageHead()` so that every
 * page carries its own title, description, Open Graph and Twitter card tags and
 * a canonical URL.
 *
 * SITE_URL is the address the site is actually served from today. When the
 * domain (olnngo.org is the recommended one) is bought and pointed at the site,
 * change this single constant and every canonical URL and preview link follows.
 */
export const SITE_URL = "https://80b178aad3dd8c4396944572a877de8f.cto.site";

export const SITE_NAME = "OLNGO";

export const OG_IMAGE = {
  path: "/brand/og-image.png",
  width: 1200,
  height: 630,
  alt: "The OLNGO emblem: a circular badge in green, gold, red and black.",
};

export function pageHead({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}${OG_IMAGE.path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_GB" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: String(OG_IMAGE.width) },
      { property: "og:image:height", content: String(OG_IMAGE.height) },
      { property: "og:image:alt", content: OG_IMAGE.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: OG_IMAGE.alt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
