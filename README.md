# Karol Znojkiewicz — digital personality

Next.js 15 · React 19 · Tailwind CSS 3 · GSAP ScrollTrigger · Lenis · Motion · Three.js / R3F.

First-person guided experience (thoughts, quotes, memories, invite). PL default; EN via nav (`?lang=en`).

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
- Portrait photo by default; set `SCENE.useGlb = true` in `src/content/index.ts` when `/public/models/karol.glb` exists
- `_legacy-gatsby/` is archival only
- Do not deploy unless asked
