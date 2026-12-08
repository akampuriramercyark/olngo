/**
 * Programme photographs supplied by OLNGO.
 *
 * Each file is re-encoded to WebP with all embedded metadata (GPS, device,
 * timestamp) stripped before it is served. Width and height are the intrinsic
 * dimensions of `src`, declared so the page does not shift as the image loads.
 *
 * Captions and alt text describe only what is visible in the frame: no country,
 * town, date, name, age or number of people, and no claim about outcomes.
 */
export type ProgrammePhoto = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const healthDriveGift: ProgrammePhoto = {
  src: "/photos/health-drive-gift-1080.webp",
  srcSet:
    "/photos/health-drive-gift-640.webp 640w, /photos/health-drive-gift-1080.webp 1080w",
  width: 1080,
  height: 666,
  alt: "Two OLNGO staff in black branded polo shirts holding a wrapped gift in front of an OLNGO banner reading “Community Health Program and Vaccination Drive”.",
  caption:
    "OLNGO staff at a community health and vaccination drive. The banner's strapline reads “Healthy People, Strong Communities”.",
};

export const vaccinationDrops: ProgrammePhoto = {
  src: "/photos/vaccination-drops-1080.webp",
  srcSet:
    "/photos/vaccination-drops-640.webp 640w, /photos/vaccination-drops-1080.webp 1080w",
  width: 1080,
  height: 692,
  alt: "Close-up of a health worker's hands giving oral drops to a baby held in an adult's arms; the baby's face is turned away from the camera.",
  caption: "A health worker giving oral drops to a baby.",
};

export const foodParcels: ProgrammePhoto = {
  src: "/photos/food-parcels-810.webp",
  srcSet:
    "/photos/food-parcels-540.webp 540w, /photos/food-parcels-810.webp 810w",
  width: 810,
  height: 1080,
  alt: "Two OLNGO staff wearing hijabs and black OLNGO polo shirts, standing behind white OLNGO-branded food parcels.",
  caption: "Food parcels prepared for distribution.",
};

export const marketGarden: ProgrammePhoto = {
  src: "/photos/market-garden-828.webp",
  srcSet:
    "/photos/market-garden-640.webp 640w, /photos/market-garden-828.webp 828w",
  width: 828,
  height: 556,
  alt: "Several women crouching among leafy vegetable plants in a field, one looking towards the camera.",
  caption: "Women tending a vegetable field.",
};

/**
 * Street-scene photograph supplied by OLNGO. The child's face is pixelated
 * irreversibly before the file is served, and the caption names no child, no
 * place and no case detail.
 */
export const streetScene: ProgrammePhoto = {
  src: "/photos/street-scene-828.webp",
  srcSet:
    "/photos/street-scene-640.webp 640w, /photos/street-scene-828.webp 828w",
  width: 828,
  height: 554,
  alt: "Two adults crouching and speaking with a young child outdoors beside a road; the child's face is covered by a pixelated block.",
  caption:
    "An OLNGO community outreach encounter. The child's face is pixelated to protect their identity.",
};

/**
 * Community-level scenes supplied by OLNGO. Adult community members at
 * gatherings, a register being completed, and a community education session.
 * None of the captions names a country, town, date, language or number.
 */
export const communityRegister: ProgrammePhoto = {
  src: "/photos/community-register-828.webp",
  srcSet:
    "/photos/community-register-640.webp 640w, /photos/community-register-828.webp 828w",
  width: 828,
  height: 594,
  alt: "A crowd of women standing outdoors in patterned dresses beside a brick wall, with two women seated in front writing on sheets of paper.",
  caption: "Women writing in a paper register at an outdoor community gathering.",
};

export const communityGroup: ProgrammePhoto = {
  src: "/photos/community-group-828.webp",
  srcSet:
    "/photos/community-group-640.webp 640w, /photos/community-group-828.webp 828w",
  width: 828,
  height: 560,
  alt: "Women seated close together outdoors in a group, one wearing a pink head-wrap and smiling towards the camera.",
  caption: "Women seated together at a community gathering.",
};

export const communityEducation: ProgrammePhoto = {
  src: "/photos/community-education-828.webp",
  srcSet:
    "/photos/community-education-640.webp 640w, /photos/community-education-828.webp 828w",
  width: 828,
  height: 580,
  alt: "A woman standing beneath a tree holding up a hand-drawn flipchart, addressing women seated on mats in front of her.",
  caption:
    "A community education session under a tree, with a facilitator presenting a hand-drawn flipchart.",
};

export const communitySpeaker: ProgrammePhoto = {
  src: "/photos/community-speaker-828.webp",
  srcSet:
    "/photos/community-speaker-640.webp 640w, /photos/community-speaker-828.webp 828w",
  width: 828,
  height: 550,
  alt: "A woman in a green patterned dress speaking with one hand raised, other women seated behind her and listening.",
  caption:
    "A woman speaking during a community meeting, with other participants listening behind her.",
};

/**
 * Household scene supplied by OLNGO. It includes a child, so it appears in the
 * Gallery only and never inside a programme section. The caption describes only
 * what is visible: no name, no location, and nothing implying a case or a
 * sponsorship link.
 */
export const communityHousehold: ProgrammePhoto = {
  src: "/photos/community-household-828.webp",
  srcSet:
    "/photos/community-household-640.webp 640w, /photos/community-household-828.webp 828w",
  width: 828,
  height: 568,
  alt: "A man crouching to hand papers to a woman and a young girl seated outside a thatched home, with a bowl of green vegetables beside them.",
  caption:
    "Papers being handed over outside a thatched home, with a bowl of green vegetables beside the family.",
};

/** The community-level photographs used in the programme sections. */
export const communityPhotos: ProgrammePhoto[] = [
  communityRegister,
  communityGroup,
  communityEducation,
  communitySpeaker,
];

/** The gallery's programme photographs, in display order. */
export const programmePhotos: ProgrammePhoto[] = [
  healthDriveGift,
  vaccinationDrops,
  foodParcels,
  marketGarden,
  communityRegister,
  communityGroup,
  communityEducation,
  communitySpeaker,
  communityHousehold,
];
