import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';

const { redirects } = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));

export default defineConfig({
  site: 'https://zaynedoc.dev',
  redirects: Object.fromEntries(redirects.map(({ source, destination }) => [source, destination])),
  devToolbar: { enabled: false },
});
