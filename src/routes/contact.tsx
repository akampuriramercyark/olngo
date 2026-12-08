import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { InquiryForm } from "~/components/forms";
import { Placeholder } from "~/components/placeholder";
import { SocialLinkList } from "~/components/social-links";
import {
  Card,
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact — OLNGO",
      description: "How to contact OLNGO — general enquiries, sponsorship, partnerships, media and safeguarding concerns.",
    }),
  component: Contact,
});

const routes = [
  {
    title: "General enquiries",
    body: "Questions about OLNGO, its work in Uganda and Malawi, and this website.",
    to: "olngogm@gmail.com",
  },
  {
    title: "Sponsorship",
    body: "Sponsoring a programme area or a country programme.",
    to: "olngogm@gmail.com",
  },
  {
    title: "Partnerships",
    body: "Institutional funding, delivery partnerships and collaboration.",
    to: "olngogm@gmail.com",
  },
  {
    title: "Media and press",
    body: "Press enquiries, interviews and requests for information.",
    to: "olngogm@gmail.com",
  },
  {
    title: "Safeguarding concerns",
    body: "Reporting a concern about the safety or welfare of a child.",
    to: "olngogm@gmail.com · Safeguarding Officer, Abbey Muwanguzi",
  },
];

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact OLNGO"
        lead="Contact details for general enquiries, sponsorship, partnerships, media and safeguarding concerns."
      >
        <p className="text-sm leading-relaxed text-ink-500">
          Enquiries are answered by OLNGO's office team by email. Write to{" "}
          <a
            href="mailto:olngogm@gmail.com"
            className="font-semibold text-brand-700 underline decoration-2 underline-offset-2 hover:opacity-80"
          >
            olngogm@gmail.com
          </a>
          .
        </p>
      </PageHero>

      <Section tone="white">
        <SectionHeading
          eyebrow="How to reach us"
          title="Enquiry routes"
          lead="One address reaches the office team. Safeguarding concerns go straight to the Safeguarding Officer."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((r) => (
            <Card key={r.title} className="flex flex-col">
              <h3 className="text-lg font-semibold tracking-tight">
                {r.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                {r.body}
              </p>
              <a
                href="mailto:olngogm@gmail.com"
                className="mt-4 block break-words rounded-lg bg-sand-100 px-3 py-2 text-xs font-semibold leading-relaxed text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
              >
                {r.to}
              </a>
            </Card>
          ))}
          <Card className="flex flex-col justify-center bg-sand-100/70">
            <p className="text-sm leading-relaxed text-ink-600">
              Not sure which route fits?
            </p>
            <a
              href="#contact-form"
              className="mt-3 inline-flex text-sm font-semibold text-brand-700 underline decoration-brand-700/30 decoration-2 underline-offset-4 hover:decoration-brand-700"
            >
              Use the contact form →
            </a>
          </Card>
        </div>
      </Section>

      <Section tone="sand100">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Offices"
            title="Where OLNGO is based"
            lead="OLNGO works in Uganda and Malawi. Enquiries reach the office team by email."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-sand-200 bg-white p-5">
              <p className="text-sm font-semibold text-ink-800">Countries</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                OLNGO is registered in Uganda and Malawi. Street addresses for
                its offices are not published on this site.
              </p>
            </div>
            <div className="rounded-xl border border-sand-200 bg-white p-5">
              <p className="text-sm font-semibold text-ink-800">
                Who answers enquiries
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                OLNGO's office team, by email at{" "}
                <a
                  href="mailto:olngogm@gmail.com"
                  className="font-semibold text-brand-700 underline decoration-2 underline-offset-2 hover:opacity-80"
                >
                  olngogm@gmail.com
                </a>
                .
              </p>
            </div>
            <div className="rounded-xl border border-sand-200 bg-white p-5 sm:col-span-2">
              <p className="text-sm font-semibold text-ink-800">Follow OLNGO</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                OLNGO posts news, photographs and programme updates on social
                media. These are the organisation's official accounts.
              </p>
              <div className="mt-3">
                <SocialLinkList tone="dark" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white" id="contact-form">
        <div className="mx-auto max-w-3xl">
          <InquiryForm
            form="contact"
            title="Contact form"
            intro="Send OLNGO a message about its work, its programmes or this website."
            submitLabel="Send message"
            fields={[
              { name: "name", label: "Your name", required: true },
              { name: "email", label: "Email address", type: "email", required: true },
              {
                name: "topic",
                label: "What is your enquiry about?",
                type: "select",
                full: true,
                options: [
                  "General enquiry",
                  "Sponsorship",
                  "Partnerships",
                  "Media and press",
                  "Something else",
                ],
              },
              { name: "phone", label: "Phone number", type: "tel", hint: "Optional" },
              { name: "country", label: "Country you are based in" },
              {
                name: "message",
                label: "Your message",
                type: "textarea",
                full: true,
                required: true,
              },
            ]}
          />
          <p className="mt-4 text-sm leading-relaxed text-ink-600">
            Safeguarding concerns do not go through this form: email Abbey
            Muwanguzi, OLNGO's Safeguarding Officer, at{" "}
            <a
              href="mailto:olngogm@gmail.com"
              className="font-semibold text-brand-700 underline decoration-2 underline-offset-2 hover:opacity-80"
            >
              olngogm@gmail.com
            </a>
            .
          </p>
        </div>
      </Section>

      <Section tone="sand100">
        <div className="grid gap-6 lg:grid-cols-2">
          <Note title="Safeguarding concerns" tone="clay">
            If you are reporting a concern about the safety or welfare of a
            child, say so in your message and send it to{" "}
            <a
              href="mailto:olngogm@gmail.com"
              className="underline decoration-2 underline-offset-2 hover:opacity-80"
            >
              olngogm@gmail.com
            </a>
            . It goes to the Safeguarding Officer, Abbey Muwanguzi. The{" "}
            <Link to="/safeguarding" className="underline decoration-2 underline-offset-2 hover:opacity-80">
              Safeguarding Policy
            </Link>{" "}
            sets out how a concern is handled.
          </Note>
          <Note title="Complaints" tone="clay">
            If you have a complaint about OLNGO's work, or about the conduct of
            anyone acting for us, email{" "}
            <a
              href="mailto:olngogm@gmail.com"
              className="underline decoration-2 underline-offset-2 hover:opacity-80"
            >
              olngogm@gmail.com
            </a>{" "}
            and mark it “Complaint”. We will acknowledge it and tell you what
            happens next. A complaint that involves a child's safety is treated
            as a safeguarding concern.
          </Note>
        </div>
      </Section>

      <Section tone="ink" size="tight">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support"
            title="Give, sponsor or partner"
            lead="If you came here to support the work, these are the three routes."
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
