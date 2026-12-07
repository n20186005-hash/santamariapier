import type { APIRoute } from 'astro';
import { attractions } from '../data/nearby';
import { LANGUAGES } from '../i18n/utils';

export const GET: APIRoute = ({ site }) => {
  const routes = LANGUAGES.flatMap((lang) => [
    `/${lang}/`,
    ...['privacy', 'terms', 'cookies'].map((page) => `/${lang}/${page}/`),
    ...attractions.map((place) => `/${lang}/nearby/${place.slug}/`),
  ]);
  const entries = routes.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
