# matthewallen.me

Matthew Allen's personal website. The technical and design-system foundations are in place: final content and page designs are still to come.

## Technology

- [Eleventy](https://www.11ty.dev/) with Nunjucks templates and Markdown content
- Native CSS with custom properties and cascade layers
- ES modules and jQuery
- esbuild for bundling and minification
- Cookieless [PostHog analytics](#analytics)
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

`package.json` approves esbuild's install script for a specific version. After upgrading esbuild, run `npm install-scripts approve esbuild`. The install script of `core-js` (a `posthog-js` dependency) is denied, as it only prints a funding message.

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

`assets/js/main.js` initialises feature modules from `assets/js/modules/`. Each module imports jQuery itself (`import $ from "jquery";`), and esbuild bundles a single copy. jQuery is not exposed globally. Content and navigation must work without JavaScript. Dynamic `import()` calls are split into separate files under `assets/js/chunks/`.

## Analytics

[PostHog](https://posthog.com/docs/libraries/js) (EU Cloud) provides cookieless web analytics through the `posthog-js` package.

| File | Purpose |
|---|---|
| `assets/js/config/analytics.js` | Project token, hosts, production hostname and preference key |
| `assets/js/modules/analytics.js` | Loading, privacy checks, sanitising, link tracking and `trackEvent()` |
| `assets/js/modules/analytics-preference.js` | The on/off control on `/privacy/` |
| `src/privacy.njk` | Privacy policy |

### How it works

The SDK is a separate file, downloaded after the page only when **all** of these are true:

- the hostname is exactly `matthewallen.me` (so never on localhost, previews or staging)
- the token starts with `phc_`
- the browser sends neither Global Privacy Control nor Do Not Track
- the visitor has not turned analytics off, and `localStorage` is readable

It uses `cookieless_mode: "always"`, memory-only persistence and no person profiles. Autocapture, session replay, heatmaps, feature flags, surveys, exception capture, rage and dead clicks, web vitals, page-leave events and remote code loading are off. The slim build also leaves their code out, so turning one on needs an extension bundle as well as a setting.

Before an event is sent, query strings are removed apart from `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content`; fragments, ad click IDs and search keywords are removed; referrers from other sites are cut to their origin; and UTM values or path segments containing `@` are dropped or redacted. Do not put personal information in URLs, page titles or event properties.

### Setup

1. In [PostHog](https://eu.posthog.com), create a project on **EU Cloud** and copy its project token into `assets/js/config/analytics.js`. The token is public and safe to commit. Never add a personal API key (`phx_…`). No GitHub Actions secrets or workflow changes are needed.
2. Turn on **Settings → Project → Web analytics → Enable cookieless tracking** and save. PostHog rejects cookieless events until this is on.
3. In the project settings, turn on **Discard client IP data**.
4. Generate and sign the [data processing agreement](https://app.posthog.com/legal). The privacy policy relies on it.
5. Check the retention period. The privacy policy says one year (free plan); update it if the plan changes.

### Custom events

Links are tracked automatically, one event per click:

| Event | When |
|---|---|
| `app_download_clicked` | A `.dmg` or `.pkg` link, or a link marked with this event |
| `github_link_clicked` | A link to `github.com` or `gist.github.com` |
| `social_link_clicked` | A link to a known social network (see `socialPlatforms`) |
| `external_link_clicked` | Any other link to another website |

`data-analytics-event` overrides the automatic choice. Other `data-analytics-*` attributes become snake_case properties:

```html
<a href="https://github.com/matthewjrallen/example/releases/latest/download/Example.zip"
   data-analytics-event="app_download_clicked"
   data-analytics-app-name="Example">Download Example</a>
```

Mark every download that is not a `.dmg` or `.pkg`, and give each an `app_name`. The event records a click, not a completed download. For a social network the module does not know, set `data-analytics-event="social_link_clicked"` and `data-analytics-social-platform`.

The same attributes work on buttons. From JavaScript:

```js
import { trackEvent } from "./analytics.js";

trackEvent("contact_form_opened", { form_name: "enquiry" });
```

Use snake_case names, never include personal information, and describe any new kind of data in the privacy policy.

### Disabling analytics

- **For everyone:** set `token` to `""` in `assets/js/config/analytics.js`, deploy, and update the privacy policy.
- **For one browser:** use the control on `/privacy/`.

The opt-out is stored as `analytics-preference: "off"` in `localStorage`. PostHog ignores its own opt-out methods in cookieless mode, so the module never initialises the SDK, or stops it sending, by itself. Stopping an already loaded SDK relies on its internal `__loaded` flag: after upgrading `posthog-js`, check that nothing is sent after opting out.

### Verifying in production

1. Visit <https://matthewallen.me/?utm_source=test> with content blockers, GPC and DNT off.
2. In developer tools → **Network**, expect one request to `https://eu.i.posthog.com/e/` per page, and one for each tracked click. No request should go to another PostHog host.
3. In **Application** (or **Storage**), expect no cookies, local storage, session storage or IndexedDB entries.
4. In PostHog → **Activity**, check that `$pageview` has `$cookieless_mode: true`, a clean `$current_url` and `utm_source: test`.
5. Turn analytics off on `/privacy/` and confirm that no further requests appear.

Events from automated or headless browsers are discarded by the SDK's bot filter.

### Limitations of cookieless tracking

- Visitors are counted using a hash with a salt that changes daily, so returning visitors count again on a new day. Weekly and monthly unique numbers are inflated, and devices cannot be linked.
- People sharing an IP address and browser may be counted as one.
- There is no location data or server-side bot detection, so PostHog's world map is empty.
- Page-leave events are off, so bounce rate and visit duration are less accurate. Set `capture_pageleave: true` to change this.
- Content blockers, GPC, DNT and opting out reduce the totals. This is intentional: do not add a proxy or other workaround.

### Privacy law and prior consent

This setup reduces data collection; it does not by itself make the site compliant with UK GDPR, EU GDPR or PECR. It analyses without asking first and offers an opt-out. The UK's PECR exception for statistical purposes has conditions, and other countries, including many in the EU, may require consent. Check which rules apply to your visitors.

To require prior consent:

1. In `analytics.js`, make `readPreference()` return `"on"` only when the stored value is `"on"`, and `"off"` otherwise.
2. In `setAnalyticsEnabled()`, store `"on"` instead of removing the key.
3. Add a prompt with equally prominent accept and decline buttons that calls `setAnalyticsEnabled()`. It must follow [DESIGN.md](./DESIGN.md) and needs design approval.
4. Update the privacy policy's lawful basis to consent, including how to withdraw it.

## Design system documentation

- [DESIGN.md](./DESIGN.md): authoritative visual reference and change log.
- [SITEMAP.md](./SITEMAP.md): information architecture.
- [AGENTS.md](./AGENTS.md): persistent project instructions.
