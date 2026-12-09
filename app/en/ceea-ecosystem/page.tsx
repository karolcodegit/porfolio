import type { Metadata } from "next";
import { CeeaEcosystemExperience } from "@/components/ceea-ecosystem/CeeaEcosystemExperience";
import { ceeaEcosystemEn } from "@/content";

const siteUrl = "https://karolznojkiewicz.pl";

export const metadata: Metadata = {
  title: ceeaEcosystemEn.seo.title,
  description: ceeaEcosystemEn.seo.description,
  alternates: {
    canonical: "/en/ceea-ecosystem",
    languages: {
      pl: "/ceea-ecosystem",
      en: "/en/ceea-ecosystem",
      "x-default": "/ceea-ecosystem",
    },
  },
  openGraph: {
    locale: "en_GB",
    url: `${siteUrl}/en/ceea-ecosystem`,
    title: ceeaEcosystemEn.seo.title,
    description: ceeaEcosystemEn.seo.description,
  },
  twitter: {
    title: ceeaEcosystemEn.seo.title,
    description: ceeaEcosystemEn.seo.description,
  },
};

export default function CeeaEcosystemEnglishPage() {
  return <CeeaEcosystemExperience locale="en" />;
}
