import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { Photo } from "~/components/photo";
import { founderPhoto } from "~/lib/stories";
import { leadership } from "~/lib/team";
import { Logo } from "~/components/logo";
import {
  Card,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About OLNGO",
      description: "Who OLNGO is, what the organisation stands for, and how it is governed — in the organisation's own words.",
    }),
  component: About,
});

const mission =
  "To uplift vulnerable communities by protecting children, empowering girls, and creating opportunities for individuals and families to overcome poverty and build better futures.";

const vision =
  "A world where every child is safe, every girl has the opportunity to thrive, and every community has the resources and opportunities to live with dignity and hope.";

const values = [
  {
    name: "Compassion",
    body: "We lead with empathy, kindness, and genuine care for people facing vulnerability, hardship, and exclusion.",
  },
  {
    name: "Dignity",
    body: "We believe every human being deserves respect, protection, equal opportunity, and the freedom to live with dignity regardless of their circumstances.",
  },
  {
    name: "Empowerment",
    body: "We create opportunities, build capacity, and equip individuals and communities with the tools and support to shape their own futures.",
  },
];

// Names, titles and photographs come from `~/lib/team`. Yohane Banda, the
// Founder, has no card here: his portrait sits beside the founding story above.

const foundingStory = [
  "Yohane Banda looks around and recognises that many people are facing challenges that cannot be solved by good intentions alone.",
  "He wants to contribute, but he begins asking a bigger question: what if making a difference could become something organised, consistent, and sustainable?",
  "That question becomes the starting point of a journey. Instead of viewing social impact as occasional acts of kindness, he begins imagining an organisation that can bring people together, mobilise resources, establish partnerships, and support communities over time.",
  "He realises that one person's desire to help can become a collective effort when supported by a clear mission and shared responsibility. This is where OLNGO's identity begins to take shape.",
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Who we are"
        lead="OLNGO works on child protection for street-connected children, the empowerment of young girls, and poverty alleviation in Uganda and Malawi. This page sets out the organisation's identity, values and governance."
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
          <Logo size={104} />
          <div className="max-w-sm border-l-2 border-clay-500/60 pl-5">
            <p className="text-sm leading-relaxed text-ink-600">
              The emblem carries the two flags, Malawi and Uganda, under the
              line “Partnership for Humanity”, the five pillars of the work, and
              “Together we care, together we change lives.”
            </p>
          </div>
        </div>
        <p className="mt-7 text-sm leading-relaxed text-ink-500">
          The mission, vision and values below are OLNGO's own words.
        </p>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold tracking-tight">
              Our mission
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              {mission}
            </p>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold tracking-tight">
              Our vision
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              {vision}
            </p>
          </Card>
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Core values"
          title="What we hold ourselves to"
          lead="The principles that guide OLNGO's work, in the organisation's own words."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Card key={v.name}>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                Value {i + 1}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                {v.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                {v.body}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Photo
            src={founderPhoto.src}
            srcSet={founderPhoto.srcSet}
            sizes="(min-width: 1024px) 40vw, 90vw"
            width={founderPhoto.width}
            height={founderPhoto.height}
            alt={founderPhoto.alt}
            caption={founderPhoto.caption}
            ratio={`${founderPhoto.width} / ${founderPhoto.height}`}
          />
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="How OLNGO began"
              lead="Yohane Banda, OLNGO's founder, on how a personal intention became an organisation."
            />
            <div className="mt-6 space-y-4">
              {foundingStory.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-ink-700">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
              Yohane Banda — Founder, OLNGO
            </p>
          </div>
        </div>
      </Section>

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Our team"
          title="Leadership"
          lead="OLNGO's leadership team. Roles are listed as OLNGO describes them."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((person) => (
            <Card key={person.name}>
              <Photo
                src={person.photo.src}
                srcSet={person.photo.srcSet}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                width={person.photo.width}
                height={person.photo.height}
                alt={person.photo.alt}
                ratio={`${person.photo.width} / ${person.photo.height}`}
              />
              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                {person.name}
              </h3>
              <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                {person.title}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Where we work"
            title="Uganda and Malawi"
            lead="Two country operations, one organisation. Each country page describes the programme areas in that country."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/uganda" className={btn.onDark}>
              Uganda
            </Link>
            <Link to="/malawi" className={btn.onDarkOutline}>
              Malawi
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
