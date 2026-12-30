# zaynedoc.dev_5

Static Astro portfolio based on the [landing frame](https://www.figma.com/design/fripwMeWBob0PD5keC0IzZ/zaynedoc.dev--5?node-id=9-94).

Use Node 24 and run `npm ci` followed by `npm run dev`. Run `npm run check` for diagnostics, `npm run build` to create `dist/`, and `npm run preview` to serve that build locally.

## Editing the site

- Edit the introduction and navigation in `src/pages/index.astro`.
- Edit project and experience entries in `src/portfolio.ts`. Each list starts on its first entry. Use paths relative to `public/` with a leading slash.
- `src/styles/site.css` scales the desktop layout from a 1920 px reference with 400 px side margins and 50 px outer rails. Tablet styles start below 1200 px. At 820 px and below, previews stack above the lists.
- `src/components/Showcase.astro` handles preview selection. Hover or focus a link to preview it. Escape pauses playback. On touch devices or with reduced motion enabled, use the separate preview buttons.

## Portfolio media

Keep static assets in `public/`. Astro copies the entire folder into each build.

- Pair project stills in `images/projects/` with demos in `videos/projects/` using the same base filename.
- Keep experience photos and logos in `images/roles/`.
- Group case study screenshots and films by project, for example `images/opacity/` and `videos/opacity/`. Social covers live in `og/case-studies/`.
- The Opacity motion graphics source assets live in `motion/opacity/`. Use the rendered videos for playback.
