import type { Metadata } from "next";
import { Experience } from "@/components/Experience";
import { en } from "@/content/en";

const siteUrl = "https://karolznojkiewicz.pl";

export const metadata: Metadata = {
  title: en.seo.title,
  description: en.seo.description,
  alternates: {
    canonical: "/en",
    languages: {
      pl: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["pl_PL"],
    url: `${siteUrl}/en`,
    siteName: "Karol Znojkiewicz",
    title: en.seo.title,
    description: en.seo.description,
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Karol Znojkiewicz — Systems, automation and AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: en.seo.title,
    description: en.seo.description,
    images: ["/brand/og-image.png"],
  },
};

export default function EnglishPage() {
  return <Experience locale="en" />;
}
