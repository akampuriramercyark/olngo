import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";
import { storyPhotos } from "~/lib/stories";

import { Photo } from "~/components/photo";
import {
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/stories")({
  head: () =>
    pageHead({
      path: "/stories",
      title: "Stories and news — OLNGO",
      description:
        "Stories, updates and announcements from OLNGO's work in Uganda and Malawi.",
    }),
  component: Stories,
});

type Story = {
  theme: string;
  title: string;
  attribution?: string;
  body: string[];
  shows: string[];
};

const stories: Story[] = [
  {
    theme: "Child protection and street-connected children",
    title: "The child who needed someone to notice",
    body: [
      "A boy of around twelve spends most of his days on the streets. His family circumstances have made it difficult for him to attend school consistently. He has become accustomed to being overlooked, and the idea of returning to a classroom feels increasingly distant.",
      "During a community outreach activity, an OLNGO team encounters him. Rather than immediately treating him as a problem to be solved, they take time to listen and understand his circumstances.",
      "Through appropriate referrals, family engagement where safe, and support accessing essential services, he begins to see possibilities beyond his immediate environment.",
      "His story is not simply about returning to school. It is about being recognised as a child with rights, potential, and a future.",
    ],
    shows: [
      "The belief that no child should be invisible.",
      "The importance of listening before intervening.",
      "Why child protection needs more than temporary assistance.",
      "The desire to give vulnerable children a safer path forward.",
    ],
  },
  {
    theme: "Girls' empowerment",
    title: "The girl who almost gave up on her ambitions",
    body: [
      "A teenage girl has ambitions of continuing her education and becoming financially independent. The pressures around her make those ambitions increasingly difficult to pursue.",
      "She faces limited resources, little mentorship, and social expectations that make it difficult to imagine a different future.",
      "Through a girls' empowerment initiative, she gains access to learning resources, mentorship, and practical skills development. She begins to understand that her circumstances do not have to define the limits of her ambitions.",
      "The change is not overnight. It comes through access, support, confidence, and opportunities to make informed decisions about her future.",
    ],
    shows: [
      "The importance of giving girls opportunities rather than making decisions for them.",
      "The connection between education, confidence, and independence.",
      "Why empowering girls can have an impact beyond the individual.",
      "The belief that girls deserve to participate in shaping their communities.",
    ],
  },
  {
    theme: "Poverty alleviation and community development",
    title: "A family looking for a way forward",
    body: [
      "In a rural community in Malawi, a family works hard, but unstable income and limited opportunities make it difficult to meet everyday needs.",
      "The parents want to provide for their children, but their options are limited. Occasional assistance helps them get through difficult periods, but it does not necessarily change the circumstances keeping them in poverty.",
      "An OLNGO community development initiative explores ways to connect the household with practical livelihood opportunities, skills development, and relevant support.",
      "Over time, the family begins exploring more stable ways to generate income and manage its resources.",
      "The most important part of this story is not that poverty disappears. It is that the family gains more opportunities and greater control over its future.",
    ],
    shows: [
      "Why poverty alleviation should go beyond distributing basic necessities.",
      "The importance of sustainable livelihood opportunities.",
      "Why communities should participate in identifying their own needs.",
      "The belief that people need opportunities, not just temporary relief.",
    ],
  },
  {
    theme: "How OLNGO began",
    title: "The idea that became something bigger",
    attribution: "Yohane Banda — Founder, OLNGO",
    body: [
      "Yohane Banda looks around and recognises that many people are facing challenges that cannot be solved by good intentions alone.",
      "He wants to contribute, but he begins asking a bigger question: what if making a difference could become something organised, consistent, and sustainable?",
      "That question becomes the starting point of a journey. Instead of viewing social impact as occasional acts of kindness, he begins imagining an organisation that can bring people together, mobilise resources, establish partnerships, and support communities over time.",
      "He realises that one person's desire to help can become a collective effort when supported by a clear mission and shared responsibility. This is where OLNGO's identity begins to take shape.",
    ],
    shows: [
      "The founder's original motivation.",
      "The transition from personal intention to organisational purpose.",
      "Why he chose to establish an NGO.",
      "The kind of legacy he hopes to create.",
    ],
  },
];

function ShowsList({ items }: { items: string[] }) {
  return (
    <div className="mt-6 rounded-xl border border-sand-200 bg-sand-50 p-5">
      <h4 className="text-sm font-semibold text-ink-900">
        What this story shows about OLNGO
      </h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2.5 text-sm leading-relaxed text-ink-700"
          >
            <span
              aria-hidden="true"
              className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Stories() {
  const [featured, ...rest] = stories;
  const featuredPhoto = storyPhotos[featured.title];

  return (
    <>
      <PageHero
        eyebrow="Stories and news"
        title="Stories and news"
        lead="Programme stories from OLNGO's work in Uganda and Malawi, told with children's identities protected."
      />

      <Section tone="white">
        <SectionHeading eyebrow="Featured story" title={featured.title} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
          {featuredPhoto ? (
            <Photo
              src={featuredPhoto.src}
              srcSet={featuredPhoto.srcSet}
              sizes="(min-width: 1024px) 42vw, 90vw"
              width={featuredPhoto.width}
              height={featuredPhoto.height}
              alt={featuredPhoto.alt}
              caption={featuredPhoto.caption}
              ratio={`${featuredPhoto.width} / ${featuredPhoto.height}`}
              priority
            />
          ) : null}
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
              {featured.theme}
            </p>
            <div className="mt-4 space-y-4">
              {featured.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-ink-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <ShowsList items={featured.shows} />
          </div>
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="More stories"
          title="Three more from our work"
          lead="Each story is told in full on this page. Children's names, schools, locations and case histories are never published."
        />
        <div className="mt-10 space-y-8">
          {rest.map((story) => {
            const photo = storyPhotos[story.title];
            return (
              <article
                key={story.title}
                className="grid gap-6 rounded-2xl border border-sand-200 bg-white p-5 shadow-[0_1px_2px_rgba(16,42,56,0.04)] sm:p-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10"
              >
                {photo ? (
                  <Photo
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    caption={photo.caption}
                    ratio={`${photo.width} / ${photo.height}`}
                  />
                ) : null}
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                    {story.theme}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink-950 sm:text-2xl">
                    {story.title}
                  </h3>
                  {story.attribution ? (
                    <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                      {story.attribution}
                    </p>
                  ) : null}
                  <div className="mt-4 space-y-4">
                    {story.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-base leading-relaxed text-ink-700"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <ShowsList items={story.shows} />
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support"
            title="Be part of the next story"
            lead="Sponsor a programme area, give to the work, or partner with us as an institution."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/sponsor" className={btn.onDark}>
              Become a sponsor
            </Link>
            <Link to="/donate" className={btn.onDarkOutline}>
              Donate
            </Link>
            <Link to="/contact" className={btn.onDarkOutline}>
              Contact us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
