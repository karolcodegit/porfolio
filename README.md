# Karol Znojkiewicz — portfolio

Personal portfolio for [karolznojkiewicz.pl](https://karolznojkiewicz.pl). The site presents web systems, automation, and AI work in Polish and English.

Polish is served at `/`. English is served at `/en`. Legacy `?lang=en` URLs redirect to the matching English path.

## Features

- Bilingual routes with `hreflang` alternates (`pl`, `en`, `x-default`)
- SEO metadata: titles, descriptions, canonical URLs, Open Graph, Twitter cards, `sitemap.xml`, `robots.txt`, and JSON-LD (`Person`, `WebSite`)
- Favicon set for browsers and search: `/favicon.ico` plus PNG/SVG icons under `public/brand/`
- Responsive layout with a reduced-motion path (`prefers-reduced-motion`)
- Static content in `src/content` (no CMS)
- Next.js image optimization with AVIF and WebP

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 3, PostCSS, Autoprefixer
- GSAP (ScrollTrigger), Lenis, Motion
- Three.js, React Three Fiber, and Drei (used by the CEEA ecosystem scene; the hero portrait currently uses a photo)

Node.js `24.x` is required (`package.json` `engines`).

## Project structure

```text
app/                  App Router pages, metadata, sitemap, robots, manifest
  (pl)/               Polish routes (`/`, `/ceea-ecosystem`)
  (en)/en/            English routes (`/en`, `/en/ceea-ecosystem`)
  jsonLd.ts           Person / WebSite / SoftwareApplication JSON-LD
  siteMetadata.ts     Shared metadata and icons
src/
  components/         Page sections and the CEEA ecosystem experience
  content/            PL and EN copy
  hooks/              Locale and reduced-motion helpers
  scroll/             Smooth scroll and motion helpers
public/
  brand/              Favicon, logo, and Open Graph image
  favicon.ico         Root favicon
middleware.ts         Redirects legacy `?lang=en` URLs
_legacy-gatsby/       Archived previous site (not part of the Next.js app)
```

## Getting started

```bash
npm install
npm run dev
```

The development server listens on [http://127.0.0.1:5173](http://127.0.0.1:5173).

```bash
npm run lint
npm run build
npm start
```

`npm start` also uses port `5173`.

## Environment variables

The Next.js app does not read application environment variables. There is no `.env.example`.

Optional, for the local scroll audit script only:

- `AUDIT_URL` — page URL for `scripts/scroll-overlap-audit.mjs` (defaults to `http://127.0.0.1:5173/`)

Do not commit `.env` files.

## Deployment

Production URL: [https://karolznojkiewicz.pl](https://karolznojkiewicz.pl)

The live site is a Next.js build served behind Cloudflare. Build with `npm run build` on Node 24. After a content or SEO change, confirm `/favicon.ico`, `/robots.txt`, `/sitemap.xml`, and `/manifest.webmanifest` on the deployed host.

`_legacy-gatsby/` is archival and is excluded from the TypeScript project.

## SEO and icons

- Root icon: `public/favicon.ico` (also `app/favicon.ico`)
- Brand icons: `public/brand/kz-favicon.svg`, `kz-favicon-48.png`, `kz-favicon-96.png`, `kz-favicon-192.png`, `kz-favicon-512.png`, `kz-favicon-180.png` (Apple touch), `kz-favicon.ico`
- Open Graph image: `public/brand/og-image.png`
- Generated routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`
- Sitemap entries include `hreflang` for `pl`, `en`, and `x-default`
- JSON-LD is emitted from the locale layouts (`app/jsonLd.ts`)

Google Search expects a crawlable favicon at the site root and a square icon whose size is a multiple of 48px. The icons use a white KZ mark on a dark `#0C111B` tile so the mark stays visible in the browser tab and on a light search badge.

## License and contact

This repository is private (`package.json`). No separate license file is included.

- Site: [https://karolznojkiewicz.pl](https://karolznojkiewicz.pl)
- Email: [kontakt@karolznojkiewicz.pl](mailto:kontakt@karolznojkiewicz.pl)
- Phone: [+48 534 814 344](tel:+48534814344)
