import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { Photo } from "~/components/photo";
import { ImpactStrip } from "~/components/impact-figures";
import { storyLinks, storyPhotos } from "~/lib/stories";
import {
  Card,
  Container,
  Eyebrow,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "OLNGO — Child protection, empowerment and poverty alleviation",
      description: "OLNGO works on child protection for street-connected children, the empowerment of young girls, and poverty alleviation in Uganda and Malawi.",
    }),
  component: Home,
});

const programs = [
  {
    title: "Child protection",
    body: "Work with street-connected children — protecting children at risk and supporting their safety, dignity and access to the services they need.",
    fact: "440 children reached through outreach across the two reporting years · 245 participations in Uganda and 165 in Malawi.",
  },
  {
    title: "Empowerment of young girls",
    body: "Support for young girls so they can stay in school, make their own choices and take up opportunities on their own terms.",
    fact: "300 girls in empowerment programmes across the two reporting years · 200 participations in Uganda and 150 in Malawi.",
  },
  {
    title: "Poverty alleviation and community development",
    body: "Work with households and communities to reduce poverty and build the local structures that keep progress going.",
    fact: "370 households supported across the two reporting years · 221 participations in Uganda and 159 in Malawi · 10 community initiatives completed.",
  },
];

function Home() {
  return (
    <>
      <section className="border-b border-sand-200 bg-sand-50">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Eyebrow>Uganda and Malawi</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-tight text-ink-950 sm:text-5xl lg:text-[3.75rem]">
              Protecting children. Empowering young girls. Reducing poverty.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              OLNGO works alongside street-connected children, young girls and
              their communities in Uganda and Malawi — through child
              protection, the empowerment of young girls, and poverty
              alleviation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/sponsor" className={btn.primary}>
                Become a sponsor
              </Link>
              <Link to="/donate" className={btn.secondary}>
                Donate
              </Link>
              <Link to="/programs" className={btn.quiet}>
                Our programs →
              </Link>
            </div>
          </div>
          <Photo
            priority
            src="/photos/class-group-with-staff-1080.jpg"
            srcSet="/photos/class-group-with-staff-640.jpg 640w, /photos/class-group-with-staff-1080.jpg 1080w"
            sizes="(min-width: 1024px) 44vw, 90vw"
            width={1080}
            height={604}
            ratio="16 / 10"
            alt="A group of children in blue school uniforms standing in rows in front of a school building, with two adults wearing OLNGO shirts."
            caption="A class group photographed with OLNGO staff."
            className="mx-auto w-full max-w-md lg:max-w-none"
          />
        </Container>
      </section>

      <section className="border-b border-sand-200 bg-white">
        <Container className="py-10 sm:py-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Eyebrow>Our impact</Eyebrow>
            <Link to="/impact" className={btn.quiet}>
              Our impact →
            </Link>
          </div>
          <ImpactStrip className="mt-6" />
        </Container>
      </section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Where we work"
            title="Two country operations, one organisation"
            lead="OLNGO runs programmes in Uganda and Malawi. Each country page describes the programme areas in that country; local detail is being supplied."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                to: "/uganda" as const,
                name: "Uganda",
                body: "Child protection, empowerment of young girls, and poverty alleviation in Uganda.",
                fact: "666 programme participations across two years · 3 campaigns, 2 completed · UGX 44.29M raised against a UGX 52M target.",
              },
              {
                to: "/malawi" as const,
                name: "Malawi",
                body: "Child protection, empowerment of young girls, and poverty alleviation in Malawi.",
                fact: "474 programme participations across two years · 3 campaigns, 2 completed · MWK 47.91M raised against a MWK 55M target.",
              },
            ].map((c) => (
              <Card key={c.name} className="flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {c.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {c.body}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-ink-500">
                    {c.fact}
                  </p>
                </div>
                <Link
                  to={c.to}
                  className="mt-6 inline-flex text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
                >
                  {c.name} →
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="What we do"
          title="Three areas of work"
          lead="The programme areas OLNGO works on, described in the organisation's own terms."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {programs.map((p, i) => (
            <Card key={p.title} className="flex flex-col">
              <span
                aria-hidden="true"
                className="font-display text-sm text-brand-600"
              >
                0{i + 1}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
                {p.body}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-ink-500">
                {p.fact}
              </p>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/programs" className={btn.quiet}>
            Read about our programs →
          </Link>
        </div>
      </Section>

      <Section tone="sand100">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Stories and news"
            title="From our work"
            lead="Programme stories, updates and announcements will be published here."
          />
          <Link to="/stories" className={btn.quiet}>
            All stories →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {storyLinks.slice(0, 3).map((story) => {
            const photo = storyPhotos[story.title];
            return (
              <article key={story.title}>
                {photo ? (
                  <Photo
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    caption={photo.caption}
                    ratio={`${photo.width} / ${photo.height}`}
                  />
                ) : null}
                <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                  {story.theme}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink-950">
                  {story.title}
                </h3>
                <Link
                  to="/stories"
                  className="mt-3 inline-flex text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
                >
                  Read the story →
                </Link>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support the work"
            title="There are three ways to stand with OLNGO"
            lead="Sponsor a programme, give to the work, or partner with us as an institution. Each route starts with a conversation — nothing is charged on this site."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/sponsor" className={btn.onDark}>
              Become a sponsor
            </Link>
            <Link to="/donate" className={btn.onDarkOutline}>
              Donate
            </Link>
            <Link to="/partner" className={btn.onDarkOutline}>
              Partner with us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
