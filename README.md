# Dongda Li’s website

[Dongda Li](https://dongdongbh.tech/) publishes his research, projects, CV and blog here. Astro renders static HTML. Nginx and GitHub Pages serve the same `dist/` directory. No application process runs on the web server.

## Local development

Use the Node version in `.node-version`, npm and Python 3.11 or newer.

```sh
npm ci
npm run dev
```

Run these checks before publishing. Preview the production build to exercise search, which Pagefind indexes after Astro finishes.

```sh
npm run check
npm run build
npm run preview
```

The build checks internal links and fragments, existing URLs, the feed, sitemap, videos and structured data. The two standalone search-engine verification files intentionally have no HTML document wrapper.

## Content

- Add dated Markdown files to `src/posts/`. Dot-prefixed drafts are excluded. Use a title, description, ISO date with time zone and an explicit permalink with leading and trailing slashes. Keep existing paths and capitalization unchanged.
- Add short reference notes to `src/notes/` with the same front matter plus a `topic`. The topics and their order are listed in `src/pages/notes/index.astro`.
- Use `tags` and `categories` for grouping. Set `math: true` for TeX. KaTeX builds typeset HTML and accessible MathML. Only math posts load the local KaTeX stylesheet and fonts. Use fenced code blocks with a language for syntax highlighting. Add `{#stable-id}` to a heading to preserve its fragment when renaming it.
- Edit `src/pages/index.astro` for the introduction, selected work and news. Profile and project content lives in `src/content/`. Selection Regret and RCQL publish from `docs/` in their own repositories. Keep the redirect in `src/pages/projects/` for existing links.
- Only trusted repository Markdown may contain HTML. Store public assets in `public/`, including verification files under their original names. Add published paths to `scripts/published-urls.txt`.
- Keep the online CV and `public/assets/pdf/Dongda-Li-CV.pdf` in sync when updating the downloadable document. After replacing the PDF, run `scripts/cv-preview.sh` to update the page images at `/cv/pdf/`. The build fails if they are out of date.

## Deployment

The GitHub Pages workflow builds on pushes to `master`. The server remote at `/srv/git/website.git` uses `scripts/post-receive`. Both publish the root site. Keep `astro.config.mjs` pointed at the canonical domain.

The server hook needs Git, Bash, flock, tar, rsync, Python and npm. The x86-64 Linux server has a private Node runtime and a copy of the hook installed. When updating either, run the following from a source checkout on the server after backing up the existing hook.

```sh
npm install --prefix "$HOME/.local/website-node" --ignore-scripts "node-linux-x64@$(cat .node-version)"
install -m 755 scripts/post-receive /srv/git/website.git/hooks/post-receive
```

The hook builds a fresh checkout, skips superseded revisions and syncs only after checks pass. It preserves the server-managed `analytics.html`. A failed post-receive hook leaves the Git ref updated. To retry, run the hook in the bare repository with the current master revision.

```sh
cd /srv/git/website.git
printf '%s %s refs/heads/master\n' HEAD "$(git rev-parse refs/heads/master)" | hooks/post-receive
```

## License

The [MIT License](LICENSE) covers the website source code, including the Astro templates, scripts and styles. It does not grant rights to the blog posts, personal profile, CV, research papers, images, videos or other editorial content. Those rights remain with their respective owners.

Third-party materials retain their own licenses. See the [historical theme notices](docs/minimal-mistakes-license.txt) and the font licenses for [Newsreader](public/assets/fonts/newsreader-LICENSE.txt) and [Public Sans](public/assets/fonts/public-sans-LICENSE.txt).
