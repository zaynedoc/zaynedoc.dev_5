import type { APIRoute } from 'astro';
import { author, description } from '../seo';

export const GET: APIRoute = ({ site }) => new Response(JSON.stringify({
  name: author,
  short_name: site!.hostname,
  description,
  start_url: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#ffffff',
}), { headers: { 'Content-Type': 'application/manifest+json' } });
