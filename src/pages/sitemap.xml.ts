import type { APIRoute } from 'astro';
import { readdirSync } from 'node:fs';
import { posts, notes, profiles, paginated } from '../content';

export const GET: APIRoute = ({site}) => {
  const modified = new Map([
    ...[...posts, ...notes].map(p => [p.permalink, p.last_modified_at ?? p.date] as const),
    ...profiles.map(p => [p.permalink, p.last_modified_at] as const),
  ]);
  const paths = [
    '/', '/notes/', ...paginated,
    ...[...posts,...notes,...profiles].filter(p => !p.noindex).map(p => p.permalink),
    ...readdirSync('public/assets/pdf').filter(f => f.endsWith('.pdf')).map(f => '/assets/pdf/'+encodeURIComponent(f)),
  ];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map(path => '<url><loc>'+new URL(path, site)+'</loc>'+(modified.get(path) ? '<lastmod>'+modified.get(path)+'</lastmod>' : '')+'</url>').join('\n') + '\n</urlset>',
    { headers: {'Content-Type':'application/xml'} });
};
