import MarkdownIt from 'markdown-it';
import { katex } from '@mdit/plugin-katex';
import hljs from 'highlight.js';
import { parse } from 'yaml';
import { z } from 'astro/zod';

const metadata = z.object({
  title: z.string(),
  permalink: z.string().regex(/^\/[\w/-]+\/$/),
  description: z.string(),
  date: z.string().optional(),
  topic: z.string().optional(),
  last_modified_at: z.string().optional(),
  categories: z.array(z.string()).nullish().transform(value => value ?? []),
  tags: z.array(z.string()).nullish().transform(value => value ?? []),
  math: z.boolean().default(false),
  noindex: z.boolean().default(false),
  header: z.object({ og_image: z.string() }).optional(),
  videos: z.array(z.object({
    name: z.string(), description: z.string(), thumbnail: z.url(),
    content_url: z.url(), upload_date: z.string(), duration: z.string(),
  })).optional(),
});

function markdown() {
  return new MarkdownIt({
    html: true,
    highlight(code, language) {
      return language && hljs.getLanguage(language)
        ? hljs.highlight(code, { language }).value : '';
    },
  });
}

const plain = markdown();
const math = markdown().use(katex, {
  output: 'htmlAndMathml',
  throwOnError: true,
  allowInlineWithSpace: true,
  logger: () => 'ignore' as const,
});
export const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

function read(source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
  if (!match) throw new Error('Missing Markdown front matter');
  const data = metadata.parse(parse(match[1]));
  const md = data.math ? math : plain;
  const body = source.slice(match[0].length);
  const env = {};
  const tokens = md.parse(body, env);
  const headings: { id: string; title: string; level: number }[] = [];
  const used = new Set<string>();
  for (const [i, token] of tokens.entries()) {
    if (token.type !== 'heading_open') continue;
    const inline = tokens[i + 1];
    const parts = inline.children ?? [];
    const last = parts.at(-1);
    const explicit = last?.content.match(/ \{#([\w-]+)\}$/);
    if (last && explicit) last.content = last.content.slice(0, -explicit[0].length);
    const title = parts.map(t => t.content).join('').trim();
    const base = explicit?.[1] ?? (slug(title) || 'section');
    let id = base;
    for (let n = 1; used.has(id); n++) id = base + '-' + n;
    used.add(id);
    token.attrSet('id', id);
    headings.push({ id, title, level: Number(token.tag.slice(1)) });
  }
  const html = md.renderer.render(tokens, md.options, env);
  return { ...data, title: data.title.replaceAll('`', ''), html, headings,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)) };
}

const articles = import.meta.glob<string>('./posts/[0-9]*.md', { query: '?raw', import: 'default', eager: true });
const noteFiles = import.meta.glob<string>('./notes/*.md', { query: '?raw', import: 'default', eager: true });
const pages = import.meta.glob<string>('./content/*.md', { query: '?raw', import: 'default', eager: true });
const dated = (files: Record<string, string>) => Object.values(files).map(source => {
  const entry = read(source);
  if (!entry.date || !Number.isFinite(Date.parse(entry.date))) throw new Error('Invalid date for ' + entry.title);
  return { ...entry, date: entry.date };
}).sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.permalink.localeCompare(b.permalink));
export const posts = dated(articles);
export const notes = dated(noteFiles);
export type Post = typeof posts[number];
export const profiles = Object.values(pages).map(read);
export const pageSize = 10;
export const paginated = Array.from({ length: Math.ceil(posts.length / pageSize) - 1 }, (_, i) => '/page' + (i + 2) + '/');
export const dateLabel = (date: string, format: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString('en-US', { timeZone: 'America/New_York', ...format });

export const archives = {
  'year-archive': 'Blog', categories: 'Posts by category', tags: 'Posts by tag',
  'tag-archive': 'Posts by tag', 'collection-archive': 'Posts by collection',
  'page-archive': 'Page archive', sitemap: 'Sitemap',
};
