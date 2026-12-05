# Karol Znojkiewicz — digital personality

Next.js 15 · React 19 · Tailwind CSS 3 · GSAP ScrollTrigger · Lenis · Motion · Three.js / R3F.

First-person guided experience (thoughts, quotes, memories, invite). PL at `/`; EN at `/en` (legacy `?lang=en` redirects).

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

```bash
npm run build
npm start
```

## Notes

- Canonical: `https://karolznojkiewicz.pl`
- Content in `src/content` (no CMS, no placeholders)
- Hero uses R3F avatar (`SCENE.useGlb`); textured hoodie portrait until a real `/public/models/karol.glb` exists — then set `SCENE.glbReady = true`
- `_legacy-gatsby/` is archival only
- Do not deploy unless asked
