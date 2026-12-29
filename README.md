# matthewallen.me

Matthew Allen's personal website. The technical and design-system foundations are in place: final content and page designs are still to come.

## Technology

- [Eleventy](https://www.11ty.dev/) with Nunjucks templates and Markdown content
- Native CSS with custom properties and cascade layers
- ES modules and jQuery
- esbuild for bundling and minification
- GitHub Actions and GitHub Pages

## Directory structure

```text
src/                 Eleventy input
  _data/             site.js (global details), navigation.js
  _includes/         layouts/ and components/
  assets/            images/, fonts/, icons/ (copied as-is)
  blog/              listing and Markdown posts
  projects/          listing and Markdown case studies
assets/
  css/               main.css and its imports
  js/                main.js and modules/
_site/               generated output (not committed)
eleventy.config.js   Eleventy and esbuild configuration
```

## Requirements

Node.js 26 LTS, at the version pinned in `.nvmrc`. GitHub Actions uses the same file. With [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install
nvm use
```

`package.json` approves esbuild's install script for a specific version. After upgrading esbuild, run `npm install-scripts approve esbuild`.

## Local development

```bash
npm install
npm run dev
```

The site is served at <http://localhost:8080/>. Changes to templates, content, CSS and JavaScript rebuild and reload the browser. CSS and JavaScript are unminified, with source maps. Drafts and placeholder pages are visible.

## Production build

```bash
npm ci
npm run build
```

This empties `_site/`, then builds minified CSS and JavaScript without source maps. Drafts are omitted, and placeholder pages are hidden from the navigation and sitemap. `npm run clean` removes `_site/` on its own.

Supported browsers (`browserTargets` in `eleventy.config.js`): Chrome and Edge 120, Firefox 121, Safari 17.2, or later.

## Deployment

`.github/workflows/build.yml` builds every pull request. It deploys only from `main`, on push or when run manually.

**One-time setup, before the first deployment:** in the repository's **Settings → Pages**, change **Source** from "Deploy from a branch" (`gh-pages`) to **GitHub Actions**. The custom domain, `matthewallen.me`, is configured there too; the `CNAME` file is kept alongside it. No path prefix is needed.

## Pages

Add a `.njk` or `.md` file to `src/`. `src/about-me.njk` is published at `/about-me/`.

```yaml
---
layout: layouts/page.njk
title: Page title
description: A unique summary for search engines and social sharing.
placeholder: true
---
```

Remove `placeholder: true` when the page is ready. It then appears in the sitemap, and in the navigation if it is listed in `src/_data/navigation.js`. The current About, Projects, Tools, Uses, Contact and Blog pages are all placeholders.

Other front matter: `noindex: true` (keep out of search engines and the sitemap) and `socialImage: { src, alt }` (sharing image).

## Blog posts

Add a Markdown file to `src/blog/`. The filename becomes the URL: `hello-world.md` is published at `/blog/hello-world/`.

```yaml
---
title: Post title
date: 2027-01-15
description: Short summary.
tags:
  - web
type: article # or "link"
externalUrl: # required for link posts
draft: true
---
```

For a link post, set `type: link` and `externalUrl`; the title then links to the external page and your commentary goes in the body. Remove `draft: true` to publish. When publishing the first post, also remove `placeholder: true` from `src/blog/index.njk`.

Markdown is processed with Nunjucks first, so wrap code samples containing `{{ }}` or `{% %}` in `{% raw %}` … `{% endraw %}`.

`collections.posts` holds published posts, newest first. A future RSS or Atom feed (for example with `@11ty/eleventy-plugin-rss`) should be built from it.

## Project case studies

Add a Markdown file to `src/projects/`; `example.md` is published at `/projects/example/`. All fields except `title` are optional.

```yaml
---
title: Project name
description: Short summary.
client: Client name
date: 2027-01-15
technologies:
  - HTML
featuredImage:
  src: /assets/images/projects/example/cover.webp
  alt: Description of the image
  width: 1200
  height: 800
externalUrl: https://example.com/
featured: false
draft: true
---
```

Set a `date`, as it controls the order of the listing. `featured` is available to templates but not yet displayed. When publishing the first case study, remove `placeholder: true` from `src/projects/index.njk`.

## Static assets

Files in `src/assets/images/`, `fonts/` and `icons/` are copied to `/assets/…`. Refer to them with root-relative URLs, such as `url("/assets/fonts/manrope/Manrope-Variable.woff2")`. Self-host fonts as WOFF2, with their licence files.

No favicons or sharing image are included yet. Once approved, add the files and list them in `icons` and `socialImage` in `src/_data/site.js`.

## CSS

`assets/css/main.css` sets the layer order (`reset, tokens, base, layout, components, utilities`) and imports each stylesheet into its layer. Add new files under `layouts/` or `components/` and import them there. Design tokens live in `tokens.css`; colours and light/dark appearance live in `themes.css`; `@font-face` declarations live in `fonts.css`. Appearance follows the system unless `<html>` has `data-theme="light"` or `data-theme="dark"`.

Styles are written desktop first: base rules target wide screens, and `@media (width < …)` queries adapt them for narrower ones.

## JavaScript and jQuery

`assets/js/main.js` initialises feature modules from `assets/js/modules/`. Each module imports jQuery itself (`import $ from "jquery";`), and esbuild bundles a single copy. jQuery is not exposed globally. Content and navigation must work without JavaScript.

## Design system documentation

- [DESIGN.md](./DESIGN.md): authoritative visual reference and change log.
- [SITEMAP.md](./SITEMAP.md): information architecture.
- [AGENTS.md](./AGENTS.md): persistent project instructions.
