import type { Metadata } from "next";
import { en } from "@/content/en";
import { siteJsonLd } from "../jsonLd";
import { RootDocument } from "../RootDocument";
import { sharedMetadata, viewport } from "../siteMetadata";

export { viewport };

const siteUrl = "https://karolznojkiewicz.pl";

export const metadata: Metadata = {
  ...sharedMetadata,
  title: {
    default: en.seo.title,
    template: "%s",
  },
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

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootDocument lang="en" jsonLd={siteJsonLd("en", en.seo.description)}>
      {children}
    </RootDocument>
  );
}
