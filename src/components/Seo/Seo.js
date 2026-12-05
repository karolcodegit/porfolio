import React from "react";
import { SITE } from "../../content";

export default function Seo({ content }) {
  const { seo, locale, path, alternatePath } = content;
  const canonical = `${SITE.canonicalOrigin}${path === "/" ? "/" : path}`;
  const ogImage = `${SITE.canonicalOrigin}/og-portrait.jpg`;
  const alternateUrl = `${SITE.canonicalOrigin}${
    alternatePath === "/" ? "/" : alternatePath
  }`;
  const altLocale = locale === "pl" ? "en" : "pl";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE.canonicalOrigin}/#person`,
        name: SITE.name,
        url: SITE.canonicalOrigin,
        email: SITE.email,
        telephone: SITE.phone,
        image: ogImage,
        jobTitle: locale === "pl" ? "Programista React i Gatsby" : "React & Gatsby Developer",
        knowsAbout: SITE.knowsAbout,
        address: SITE.locations.map((l) => ({
          "@type": "PostalAddress",
          addressLocality: l.city,
          addressCountry: locale === "pl" ? l.country : l.countryEn,
        })),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.canonicalOrigin}/#service`,
        name: SITE.name,
        url: SITE.canonicalOrigin,
        email: SITE.email,
        telephone: SITE.phone,
        areaServed: SITE.locations.map((l) => l.city),
        provider: { "@id": `${SITE.canonicalOrigin}/#person` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.canonicalOrigin}/#website`,
        url: SITE.canonicalOrigin,
        name: SITE.name,
        inLanguage: ["pl", "en"],
        publisher: { "@id": `${SITE.canonicalOrigin}/#person` },
      },
    ],
  };

  return (
    <>
      <html lang={locale} />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang={locale} href={canonical} />
      <link rel="alternate" hrefLang={altLocale} href={alternateUrl} />
      <link rel="alternate" hrefLang="x-default" href={`${SITE.canonicalOrigin}/`} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locale === "pl" ? "pl_PL" : "en_GB"} />
      <meta
        property="og:locale:alternate"
        content={locale === "pl" ? "en_GB" : "pl_PL"}
      />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={SITE.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="theme-color" content="#2f5d45" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
