# Project instructions

Personal website for Matthew Allen, <https://matthewallen.me>. Built with Eleventy, hosted on GitHub Pages. See [README.md](./README.md) for commands and how-tos.

## Before making changes

1. Read this file, `DESIGN.md`, any newer design-system continuation (such as `DESIGN(2).md`) and [SITEMAP.md](./SITEMAP.md).
2. Inspect the existing code and follow it.
3. Report conflicts between documents. Do not resolve them silently.

## Approval required

Do **not** commit, push, merge, deploy or change GitHub repository settings without Matthew's explicit approval.

## Repository

- Preserve Git history, `CNAME`, existing `.gitignore` rules and GitHub configuration.
- Update `.github/workflows/build.yml`. Do not add a duplicate workflow.
- Keep `AGENTS.md`, `DESIGN.md`, `SITEMAP.md` and `package-lock.json` under version control. Never commit `_site/`.

## Design

- [DESIGN.md](./DESIGN.md) (with its latest continuation) is the authoritative reference for all visual decisions: typography, colour, spacing and component styling. Consult it before making any visual change.
- When a design change is approved, update both `DESIGN.md` (including its change log) and the CSS.
- Do not introduce new visual design decisions, palettes, type systems or identity without approval.
- Use only approved fonts and artwork. Never invent or download substitute brand assets.

## Stack

Latest stable Eleventy, Nunjucks, Markdown, native CSS, ES modules, latest stable jQuery, esbuild, npm, Node.js LTS (pinned in `.nvmrc`), GitHub Actions and GitHub Pages.

Do not add Sass, Gulp, Webpack, Vite, Tailwind, Bootstrap, React or other unnecessary frameworks, plugins or dependencies.

## Structure

- `src/`: Eleventy input (templates, content, data, static assets)
- `assets/`: CSS and JavaScript sources, bundled by esbuild
- `_site/`: generated output
- `eleventy.config.js`: ES module configuration, including the esbuild step

## CSS

- `assets/css/main.css` is the only entry point; import every stylesheet from it into a cascade layer.
- Use semantic custom properties for colours, font families, sizes, weights, line heights, spacing, container widths, radii, shadows and transitions.
- Prefer modern native features: nesting, Grid, Flexbox, logical properties, container queries, `clamp()`, `min()`/`max()`, `color-mix()`, `prefers-color-scheme`, `prefers-reduced-motion`, `:focus-visible`.
- Keep specificity and nesting shallow. Add utilities only when genuinely useful.
- Support light and dark appearance.
- **Write desktop first.** Base styles target wide screens; adapt them for narrower ones with `@media (width < …)`. Do not use `min-width` or `width >= …` queries, including in JavaScript `matchMedia`.

## JavaScript

- `assets/js/main.js` is the entry point; put each feature in `assets/js/modules/`.
- Modules import jQuery directly: `import $ from "jquery";`. Do not set `window.$` or `window.jQuery`, and do not load it from a CDN.
- Prefer native APIs where simpler. Avoid jQuery plugins.
- Progressive enhancement: content and navigation must work without JavaScript.

## Content and URLs

- Never invent content, clients, outcomes, testimonials, screenshots or blog posts.
- Lowercase, hyphen-separated URLs with trailing slashes.
- **Projects**: client and professional website work. **Tools**: independently developed applications and utilities. **Uses**: personal equipment, software and workflow. **Blog**: original writing and commentary on external links.
- Navigation lives in `src/_data/navigation.js`. Tools stays out of it until approved.
- `draft: true` content must never reach production, listings, the sitemap or feeds.
- `placeholder: true` pages are built but excluded from production navigation and the sitemap, and marked `noindex`.

## Quality

- Semantic HTML, logical headings, landmarks, skip link, keyboard access, visible focus, current-page states, reduced motion.
- Meaningful alt text and explicit image dimensions; lazy-load below-the-fold images.
- Unique titles and meta descriptions; canonical URLs on `https://matthewallen.me`; no empty or invalid metadata; no unverified structured data.
- No analytics or tracking other than the approved cookieless PostHog integration (see README), and no third-party cookies, external fonts or render-blocking third-party scripts. Keep `src/privacy.njk` accurate when changing what is collected.
- No GitHub path prefix: the site is served from a custom domain root.

## Validation

Before finishing a change, run `npm run build` with no errors or warnings. For build pipeline changes, also check that `npm run dev` rebuilds and reloads CSS, JavaScript and template edits. Remove any temporary test content.
