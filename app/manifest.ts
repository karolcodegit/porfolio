import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Karol Znojkiewicz — Systemy, automatyzacja i AI",
    short_name: "Karol Znojkiewicz",
    description:
      "Strony, panele i automatyzacje dopasowane do realnych procesów Twojej firmy.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c111b",
    theme_color: "#0c111b",
    lang: "pl",
    icons: [
      {
        src: "/brand/kz-favicon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/kz-favicon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/brand/kz-favicon-180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
