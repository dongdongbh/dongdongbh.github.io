# Repository Guidelines

Astro builds this personal site as static HTML. `README.md` is the full reference for content rules and deployment. `PRODUCT.md` describes the audience and positioning.

## Project Structure
- `src/pages/index.astro`: homepage introduction, selected work and updates.
- `src/content/*.md`: About, CV, Projects and Privacy pages.
- `src/posts/YYYY-MM-DD-name.md`: blog posts. Dot-prefixed files are drafts and are not built.
- `src/notes/*.md`: short reference notes, grouped by `topic` at `/notes/`.
- `src/content.ts`: front matter schema, Markdown rendering and archive lists.
- `src/components/Site.astro`: shared layout, metadata, structured data, navigation and footer.
- `src/styles/`: `site.css` (shared), `cv.css` (CV) and `writing.css` (posts and archives).
- `public/`: files served unchanged, including images, fonts, PDFs and verification files.
- `scripts/`: SEO and link checks, the published URL list and the server deploy hook.

Do not commit `dist/`, `.astro/` or `node_modules/`.

## Commands
Use the Node version in `.node-version`, npm and Python 3.11 or newer.

- `npm ci`: install dependencies.
- `npm run dev`: start the development server. Search does not work here.
- `npm run check`: check types.
- `npm run build`: build `dist/`, index search with Pagefind and run `scripts/check-seo.py`.
- `npm run preview`: serve the last build at `localhost`. Rebuild first to see new changes.

## Content Rules
- Give each post a `title`, a unique `description`, an ISO `date` with time zone and a `permalink` with leading and trailing slashes. Set `math: true` only for TeX.
- Keep published permalinks and heading anchors unchanged, because other pages link to them. Add new paths to `scripts/published-urls.txt`.
- Keep `src/content/cv.md` and `public/assets/pdf/Dongda-Li-CV.pdf` in sync. When the PDF changes, run `scripts/cv-preview.sh` to update the preview at `/cv/pdf/`.
- Label ongoing research, preprints and published papers accurately. Do not add claims that the CV does not support.
- Keep the role line the same in `src/pages/index.astro` and the default share image, `public/assets/images/og-default.png` (1200×630).

## Style
Use two-space indentation, native CSS and TypeScript. Reuse the color and font variables in `site.css`. Check light and dark mode, and phone widths down to 320px. Keep the design simple and avoid new dependencies.

## Before Publishing
Run `npm run check` and `npm run build`. Both must pass. For visual changes, look at the affected pages in a browser.

Write commit subjects in the imperative mood (`Add hero image`) and keep unrelated work in separate commits. A push to `master` deploys the site: `origin` through GitHub Pages and `server` through `scripts/post-receive`. The `all` remote pushes to both.

Keep secrets out of the repository. Do not change the `google*.html` and `baidu_verify_*.html` verification files.
