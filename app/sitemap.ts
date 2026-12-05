import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://karolznojkiewicz.pl/",
      lastModified: new Date(),
      alternates: {
        languages: {
          pl: "https://karolznojkiewicz.pl/",
          en: "https://karolznojkiewicz.pl/?lang=en",
        },
      },
    },
  ];
}
