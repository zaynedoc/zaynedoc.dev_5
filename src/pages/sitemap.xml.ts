import type { APIRoute } from 'astro';
import { pages } from '../seo';

export const GET: APIRoute = ({ site }) => {
  const entries = Object.entries(pages).flatMap(([path, { priority }]) =>
    priority === undefined ? [] : [`<url>
<loc>${new URL(path, site).href}</loc>
<changefreq>monthly</changefreq>
<priority>${priority}</priority>
</url>`]);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
