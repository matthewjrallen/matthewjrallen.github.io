# Matthew Allen — Website Design Reference

The authoritative reference for the visual design of [matthewallen.me](https://matthewallen.me). Consult it before making any visual change. When a change is approved, update both this file and the CSS, and add a [change log](#15-change-log) entry.

This document records foundations. It does not approve any unfinalised page design.

> [SITEMAP.md](./SITEMAP.md) refers to an earlier `DESIGN.md` v1.2 and `DESIGN(2).md`. Neither is in this repository, and nothing here has been reconciled with them.

## 1. Design principles

- Use semantic custom properties, not hardcoded values.
- Respect the visitor's font size, colour scheme and motion preferences.
- Lay out in normal document flow and adapt fluidly; no absolute positioning for page layout.
- Content and navigation work without JavaScript, including light and dark appearance.
- Self-host fonts and assets.
- Keep surfaces flat unless elevation is specified. Only interactive things move on hover.
- Use only approved fonts and artwork. Never invent substitute brand assets.

## 2. Brand identity

- **Mark:** a modular grid of four rounded square tiles. The approved SVG is not yet in the repository; do not recreate it from this description.
- **Wordmark:** Manrope 700, 24px.
- **Palette:** Indigo & Violet, the current working direction. **Final brand-colour approval is outstanding.** Do not add other palettes or alter these colours.

### Brand asset locations

Add each file only once approved, then register favicons in `icons` and the sharing image in `socialImage` in `src/_data/site.js`. Nothing is registered until then.

| Asset | Location |
|---|---|
| Logo SVG | `src/assets/images/logo.svg` |
| SVG favicon | `src/assets/icons/favicon.svg` |
| Apple touch icon | `src/assets/icons/apple-touch-icon.png` |
| Social sharing image | `src/assets/images/social.png` |

## 3. Font families and weights

| Family | Token | Purpose | Weights and styles |
|---|---|---|---|
| Manrope | `--font-heading` | Headings, wordmark, buttons, testimonials | 500, 600, 700 (variable) |
| Atkinson Hyperlegible | `--font-body` | Body, navigation, paragraphs, supporting text, inline links | 400, 700, each with italic |
| IBM Plex Mono | `--font-mono` | Eyebrows, technical metadata, project tags, dates, code | 400, 400 italic, 500 |

Use the original Atkinson Hyperlegible, not Atkinson Hyperlegible Next.

Fonts are WOFF2 files in `src/assets/fonts/`, declared in `assets/css/fonts.css` with `font-display: swap`. No font CDN or npm font package is used. All three are licensed under the SIL Open Font License 1.1; each `OFL.txt` must stay with its fonts.

| Family | Source | Notes |
|---|---|---|
| Manrope | [googlefonts/manrope](https://github.com/googlefonts/manrope) at `468c0db` | Upstream variable TTF compressed to WOFF2, without subsetting or other changes. No Reserved Font Name. |
| Atkinson Hyperlegible | [googlefonts/atkinson-hyperlegible](https://github.com/googlefonts/atkinson-hyperlegible) at `1cb3116` | Upstream web fonts, unmodified. |
| IBM Plex Mono | [IBM/plex](https://github.com/IBM/plex) release `@ibm/plex-mono@2.5.0` | Complete WOFF2 files, unmodified. "Plex" is a Reserved Font Name: do not subset or modify these files under that name. |

## 4. Typography scale

Pixel values assume the default 16px root size. Never set a pixel font size on `html`.

### Headings

All use Manrope with `-0.03em` letter spacing. Do not force line breaks or fixed text heights.

| Element | Desktop size | Weight | Line height |
|---|---|---|---|
| Display (`.display-heading`) | 72px | 700 | 1.0556 (76px) |
| H1 | 48px | 700 | 1.15 |
| H2 | 42px | 700 | 1.15 |
| H3 | 32px | 700 | 1.2 |
| H4 | 22px | 600 | 1.3 |
| H5 | 18px | 600 | 1.4 |
| H6 | 16px | 600 | 1.4 |

Display, H1 and H2 are fluid. The fluid minimum sizes and the H4–H6 specifications are provisional responsive guidance.

### Additional typography

| Style | Font | Desktop size | Weight | Line height | Implemented |
|---|---|---|---|---|---|
| Body | Atkinson Hyperlegible | 18px | 400 | 1.65 | `body` |
| Navigation | Atkinson Hyperlegible | 18px | 400 | 1.65 | Inherited from `body` |
| Lead paragraph | Atkinson Hyperlegible | 21px | 400 | 1.6 | `.lead` |
| Card description | Atkinson Hyperlegible | 20px | 400 | | With components |
| Footer links | Atkinson Hyperlegible | 14px | 400 | 1.5 | With components |
| Wordmark | Manrope | 24px (21px below 22.5rem) | 700 | | `.site-header__logo` |
| Project title | Manrope | 32px | 700 | | With components |
| Expertise title | Manrope | 28px | 700 | | With components |
| Contact heading | Manrope | 40px (fluid) | 700 | | With components |
| Testimonial quote | Manrope | 36px (fluid) | 500 | 1.3 | With components |
| Testimonial author | Manrope | 20px | 700 | | With components |
| Button label | Manrope | 18px | 500 | 1.3 | `.button` |
| Contact button | Manrope | 19px | 500 | 1.3 | `.button--contact` |
| Eyebrow (uppercase, `0.08em`) | IBM Plex Mono | 14px | 400 | 1.5 | `.eyebrow` |
| Metadata | IBM Plex Mono | 13px | 400 | 1.5 | `.metadata` |
| Date | IBM Plex Mono | 13px | 400 | 1.5 | `.project-date` |
| Project tags | IBM Plex Mono | 12px | 400 | 1.5 | `.project-tag` |

`pre`, `code`, `kbd` and `samp` use IBM Plex Mono. Markdown articles keep the browser's default content margins; do not remove margins globally without supplying article styles.

## 5. Colour palettes

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | `#F7F6FC` | `#15131D` | Page background |
| `--color-surface` | `#FFFFFF` | `#201D2B` | Cards and secondary buttons |
| `--color-hero` | `#E9E5FA` | `#29223D` | Hero and contact panels |
| `--color-ink` | `#211D35` | `#F6F2FF` | Primary text |
| `--color-muted` | `#615B73` | `#C0B8D1` | Secondary and supporting text |
| `--color-accent` | `#5142A9` | `#B7A5FF` | Interactive elements, links, brand accents |
| `--color-soft` | `#CCC0F6` | `#7861C2` | Decorative brand elements and artwork |
| `--color-line` | `#DCD7E9` | `#393348` | Subtle dividers and borders |
| `--color-on-accent` | `#FFFFFF` | `#201637` | Text on accent backgrounds |
| `--color-panel` | `#F0EDF8` | `#252131` | Testimonials and project artwork panels |

`--color-focus`, `--color-link` and `--color-link-visited` all reference `--color-accent`. There is no separate visited colour. Inline links stay underlined, so they never rely on colour alone.

### Theme behaviour

| State | Markup on `html` | Appearance |
|---|---|---|
| System (default) | no `data-theme` | Follows `prefers-color-scheme` |
| Explicit light | `data-theme="light"` | Always light |
| Explicit dark | `data-theme="dark"` | Always dark |

Each state sets the matching CSS `color-scheme`. The dark values appear twice in `themes.css` (system and explicit); change both together. A theme switcher is not yet designed or built.

## 6. CSS design tokens

| File | Contents |
|---|---|
| `assets/css/tokens.css` | Typography, spacing, dimensions, radii and motion |
| `assets/css/themes.css` | Semantic colours and shadows for light and dark |
| `assets/css/fonts.css` | `@font-face` declarations |

The CSS files hold the token values. Name groups are `--font-*`, `--weight-*`, `--text-*`, `--line-height-*`, `--letter-spacing-*`, `--space-*`, `--container-*`, `--header-height`, `--touch-target`, `--radius-*`, `--card-*`, `--nav-*`, `--color-*` and `--shadow-*`.

Fluid values:

| Token | Value |
|---|---|
| `--text-display` | `clamp(3rem, 6vw, 4.5rem)` |
| `--text-h1` | `clamp(2.25rem, 4vw, 3rem)` |
| `--text-h2` | `clamp(1.875rem, 3.5vw, 2.625rem)` |
| `--text-contact-title` | `clamp(1.875rem, 3.5vw, 2.5rem)` |
| `--text-quote` | `clamp(1.5rem, 3vw, 2.25rem)` |
| `--space-section` | `clamp(3.5rem, 7vw, 6rem)` |
| `--space-nav-to-hero` | `clamp(1.5rem, 4vw, 3rem)` |
| `--container-gutter` | `clamp(1.25rem, 4vw, 3rem)` |

## 7. Spacing scale

| Token | rem | px |
|---|---|---|
| `--space-1` | 0.25 | 4 |
| `--space-2` | 0.5 | 8 |
| `--space-3` | 0.75 | 12 |
| `--space-4` | 1 | 16 |
| `--space-5` | 1.25 | 20 |
| `--space-6` | 1.5 | 24 |
| `--space-8` | 2 | 32 |
| `--space-12` | 3 | 48 |
| `--space-16` | 4 | 64 |
| `--space-24` | 6 | 96 |

| Semantic token | Desktop | Use |
|---|---|---|
| `--space-section` | 96px | Between main sections |
| `--space-nav-to-hero` | 48px | Header to hero |
| `--space-eyebrow-heading` | 12px | Eyebrow to heading |
| `--space-heading-cards` | 32px | Heading to card grid |
| `--space-card-gap` | 24px | Card grid gap |
| `--space-footer` | 64px | Contact to footer |

## 8. Layout and container dimensions

- Reference viewport: 1440px.
- Main content width: 1232px (`--container-max: 77rem`).
- Outer desktop margins: 104px.
- Header height: 100px (`--header-height: 6.25rem`).
- Gutters are fluid (`--container-gutter`).

`assets/css/layouts/site.css` provides `.container` (also applied to the site header, main and footer) and `.section`, which separates adjacent sections by `--space-section`.

## 9. Corner radii

| Token | Size | Use |
|---|---|---|
| `--radius-button` | 12px | Buttons |
| `--radius-artwork` | 16px | Artwork |
| `--radius-expertise` | 20px | Expertise cards |
| `--radius-card` | 24px | Standard cards |
| `--radius-hero` | 28px | Hero |

## 10. Shadows and motion

Project cards, expertise cards and testimonials use the two-layer `--shadow-card`.

| Token | Light | Dark |
|---|---|---|
| `--shadow-card` | `0 2px 4px` at 3%, `0 8px 24px` at 5% of `rgb(33 29 53)` | `0 2px 4px` at 10%, `0 8px 24px` at 16% of black |
| `--shadow-card-hover` | `0 4px 8px` at 5%, `0 16px 32px` at 10% of `rgb(33 29 53)` | `0 4px 8px` at 15%, `0 16px 32px` at 26% of black |

Linked cards only:

- Move vertically by `--card-hover-lift` (-4px) and use `--shadow-card-hover`.
- Transition with `--card-transition` (200ms ease-out).
- Apply movement only on suitable pointer devices: `@media (hover: hover) and (pointer: fine)`.
- Apply movement only under `prefers-reduced-motion: no-preference`. The global reduced-motion rule removes the transition, not the movement.

Static cards do not lift. Hero surfaces, contact panels, navigation and buttons stay flat unless a later decision says otherwise.

The mobile navigation has its own motion; see [Header and navigation](#header-and-navigation).

## 11. Component design measurements

For later implementation; apart from the [header and navigation](#header-and-navigation) and [buttons](#buttons), none of these components is built yet.

| Item | Measurement |
|---|---|
| Navigation brand mark | 32px |
| Desktop hero brand mark | 280px |
| Hero radius | 28px |
| Hero padding (desktop) | 48px |
| Standard card radius | 24px |
| Expertise card radius | 20px |
| Artwork radius | 16px |
| Button radius | 12px |
| Hero button minimum height | 56px |
| Contact button minimum height | 52px |
| Project card artwork height (desktop) | 132px |
| Project grid (desktop) | Two columns |
| Expertise grid (desktop) | Three columns |

### Header and navigation

Implemented in `header.css`, `navigation.css` and `assets/js/modules/navigation.js`. Desktop and mobile share one set of markup. The header is flat, has a 1px `--color-line` bottom border and is not sticky.

**Breakpoint: 48rem** (768px at the default text size). The logo and five links need about 43rem, and about 47.5rem with the proposed Tools item. Because it is in rem, larger default text switches to the mobile layout sooner. The value appears in `navigation.css`, `header.css` and `navigation.js`; change them together.

| | Below 48rem | 48rem and above |
|---|---|---|
| Layout | Logo left, toggle right; links in a vertical list below | Logo left, links in a row on the right |
| Header block padding | `--space-4` above and below | `--space-4` above and below |
| Wordmark | May wrap; `--text-wordmark-compact` below 22.5rem, so it fits beside the toggle at 320px | `--text-wordmark`, one line |
| Link spacing | `--space-3` block padding (54px rows) | `--space-4` between links |

Links use the navigation typography (Atkinson Hyperlegible, 18px, 400, 1.65).

| State | Appearance |
|---|---|
| Default | `--color-muted`, no underline |
| Hover (hover-capable devices) | `--color-accent` |
| Current page or section (`aria-current`) | `--color-accent`; colour is the only visual cue |
| Focus | 2px `--color-focus` outline; inset on mobile links |

**Toggle:** a visible "Menu" label ("Close" when open) followed by a two-line icon that becomes an X. It has no background or border.

- Inherits the body typography and text colour.
- At least `--touch-target` (44px) high and wide. The icon aligns with the content gutter.
- Icon: 20px box, two 2px lines in `currentColor`, 6px between their centres.
- Both labels occupy the same space, so changing them moves nothing.

**Motion:** the links expand in normal flow (`grid-template-rows: 0fr` to `1fr`) with a fade, pushing content down. The icon moves with them.

| Token | Value |
|---|---|
| `--nav-transition-open` | 225ms ease-out |
| `--nav-transition-close` | 175ms ease-out |

Menu transitions run only after a user action, never on page load or breakpoint changes. With reduced motion, the state changes instantly. There is no overlay, drawer or scroll lock.

**Accessibility**

- A disclosure, not an ARIA menu: a `button` with `aria-expanded` and `aria-controls`, followed by the `nav` list.
- Focus stays on the toggle when opening; Tab then moves to the first link. Focus is not trapped.
- Closed links are `inert` and hidden, so they cannot be focused or read by assistive technology.
- Escape closes the menu and returns focus to the toggle. Selecting a link or clicking outside also closes it.
- Crossing the breakpoint closes the menu. Focus that would be hidden moves to the toggle.

**Progressive enhancement**

- Without JavaScript the links are always visible and there is no toggle. Desktop navigation needs no JavaScript.
- The toggle appears, and the links collapse, only after the module initialises.
- A small inline script in `head.njk` hides the mobile links while the module loads, to avoid a flash. They reappear if it does not initialise by `DOMContentLoaded`, or after 4 seconds if the request stalls.

### Buttons

Implemented in `button.css`. Apply `.button`, then any modifiers. Works on links and `button` elements.

- At least 190px wide and 56px high.
- Padding: `--space-3` block, `--space-5` at the start, `--space-4` at the end.
- `--radius-button`, 1px border (transparent unless outlined, so forced-colours mode still shows an edge), flat.
- Label and icon sit at opposite ends, at least `--space-4` apart.

| Class | Background | Text |
|---|---|---|
| `.button` | `--color-accent` | `--color-on-accent` |
| `.button--secondary` | `--color-surface` | `--color-ink` |
| `.button--soft` | `--color-soft` | `--color-ink` |
| `.button--outline` | Transparent, `--color-accent` border | `--color-accent` |

`.button--soft` conflicts with the [contrast rules](#13-accessibility-requirements) in dark mode. Do not use it until that is resolved.

| Modifier | Effect |
|---|---|
| `.button--contact` | At least 200px wide and `--button-min-height` (52px) high; contact button type size |
| `.button--arrow-right` | 24px trailing arrow (`/assets/icons/arrow-right.svg`) in the text colour |
| `.button--arrow-up-right` | The same arrow, rotated -45 degrees |

| State | Appearance |
|---|---|
| Hover (hover-capable devices) | Background mixed with 10% of the text colour; outline buttons take a 10% accent tint |
| Hover motion | Right arrow moves 4px right; up-right arrow moves 3px up and right |
| Focus | Global outline |
| Disabled | 50% opacity, no hover change |

Transitions take 200ms ease-out. With reduced motion there is no movement or transition.

The privacy page's analytics preference control uses `.button--arrow-right`. A text status above it states whether analytics is on, so state never relies on colour.

The footer's "Privacy policy" link looks like the other footer links. On the privacy page it uses `--color-accent` (`aria-current="page"`).

## 12. Responsive implementation guidance

**Write desktop first.** Base styles target wide screens; adapt them for narrower ones with `@media (width < …)`. Do not use `min-width` or `width >= …` queries, including in JavaScript `matchMedia`. Feature queries such as `prefers-reduced-motion` and `hover` are unaffected.

**Responsive component layouts are provisional until designed and tested.**

The existing proposals use approximate breakpoints of 56rem and 40rem. Treat them as guidance, not fixed requirements, and settle behaviour when each component is built. Prefer fluid values and container queries where they serve better. The [header and navigation](#header-and-navigation) are settled at 48rem.

## 13. Accessibility requirements

- WCAG 2.2 AA.
- Global `border-box` sizing; responsive images and SVGs; form controls inherit typography.
- Visible keyboard focus using `--color-focus`.
- Respect `prefers-reduced-motion`.
- Code blocks scroll horizontally.
- `.visually-hidden` for assistive-technology-only content.
- Text must remain resizable by the browser.
- Semantic, logical heading hierarchy.

### Contrast (checked 29 December 2026)

| Pairing | Lowest light ratio | Lowest dark ratio | Result |
|---|---|---|---|
| Ink on bg, surface, hero, panel | 13.20 | 13.71 | Pass |
| Muted on bg, surface, hero, panel | 5.24 | 7.92 | Pass |
| Accent (links, focus) on bg, surface, hero, panel | 6.31 | 7.08 | Pass |
| On-accent on accent | 7.77 | 7.99 | Pass |
| Ink on soft | 9.63 | 4.45 | **Fails for normal-size text in dark mode** (4.5 required) |
| Soft against bg, surface, hero, panel | 1.37 | 3.08 | **Fails 3:1 in light mode** |
| Line against bg, surface, hero, panel | 1.14 | 1.25 | **Fails 3:1 in both modes** |

The palette is unchanged. Consequently:

- Do not place normal-size text on `--color-soft`, and do not use it as a text colour.
- Use `soft` and `line` decoratively only. They cannot be the sole indicator of a control's boundary or state.

## 14. Outstanding design decisions

- Final brand-colour approval.
- A non-colour cue for the current navigation link (WCAG 1.4.1).
- `.button--soft` text contrast in dark mode (4.45:1; 4.5:1 required).
- Approved logo SVG, favicons and social sharing image.
- **Heading hierarchy on narrower screens:** H3 is fixed at 32px, while H2 falls below that under about 915px wide, to 30px. H3 and project titles can therefore appear larger than H2.
- Text colour for eyebrows, metadata, dates and tags (they currently inherit).
- Line heights marked blank in [Additional typography](#additional-typography).
- Responsive component layouts and breakpoints, other than the header and navigation.
- Theme switcher interface.
- The Tools page and navigation item (see [SITEMAP.md](./SITEMAP.md)).
- Reconciliation with the earlier design documents noted at the top.

## 15. Change log

### 30 December 2026

- Added the privacy page's analytics preference button and the `--button-min-height` token.
- Added the shared [button component](#buttons) and arrow icon, replacing the analytics preference button's own style. That button is now 56px high and has an arrow.
- Added the footer "Privacy policy" link and its current-page colour.

### 29 December 2026

- Created this reference from the design-system foundations brief.
- Implemented the foundations in CSS: self-hosted fonts, design tokens, Indigo & Violet light and dark themes, global typography, typography classes, and container and section primitives.
- Replaced the provisional browser-default tokens.
- Added tokens for values the brief specified without one: `--text-quote-author`, `--line-height-h4` and `--line-height-minor-heading`.
- Implemented [header and navigation](#header-and-navigation): desktop link row and a mobile inline disclosure at 48rem.
- Removed decorative navigation styling: underlines, dividers, pressed tints, toggle typography and hover, and colour transitions.
- Adopted [desktop-first](#12-responsive-implementation-guidance) responsive styles and rewrote the header and navigation to match.
- Added `--text-wordmark-compact`, `--touch-target`, `--nav-transition-open` and `--nav-transition-close`.
