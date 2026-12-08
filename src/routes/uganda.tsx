import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { CountryPage } from "~/components/country-page";

export const Route = createFileRoute("/uganda")({
  head: () =>
    pageHead({
      path: "/uganda",
      title: "Uganda — OLNGO",
      description: "OLNGO's work in Uganda: child protection, empowerment of young girls, and poverty alleviation and community development.",
    }),
  component: () => <CountryPage country="Uganda" />,
});
