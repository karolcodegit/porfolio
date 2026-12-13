import type { Metadata } from "next";
import { pl } from "@/content/pl";
import { siteJsonLd } from "../jsonLd";
import { RootDocument } from "../RootDocument";
import { ogImage, sharedMetadata, viewport } from "../siteMetadata";

export { viewport };

const siteUrl = "https://karolznojkiewicz.pl";

export const metadata: Metadata = {
  ...sharedMetadata,
  title: {
    default: pl.seo.title,
    template: "%s",
  },
  description: pl.seo.description,
  alternates: {
    canonical: "/",
    languages: {
      pl: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    alternateLocale: ["en_GB"],
    url: siteUrl,
    siteName: "Karol Znojkiewicz",
    title: pl.seo.title,
    description: pl.seo.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pl.seo.title,
    description: pl.seo.description,
    images: [ogImage.url],
  },
};

export default function PolishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootDocument lang="pl" jsonLd={siteJsonLd("pl", pl.seo.description)}>
      {children}
    </RootDocument>
  );
}
