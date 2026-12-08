import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { Photo } from "~/components/photo";
import {
  communityEducation,
  communityPhotos,
  foodParcels,
  healthDriveGift,
  marketGarden,
  streetScene,
  vaccinationDrops,
} from "~/lib/photos";
import {
  Card,
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/programs")({
  head: () =>
    pageHead({
      path: "/programs",
      title: "Our programs — OLNGO",
      description: "OLNGO's three programme areas: child protection, empowerment of young girls, and poverty alleviation and community development.",
    }),
  component: Programs,
});

const areas = [
  {
    slug: "child-protection",
    title: "Child protection",
    lead: "Protecting street-connected children and children at risk.",
    body: "OLNGO works on child protection for street-connected children. This programme area covers the safety, dignity and rights of children who are living or working on the street, and the support they need to move toward a stable and protected life.",
    photo: streetScene,
    serves:
      "Children living or working on the street, and children identified as at risk through OLNGO's community outreach. A child counts as reached only where there is one documented, meaningful interaction — a child seen in a crowd does not count.",
    does: "Community outreach and engagement with children where they are; protection support and referral to appropriate services; food and essential supplies where needed; psychosocial support; and support to return to family or to education where that is safe and appropriate. Two campaigns sit under this area: Back to School, Back to Hope in Uganda, completed, and Every Child Deserves a Safe Place in Uganda, ongoing.",
    where:
      "Uganda and Malawi. OLNGO has not supplied the districts or sites it works in, so none are listed.",
    results:
      "Two-year programme participations: Uganda 245 — 100 in Year 1, 145 in Year 2; Malawi 165 — 65 and 100. Campaign results: 120 children supported through Back to School, Back to Hope; 76 children reached so far through Every Child Deserves a Safe Place.",
  },
  {
    slug: "young-girls",
    title: "Empowerment of young girls",
    lead: "Supporting young girls to make their own choices.",
    body: "OLNGO works on the empowerment of young girls. This programme area focuses on the opportunities, confidence and support that allow girls to stay in school, protect themselves and shape their own futures.",
    photo: communityEducation,
    serves:
      "Girls taking part in a structured programme. A girl counts once for reach within a programme, and girls completing structured skills training are counted separately from those who attend.",
    does: "Learning resources, mentorship, practical skills development, and support to stay in and return to school — with girls making the decisions about their own futures. Two campaigns sit under this area: Her Future, Her Choice in Uganda, completed, and The Power to Become in Malawi, ongoing.",
    where:
      "Uganda and Malawi. OLNGO has not supplied the districts or sites it works in, so none are listed.",
    results:
      "Two-year programme participations: Uganda 200 — 80 in Year 1, 120 in Year 2; Malawi 150 — 55 and 95. Campaign results: 85 girls participated in Her Future, Her Choice; 68 girls so far in The Power to Become.",
  },
  {
    slug: "poverty-alleviation",
    title: "Poverty alleviation and community development",
    lead: "Working with households and communities to reduce poverty.",
    body: "OLNGO works on poverty alleviation and community development. This programme area addresses the household and community conditions that push children onto the street and hold families back.",
    photo: marketGarden,
    serves:
      "Households receiving livelihood or community support. A household receiving several interventions is counted once for reach.",
    does: "Food assistance and essential household supplies; practical skills training and livelihood support; and community development initiatives delivered with local community structures. Two campaigns sit under this area: A Meal, A Moment of Hope in Malawi, completed, and Skills Into Livelihoods in Malawi, completed.",
    where:
      "Uganda and Malawi. OLNGO has not supplied the districts or sites it works in, so none are listed.",
    results:
      "Two-year programme participations: Uganda 221 — 90 in Year 1, 131 in Year 2; Malawi 159 — 60 and 99. Campaign results: 110 households supported through A Meal, A Moment of Hope; 65 participants supported through Skills Into Livelihoods. 10 community initiatives were completed across the two years.",
  },
];

