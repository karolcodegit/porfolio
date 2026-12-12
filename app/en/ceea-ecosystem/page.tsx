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
    type: "website",
    locale: "en_GB",
    alternateLocale: ["pl_PL"],
    url: `${siteUrl}/en/ceea-ecosystem`,
    siteName: "Karol Znojkiewicz",
    title: ceeaEcosystemEn.seo.title,
    description: ceeaEcosystemEn.seo.description,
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
    title: ceeaEcosystemEn.seo.title,
    description: ceeaEcosystemEn.seo.description,
    images: ["/brand/og-image.png"],
  },
};

export default function CeeaEcosystemEnglishPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/en` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/en#projects` },
          { "@type": "ListItem", position: 3, name: "CEEA Ecosystem", item: `${siteUrl}/en/ceea-ecosystem` },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${siteUrl}/en/ceea-ecosystem#showcase`,
        name: "CEEA Digital Ecosystem",
        description: ceeaEcosystemEn.seo.description,
        inLanguage: ["pl", "en"],
        url: `${siteUrl}/en/ceea-ecosystem`,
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
      <CeeaEcosystemExperience locale="en" />
    </>
  );
}
