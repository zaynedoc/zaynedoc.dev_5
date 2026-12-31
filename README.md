# zaynedoc.dev_5

Static Astro portfolio based on the [landing frame](https://www.figma.com/design/fripwMeWBob0PD5keC0IzZ/zaynedoc.dev--5?node-id=9-94).

Use Node 24 and run `npm ci` followed by `npm run dev`. Run `npm run check` for diagnostics, `npm run build` to create `dist/`, and `npm run preview` to serve that build locally.

## Editing the site

- Edit the introduction and navigation in `src/pages/index.astro`.
- Edit project and experience entries in `src/portfolio.ts`. Each list starts on its first entry. Use paths relative to `public/` with a leading slash.
- `src/styles/site.css` scales the desktop layout from a 1920 px reference with 400 px side margins and 50 px outer rails. Tablet styles start below 1200 px. At 820 px and below, previews stack above the lists.
- `src/components/Showcase.astro` loops the selected project while Recent Works is in view. Hover or focus another entry to switch previews. Escape pauses playback. Touch and reduced-motion users have separate preview buttons. Reduced motion disables autoplay.

## Pages and SEO

`src/seo.ts` holds the page metadata and sitemap priorities from v4. A priority includes the URL in `/sitemap.xml` and enables indexing in the page metadata. The separate crawler rules in `public/robots.txt` still block general crawlers from `/works/opacity`, as in v4.

To replace a placeholder, remove its `placeholder` field and create the corresponding Astro page using `src/layouts/Site.astro`. For example, `/works/szg` becomes `src/pages/works/szg.astro`. Keep the metadata entry. The terminal's short paths and legacy URLs redirect to their full routes.

`vercel.json` defines permanent redirects and the production `X-Robots-Tag` headers for Wave, the resume, and its PDF. Astro also generates static HTML redirects from that list.

## Portfolio media

Keep static assets in `public/`. Astro copies the entire folder into each build.

- Pair project stills in `images/projects/` with demos in `videos/projects/` using the same base filename.
- Keep experience photos and logos in `images/roles/`.
- Group case study screenshots and films by project, for example `images/opacity/` and `videos/opacity/`. Social covers live in `og/case-studies/`.
- The Opacity motion graphics source assets live in `motion/opacity/`. Use the rendered videos for playback.

## Case studies

Use `src/pages/works/opacity.astro` as the starting point for a new `/works/<slug>` page. The shared `CaseStudy.astro` layout provides the title, film, section links, and media styling. Each entry in `sections` needs a matching section ID in the article. Use `nested: true` for subsections.

Add the study's path, title, description, and social image to `src/seo.ts` following the Opacity entry. Set the project's `href` in `src/portfolio.ts` to the study URL and keep the GitHub link in the study's `source` prop. Add the route to `sections` in `src/components/terminal.ts` to expose it through `dir` and `cd`.
