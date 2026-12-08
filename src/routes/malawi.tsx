import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { CountryPage } from "~/components/country-page";

export const Route = createFileRoute("/malawi")({
  head: () =>
    pageHead({
      path: "/malawi",
      title: "Malawi — OLNGO",
      description: "OLNGO's work in Malawi: child protection, empowerment of young girls, and poverty alleviation and community development.",
    }),
  component: () => <CountryPage country="Malawi" />,
});
