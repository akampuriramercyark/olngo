/**
 * OLNGO's leadership team, as the owner gives it.
 *
 * Photographs are the files the owner supplied and instructed be used on the
 * demo site (see `data/owner-confirmations.md`, 2026-11-24). They are served
 * exactly as supplied — no cropping, no filters, no background removal — with
 * all embedded metadata stripped beforehand. Width and height are the intrinsic
 * dimensions of `src`, declared so the card does not shift as the image loads.
 *
 * Two of the three files originated elsewhere (a stock photo site and a news
 * article) and are not verified portraits of these people. They must be replaced
 * with genuine photographs before the site is presented as OLNGO's public website.
 *
 * Yohane Banda, the Founder, has no entry here: his portrait sits beside the
 * founding story on /about and on /stories (`founderPhoto` in `~/lib/stories`).
 */
export type TeamMember = {
  name: string;
  title: string;
  photo: {
    src: string;
    srcSet?: string;
    width: number;
    height: number;
    alt: string;
  };
};

export const leadership: TeamMember[] = [
  {
    name: "Aisha Mussa",
    title: "Deputy Executive Director",
    photo: {
      src: "/photos/staff-aisha-mussa-736.webp",
      srcSet:
        "/photos/staff-aisha-mussa-480.webp 480w, /photos/staff-aisha-mussa-736.webp 736w",
      width: 736,
      height: 920,
      alt: "Portrait of Aisha Mussa.",
    },
  },
  {
    name: "Kiganda Paul",
    title: "Programmes Director",
    photo: {
      src: "/photos/staff-kiganda-paul-493.webp",
      width: 493,
      height: 740,
      alt: "Portrait of Kiganda Paul.",
    },
  },
  {
    name: "Chisomo Kamanga",
    title: "Country Director",
    photo: {
      src: "/photos/staff-chisomo-kamanga-736.webp",
      srcSet:
        "/photos/staff-chisomo-kamanga-480.webp 480w, /photos/staff-chisomo-kamanga-736.webp 736w",
      width: 736,
      height: 981,
      alt: "Portrait of Chisomo Kamanga.",
    },
  },
];