function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Our programs"
        title="What we do"
        lead="Three programme areas: child protection for street-connected children, the empowerment of young girls, and poverty alleviation and community development — in Uganda and Malawi."
      >
        <Note title="How these figures are counted." tone="brand">
          Programme participations are not people: each time someone takes part
          in a programme it is counted, so one person can appear more than once.
          The division between Uganda and Malawi follows OLNGO's allocation,
          roughly 60% Uganda and 40% Malawi, rather than separately counted
          country totals.
        </Note>
      </PageHero>

      {areas.map((area, i) => (
        <Section
          key={area.slug}
          id={area.slug}
          tone={i % 2 === 0 ? "white" : "sand100"}
        >
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 === 0 ? "" : "lg:order-2"}>
              <p className="font-display text-sm text-brand-600">
                0{i + 1}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {area.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-600">
                {area.lead}
              </p>
              <p className="mt-4 leading-relaxed text-ink-700">{area.body}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Card>
                  <h3 className="text-sm font-semibold text-ink-900">
                    Who this programme serves
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {area.serves}
                  </p>
                </Card>
                <Card>
                  <h3 className="text-sm font-semibold text-ink-900">
                    What the programme does
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {area.does}
                  </p>
                </Card>
                <Card>
                  <h3 className="text-sm font-semibold text-ink-900">
                    Where it runs
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {area.where}
                  </p>
                </Card>
                <Card>
                  <h3 className="text-sm font-semibold text-ink-900">
                    Results and evidence
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {area.results}
                  </p>
                </Card>
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link to="/donate" className={btn.quiet}>
                  Support this programme →
                </Link>
                <Link to="/sponsor" className={btn.quiet}>
                  Sponsor this programme →
                </Link>
              </div>
            </div>
            <Photo
              src={area.photo.src}
              srcSet={area.photo.srcSet}
              sizes="(min-width: 1024px) 45vw, 90vw"
              width={area.photo.width}
              height={area.photo.height}
              ratio="4 / 3"
              alt={area.photo.alt}
              caption={area.photo.caption}
              className={i % 2 === 0 ? "" : "lg:order-1"}
            />
          </div>
        </Section>
      ))}

      <Section tone="sand100">
        <SectionHeading
          eyebrow="Programme activity"
          title="The work in pictures"
          lead="Photographs from OLNGO's programme activity, captioned to describe only what is visible in each frame."
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">
              Community health
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              A vaccination drive, and a health worker giving oral drops to a
              baby.
            </p>
            <div className="mt-6 space-y-8">
              {[healthDriveGift, vaccinationDrops].map((p) => (
                <Photo
                  key={p.src}
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  width={p.width}
                  height={p.height}
                  ratio={`${p.width} / ${p.height}`}
                  alt={p.alt}
                  caption={p.caption}
                />
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">
              Food security
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Food parcels prepared for distribution, and women tending a
              vegetable field.
            </p>
            <div className="mt-6 space-y-8">
              {[foodParcels, marketGarden].map((p) => (
                <Photo
                  key={p.src}
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  width={p.width}
                  height={p.height}
                  ratio={`${p.width} / ${p.height}`}
                  alt={p.alt}
                  caption={p.caption}
                />
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold tracking-tight">
              Community development
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Community gatherings, a register being completed, and a community
              education session held under a tree.
            </p>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {communityPhotos.map((p) => (
                <Photo
                  key={p.src}
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes="(min-width: 640px) 45vw, 90vw"
                  width={p.width}
                  height={p.height}
                  ratio={`${p.width} / ${p.height}`}
                  alt={p.alt}
                  caption={p.caption}
                />
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Safeguarding"
            title="Children's safety comes before our communications"
            lead="Safeguarding governs what OLNGO publishes, not only how it works."
          />
          <div className="space-y-4">
            <Note title="Reporting a concern">
              Safeguarding concerns go to OLNGO's Safeguarding Officer, Abbey
              Muwanguzi, at{" "}
              <a
                href="mailto:olngogm@gmail.com"
                className="font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
              >
                olngogm@gmail.com
              </a>
              . The full policy, including the seven-step handling process, is on
              the{" "}
              <Link
                to="/safeguarding"
                className="font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
              >
                Safeguarding Policy
              </Link>{" "}
              page.
            </Note>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support"
            title="Fund a programme area"
            lead="Programme-specific giving, sponsorship and institutional partnership each start with a conversation."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/donate" className={btn.onDark}>
              Donate
            </Link>
            <Link to="/sponsor" className={btn.onDarkOutline}>
              Become a sponsor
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
