import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import { pl } from "@/content/pl";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = "https://karolznojkiewicz.pl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pl.seo.title,
  description: pl.seo.description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
    languages: {
      pl: "/",
      en: "/?lang=en",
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
    images: [
      {
        url: "/karol-portrait.png",
        alt: "Karol Znojkiewicz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pl.seo.title,
    description: pl.seo.description,
    images: ["/karol-portrait.png"],
  },
  icons: {
    icon: "/karol-portrait.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Karol Znojkiewicz",
        url: siteUrl,
        email: "pomoc@karolznojkiewicz.pl",
        telephone: "+48 534 814 344",
        image: `${siteUrl}/karol-portrait.png`,
        jobTitle: "Founder, developer, designer, educator",
        knowsAbout: [
          "React",
          "Education technology",
          "Product design",
          "AI",
          "Frontend",
        ],
        address: [
          {
            "@type": "PostalAddress",
            addressLocality: "Poznań",
            addressCountry: "PL",
          },
          {
            "@type": "PostalAddress",
            addressLocality: "Almere",
            addressCountry: "NL",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Karol Znojkiewicz",
        inLanguage: ["pl", "en"],
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html lang="pl" className={`${manrope.variable} ${syne.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
