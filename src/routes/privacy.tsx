import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { PolicyPage } from "~/components/policy-page";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy Notice — OLNGO",
      description:
        "How OLNGO will collect, use and keep personal data. The notice is being finalised; every section it must contain is marked here.",
    }),
  component: Privacy,
});

const sections = [
  {
    title: "Who we are",
    required:
      "registered name, registration numbers in Uganda and Malawi, registered address and the person responsible for data protection — all to be supplied by OLNGO",
  },
  {
    title: "What personal data we collect",
    required:
      "the data collected through the contact, sponsorship, donation and partnership enquiries on this site, and any data collected offline",
  },
  {
    title: "Why we use it and our lawful basis",
    required:
      "the purposes of each processing activity and the lawful basis relied on for it, as approved by OLNGO",
  },
  {
    title: "How long we keep it",
    required:
      "retention periods for enquiries, donor records, sponsorship records and financial records",
  },
  {
    title: "Who we share it with",
    required:
      "processors and providers used — hosting, email, payment, mobile money and cryptocurrency donation services — and the safeguards applied",
  },
  {
    title: "Cookies and analytics",
    required:
      "which cookies and analytics tools are used, what they record and how a visitor can refuse them",
  },
  {
    title: "Your rights",
    required:
      "the rights available to you and how to exercise them, in the terms OLNGO adopts",
  },
  {
    title: "How to raise a concern about your data",
    required:
      "the route for a data protection concern and who at OLNGO receives it",
  },
  {
    title: "Changes to this notice",
    required: "how and when the notice is updated, and the date of the last change",
  },
];

function Privacy() {
  return (
    <PolicyPage
      title="Privacy Notice"
      lead="This notice will set out what personal data OLNGO collects, why, how long it is kept and what you can ask us to do with it."
      status="The Privacy Notice is being finalised. Nothing below is the organisation's policy yet — each section is a labelled placeholder for wording OLNGO must supply and approve."
      sections={sections}
    />
  );
}
