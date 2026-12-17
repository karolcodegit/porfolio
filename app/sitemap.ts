import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-12");
  return [
    {
      url: "https://karolznojkiewicz.pl/",
      lastModified,
      alternates: {
        languages: {
          pl: "https://karolznojkiewicz.pl/",
          en: "https://karolznojkiewicz.pl/en",
          "x-default": "https://karolznojkiewicz.pl/",
        },
      },
    },
    {
      url: "https://karolznojkiewicz.pl/en",
      lastModified,
      alternates: {
        languages: {
          pl: "https://karolznojkiewicz.pl/",
          en: "https://karolznojkiewicz.pl/en",
          "x-default": "https://karolznojkiewicz.pl/",
        },
      },
    },
    {
      url: "https://karolznojkiewicz.pl/ceea-ecosystem",
      lastModified,
      alternates: {
        languages: {
          pl: "https://karolznojkiewicz.pl/ceea-ecosystem",
          en: "https://karolznojkiewicz.pl/en/ceea-ecosystem",
          "x-default": "https://karolznojkiewicz.pl/ceea-ecosystem",
        },
      },
    },
    {
      url: "https://karolznojkiewicz.pl/en/ceea-ecosystem",
      lastModified,
      alternates: {
        languages: {
          pl: "https://karolznojkiewicz.pl/ceea-ecosystem",
          en: "https://karolznojkiewicz.pl/en/ceea-ecosystem",
          "x-default": "https://karolznojkiewicz.pl/ceea-ecosystem",
        },
      },
    },
  ];
}
