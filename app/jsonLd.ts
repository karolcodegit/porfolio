const siteUrl = "https://karolznojkiewicz.pl";

type Locale = "pl" | "en";

export function siteJsonLd(locale: Locale, description: string) {
  const english = locale === "en";

  return {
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
        jobTitle: english
          ? "Web systems, automation and AI"
          : "Systemy webowe, automatyzacja i AI",
        description,
        knowsAbout: english
          ? [
              "Web system design",
              "Business process automation",
              "Admin panels",
              "Payment and document integrations",
              "Artificial intelligence",
              "React",
              "Next.js",
              "TypeScript",
            ]
          : [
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
        url: english ? `${siteUrl}/en` : siteUrl,
        name: "Karol Znojkiewicz",
        description,
        inLanguage: locale,
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#ceea`,
        name: english
          ? "CEEA — digital training ecosystem"
          : "CEEA — cyfrowy ekosystem szkoleń",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: english ? `${siteUrl}/en#projects` : `${siteUrl}/#projekty`,
        description: english
          ? "A public site with a course catalogue, registration and payments, a participant panel with materials, invoices and certificates, and an admin panel."
          : "Publiczna strona z katalogiem szkoleń, rejestracja i płatności, panel uczestnika z materiałami, fakturami i certyfikatami oraz panel administracyjny.",
        author: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#bug-reporter`,
        name: "Bug Reporter",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        url: english ? `${siteUrl}/en#projects-more` : `${siteUrl}/#projects-more`,
        description: english
          ? "A tool for reporting website bugs and feedback with a problem description and a marked place on the page."
          : "Narzędzie do zgłaszania błędów i uwag do stron internetowych z opisem problemu i wskazaniem miejsca na stronie.",
        author: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}
