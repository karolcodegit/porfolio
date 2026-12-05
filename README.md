# Karol Znojkiewicz — portfolio

Gatsby 5 + Tailwind redesign (forest/stone, Syne + Figtree) with lazy `@react-three/fiber` portrait reveal, PL + EN, content in code (no DatoCMS).

## Run locally

```bash
npm install
npm run develop
```

Open http://localhost:8000 (PL) and http://localhost:8000/en/ (EN).

```bash
npm run build
npm run serve
```

## Notes

- Canonical: `https://karolznojkiewicz.pl` (no www). Redirects in `netlify.toml` / `static/.htaccess`.
- Temporary R3F: photo-plane using `static/karol-portrait.jpg`. Set `SITE.useGlb` and add `static/models/karol.glb` later.
- Reduced motion / no WebGL: static portrait via `gatsby-plugin-image`.
- Do not deploy unless explicitly requested.
