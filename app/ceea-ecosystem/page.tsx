import type { Metadata } from "next";
import { CeeaEcosystemExperience } from "@/components/ceea-ecosystem/CeeaEcosystemExperience";
import { ceeaEcosystemPl } from "@/content";

const siteUrl = "https://karolznojkiewicz.pl";

export const metadata: Metadata = {
  title: ceeaEcosystemPl.seo.title,
  description: ceeaEcosystemPl.seo.description,
  alternates: {
    canonical: "/ceea-ecosystem",
    languages: {
      pl: "/ceea-ecosystem",
      en: "/en/ceea-ecosystem",
      "x-default": "/ceea-ecosystem",
    },
  },
  openGraph: {
    locale: "pl_PL",
    url: `${siteUrl}/ceea-ecosystem`,
    title: ceeaEcosystemPl.seo.title,
    description: ceeaEcosystemPl.seo.description,
  },
  twitter: {
    title: ceeaEcosystemPl.seo.title,
    description: ceeaEcosystemPl.seo.description,
  },
};

export default function CeeaEcosystemPage() {
  return <CeeaEcosystemExperience locale="pl" />;
}
