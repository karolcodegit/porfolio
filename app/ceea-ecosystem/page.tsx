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
    type: "website",
    locale: "pl_PL",
    alternateLocale: ["en_GB"],
    url: `${siteUrl}/ceea-ecosystem`,
    siteName: "Karol Znojkiewicz",
    title: ceeaEcosystemPl.seo.title,
    description: ceeaEcosystemPl.seo.description,
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "CEEA Ecosystem — Karol Znojkiewicz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ceeaEcosystemPl.seo.title,
    description: ceeaEcosystemPl.seo.description,
    images: ["/brand/og-image.png"],
  },
};

export default function CeeaEcosystemPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Start", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Projekty", item: `${siteUrl}/#projekty` },
          { "@type": "ListItem", position: 3, name: "CEEA Ecosystem", item: `${siteUrl}/ceea-ecosystem` },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${siteUrl}/ceea-ecosystem#showcase`,
        name: "CEEA Digital Ecosystem",
        description: ceeaEcosystemPl.seo.description,
        inLanguage: ["pl", "en"],
        url: `${siteUrl}/ceea-ecosystem`,
        creator: { "@type": "Person", name: "Karol Znojkiewicz", url: siteUrl },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CeeaEcosystemExperience locale="pl" />
    </>
  );
}
