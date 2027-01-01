import type { APIRoute } from 'astro';
import { posts } from '../content';

const escape = (text: string) => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const GET: APIRoute = ({site}) => {
  const updated = posts.map(p => p.last_modified_at ?? p.date).sort().at(-1);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${site}feed.xml</id><title>Dongda Li</title><updated>${updated}</updated>
  <link rel="self" href="${site}feed.xml"/><link href="${site}"/>
  <author><name>Dongda Li</name><uri>${site}About/</uri></author>
  ${posts.filter(p => !p.noindex).slice(0,10).map(p => {
    const url = new URL(p.permalink, site).href;
    return `<entry><id>${url.slice(0,-1)}</id><title>${escape(p.title)}</title>
      <link href="${url}"/><published>${p.date}</published><updated>${p.last_modified_at ?? p.date}</updated>
      <summary>${escape(p.description)}</summary>
      <content type="html" xml:base="${url}">${escape(p.html)}</content></entry>`;
  }).join('\n')}
</feed>`, { headers: {'Content-Type':'application/atom+xml'} });
};
