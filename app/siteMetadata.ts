import type { Metadata, Viewport } from "next";

const siteUrl = "https://karolznojkiewicz.pl";

export const viewport: Viewport = {
  themeColor: "#0C111B",
  width: "device-width",
  initialScale: 1,
};

export const sharedMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "48x48" },
      { url: "/brand/kz-favicon-48.png?v=3", sizes: "48x48", type: "image/png" },
      { url: "/brand/kz-favicon-96.png?v=3", sizes: "96x96", type: "image/png" },
      { url: "/brand/kz-favicon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/brand/kz-favicon.svg?v=3", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/brand/kz-favicon-180.png?v=3",
  },
};

export const ogImage = {
  url: "/brand/og-image.png",
  width: 1200,
  height: 630,
  alt: "Karol Znojkiewicz — Systemy, automatyzacja i AI",
};
