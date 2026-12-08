import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { InquiryForm } from "~/components/forms";
import { PageHero, Section } from "~/components/page";

export const Route = createFileRoute("/partner")({
  head: () =>
    pageHead({
      path: "/partner",
      title: "Partner with us — OLNGO",
      description:
        "Institutional partnership with OLNGO — funders, foundations, companies, implementing partners and agencies working in Uganda and Malawi.",
    }),
  component: Partner,
});

function Partner() {
  return (
    <>
      <PageHero
        eyebrow="Partner with us"
        title="Partner with us"
        lead="Institutional funders, foundations, companies, implementing partners and agencies — tell OLNGO what you have in mind."
      />

      <Section tone="white" id="partnership-enquiry">
        <div className="mx-auto max-w-3xl">
          <InquiryForm
            form="partner"
            title="Institutional partnership enquiry"
            intro="Tell OLNGO about your organisation and the partnership you have in mind. This is an enquiry form: it does not commit either side to anything."
            submitLabel="Send partnership enquiry"
            fields={[
              {
                name: "organisation",
                label: "Organisation name",
                required: true,
                full: true,
              },
              {
                name: "contactName",
                label: "Contact name",
                required: true,
                mapsTo: "name",
              },
              { name: "role", label: "Your role" },
              {
                name: "email",
                label: "Email address",
                type: "email",
                required: true,
              },
              { name: "phone", label: "Phone number", type: "tel" },
              {
                name: "orgType",
                label: "Organisation type",
                type: "select",
                options: [
                  "Institutional funder",
                  "Foundation or trust",
                  "Company",
                  "Implementing partner",
                  "Agency or government",
                  "Other",
                ],
              },
              {
                name: "interest",
                label: "Area of interest",
                type: "select",
                options: [
                  "Child protection",
                  "Empowerment of young girls",
                  "Poverty alleviation and community development",
                  "Uganda country programme",
                  "Malawi country programme",
                  "Organisation-wide",
                ],
              },
              {
                name: "message",
                label: "What would you like to discuss?",
                type: "textarea",
                full: true,
              },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
