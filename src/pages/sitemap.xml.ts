import type { APIRoute } from 'astro';
import { readdirSync } from 'node:fs';
import { posts, profiles, paginated } from '../content';

export const GET: APIRoute = ({site}) => {
  const paths = [
    '/', '/projects/selection-regret/', ...paginated,
    ...[...posts,...profiles].filter(p => !p.noindex).map(p => p.permalink),
    ...readdirSync('public/assets/pdf').filter(f => f.endsWith('.pdf')).map(f => '/assets/pdf/'+encodeURIComponent(f)),
  ];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map(path => '<url><loc>'+new URL(path, site)+'</loc></url>').join('\n') + '\n</urlset>',
    { headers: {'Content-Type':'application/xml'} });
};
