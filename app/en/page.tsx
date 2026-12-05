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
    locale: "en_GB",
    url: `${siteUrl}/en`,
    title: en.seo.title,
    description: en.seo.description,
  },
  twitter: {
    title: en.seo.title,
    description: en.seo.description,
  },
};

export default function EnglishPage() {
  return <Experience locale="en" />;
}
