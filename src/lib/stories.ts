/**
 * The four stories published in full on /stories, referenced from /impact and
 * the two country pages.
 *
 * Only the third story states a country (a rural community in Malawi). The
 * other three state no country, so none of them may be attributed to Uganda or
 * Malawi anywhere on the site.
 */
export type StoryLink = {
  theme: string;
  title: string;
};

/**
 * The photograph published above each story, keyed by the story's title.
 *
 * The files are the three photographs supplied inside OLNGO's impact-stories
 * PDF, re-encoded to WebP with all embedded metadata (GPS, device, timestamp)
 * stripped. Width and height are the intrinsic dimensions of `src`, declared so
 * the page does not shift as the image loads.
 *
 * Story 1's photograph carries a pixelated block over the child's face. That is
 * deliberate and permanent: the file is published exactly as supplied and must
 * never be re-cropped, brightened or "restored".
 *
 * Alt text and captions describe only what is visible: no country, date, name,
 * age or claim about outcomes.
 *
 * The fourth story is the founder's own account, so its photograph is the
 * portrait he supplied of himself (see `founderPhoto`). He is an adult speaking
 * publicly as OLNGO's founder: the portrait needs no consent line and names him,
 * which the child-protection policy does not restrict.
 */
export type StoryPhoto = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/**
 * The founder's portrait, supplied by OLNGO on 24 November 2026 and published
 * exactly as processed: the social-media badge in the corner was cropped off and
 * all embedded metadata stripped. Do not re-crop or brighten it.
 *
 * Used beside the founding story on /about and as the fourth story's photograph
 * on /stories.
 */
export const founderPhoto: StoryPhoto = {
  src: "/photos/founder-yohane-banda-736.webp",
  srcSet:
    "/photos/founder-yohane-banda-480.webp 480w, /photos/founder-yohane-banda-736.webp 736w",
  width: 736,
  height: 880,
  alt: "Yohane Banda, OLNGO's founder, photographed outdoors against a hillside landscape.",
  caption: "Yohane Banda, Founder, OLNGO.",
};

export const storyPhotos: Record<string, StoryPhoto> = {
  "The child who needed someone to notice": {
    src: "/photos/story-child-protection-828.webp",
    srcSet:
      "/photos/story-child-protection-640.webp 640w, /photos/story-child-protection-828.webp 828w",
    width: 828,
    height: 430,
    alt: "A boy in a yellow shirt sitting on a low wall beside a road, his face covered by a pixelated block.",
    caption: "The child's face is pixelated to protect their identity.",
  },
  "The girl who almost gave up on her ambitions": {
    src: "/photos/story-girls-empowerment-828.webp",
    srcSet:
      "/photos/story-girls-empowerment-640.webp 640w, /photos/story-girls-empowerment-828.webp 828w",
    width: 828,
    height: 567,
    alt: "A young woman writing in an exercise book beside a stack of books, indoors.",
    caption: "A learner at work.",
  },
  "A family looking for a way forward": {
    src: "/photos/story-education-828.webp",
    srcSet:
      "/photos/story-education-640.webp 640w, /photos/story-education-828.webp 828w",
    width: 828,
    height: 469,
    alt: "Children carrying backpacks walking away along a dirt road, two of them looking back towards the camera.",
    caption: "Children walking along a dirt road.",
  },
  "The idea that became something bigger": founderPhoto,
};

export const storyLinks: StoryLink[] = [
  {
    theme: "Child protection and street-connected children",
    title: "The child who needed someone to notice",
  },
  {
    theme: "Girls' empowerment",
    title: "The girl who almost gave up on her ambitions",
  },
  {
    theme: "Poverty alleviation and community development",
    title: "A family looking for a way forward",
  },
  {
    theme: "How OLNGO began",
    title: "The idea that became something bigger",
  },
];
