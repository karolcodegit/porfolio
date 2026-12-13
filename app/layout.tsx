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
const ogImage = {
  url: "/brand/og-image.png",
  width: 1200,
  height: 630,
  alt: "Karol Znojkiewicz — Systemy, automatyzacja i AI",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pl.seo.title,
    template: "%s",
  },
  description: pl.seo.description,
  keywords: [
    "automatyzacja procesów",
    "systemy webowe",
    "panele administracyjne",
    "wdrożenia AI",
    "Karol Znojkiewicz",
    "Poznań",
  ],
  authors: [{ name: "Karol Znojkiewicz", url: siteUrl }],
  creator: "Karol Znojkiewicz",
  publisher: "Karol Znojkiewicz",
  category: "technology",
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/kz-favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/kz-favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/brand/kz-favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/kz-favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/kz-favicon-180.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0C111B",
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
        email: "kontakt@karolznojkiewicz.pl",
        telephone: "+48 534 814 344",
        image: `${siteUrl}/karol-portrait-cutout.webp`,
        jobTitle: "Systemy webowe, automatyzacja i AI",
        description: pl.seo.description,
        knowsAbout: [
          "Projektowanie systemów webowych",
          "Automatyzacja procesów biznesowych",
          "Panele administracyjne",
          "Integracje płatności i dokumentów",
          "Sztuczna inteligencja",
          "React",
          "Next.js",
          "TypeScript",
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
        description: pl.seo.description,
        inLanguage: "pl",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#ceea`,
        name: "CEEA — cyfrowy ekosystem szkoleń",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: `${siteUrl}/#projekty`,
        description:
          "Publiczna strona z katalogiem szkoleń, rejestracja i płatności, panel uczestnika z materiałami, fakturami i certyfikatami oraz panel administracyjny.",
        author: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#bug-reporter`,
        name: "Bug Reporter",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        url: `${siteUrl}/#projects-more`,
        description:
          "Narzędzie do zgłaszania błędów i uwag do stron internetowych z opisem problemu i wskazaniem miejsca na stronie.",
        author: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html lang="pl" className={`${manrope.variable} ${syne.variable}`} data-scroll-behavior="smooth">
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
