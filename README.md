# Karol Znojkiewicz — portfolio

Vite + React 19 + TypeScript + Tailwind v4, ported from the [Figma Make](https://www.figma.com/make/txksdid9ns1UD15vAs7Sjm/Porfolio) design ([live preview](https://pair-many-44504694.figma.site/)).

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Notes

- PL default; EN via nav toggle (`?lang=en`).
- Canonical: `https://karolznojkiewicz.pl` (indexable).
- Portrait: CSS 3D plane (`public/karol-portrait.png`). Set `SCENE.useGlb` in `src/content/index.ts` when a GLB is ready.
- Previous Gatsby tree kept in `_legacy-gatsby/` (not part of the Vite app).
- Do not deploy unless asked.
