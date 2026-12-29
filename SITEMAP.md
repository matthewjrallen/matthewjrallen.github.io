# Matthew Allen — Website Sitemap

**Domain:** matthewallen.me  
**Date:** 19 December 2026  
**Status:** Proposed information architecture for review

## 1. Site structure

```text
Matthew Allen (/)
├── About (/about/)
├── Projects (/projects/)
│   ├── Happy Cakes (/projects/happy-cakes/)
│   ├── XyloBIND (/projects/xylobind/)
│   └── Future client case studies (/projects/{slug}/)
├── Tools (/tools/) — proposed navigation item
│   ├── macOS utilities (section)
│   │   ├── Dockyard
│   │   ├── Lookout
│   │   ├── Distil
│   │   ├── Isolate
│   │   ├── Unmoor
│   │   └── Relay
│   └── Editor extensions (section)
│       └── Ember & Tide
├── Uses (/uses/)
└── Contact (/contact/)

Supporting pages
├── Privacy policy (/privacy/) — as applicable
├── Cookie settings — existing footer action, not a page
└── 404 — not-found template
```

Tools listed below the Tools page are cards and in-page destinations, not separate pages at launch. Their primary actions lead to verified repositories as specified in the current Tools concept.

## 2. Navigation

| Placement | Items |
|---|---|
| Existing header | Home · About · Projects · Uses · Contact |
| Proposed header, if Tools is approved | Home · About · Projects · Tools · Uses · Contact |
| Footer | Bluesky · Mastodon · GitHub · LinkedIn · Cookie settings; Privacy policy if required |
| Project detail | Back to Projects; relevant case studies; Contact |
| Tools dock | In-page links to corresponding tool cards |

The wordmark links to Home. Preserve the existing header until the Tools navigation item is agreed. Use the same navigation order on mobile.

## 3. Page inventory

| Page | Proposed path | Purpose | Content |
|---|---|---|---|
| Home | `/` | Introduce Matthew and lead visitors to his work and contact details | Introduction, selected work (Happy Cakes and XyloBIND), expertise, testimonial, contact CTA |
| About | `/about/` | Establish credibility and explain Matthew's approach | Biography, experience, developer expertise, approach to accessibility and performance, contact CTA |
| Projects | `/projects/` | Discover client and professional work | Case study cards, summaries, technologies and dates |
| Happy Cakes | `/projects/happy-cakes/` | Present a specific client project | Brief, role, approach, authentic imagery, results where evidenced, testimonial if approved |
| XyloBIND | `/projects/xylobind/` | Present a specific client project | Brief, role, technical decisions, authentic imagery and evidenced outcomes |
| Tools | `/tools/` | Discover Matthew's independently developed utilities and extensions | Tool dock, macOS utilities, editor extensions, descriptions and outbound repository links |
| Uses | `/uses/` | Share Matthew's personal development setup | Hardware, development stack, editor, terminal, macOS utilities and other daily tools |
| Contact | `/contact/` | Make it straightforward to get in touch | Contact details or form, enquiry guidance, social links |
| Privacy | `/privacy/` | Explain applicable data handling | Actual website processing and relevant contact information; final content depends on implementation |
| Not found | HTTP 404 | Help visitors recover from broken links | Clear message, Home and Projects links |

**Projects** = websites and client/portfolio work. **Tools** = software Matthew creates. **Uses** = software and equipment Matthew uses. This keeps the purpose of each page distinct.

## 4. Tools destinations (provisional)

| Tool | Proposed in-page destination |
|---|---|
| Dockyard | `/tools/#dockyard` |
| Lookout | `/tools/#lookout` |
| Distil | `/tools/#distil` |
| Isolate | `/tools/#isolate` |
| Unmoor | `/tools/#unmoor` |
| Relay | `/tools/#relay` |
| Ember & Tide | `/tools/#ember-and-tide` |

Confirm the public availability and repository URLs before adding cards. Other projects can be added when suitable for publication; no separate detail pages are needed unless downloads, documentation or support justify them.

## 5. Templates for Figma and implementation

Design reusable templates rather than a new layout for every item.

| Template | Applies to | Existing design status |
|---|---|---|
| Homepage | Home | Desktop light/dark concepts exist |
| About | About | To design |
| Project listing | Projects | To design |
| Project detail | Happy Cakes, XyloBIND, future case studies | To design once and reuse |
| Tools listing | Tools | Desktop light/dark concepts exist; direction pending approval |
| Uses | Uses | To design |
| Contact | Contact | To design |
| Standard content | Privacy and future text-led pages | To design |
| Error | 404 | To design |

Create mobile variants and test the shared header/footer and reusable components across page types. Implement responsive styles desktop first (see [AGENTS.md](./AGENTS.md)). Follow the current design system rather than introducing new typography, palette or spacing decisions.

## 6. Launch scope and future growth

- **Core:** Home, About, Projects, the two case studies (when content is ready), Uses and Contact.
- **Proposed addition:** Tools, subject to approval of its name, content and navigation.
- **Supporting:** 404; privacy and cookie controls as applicable to the implemented website.
- **Later, only where needed:** individual tool pages, documentation, release notes, writing or articles. Do not add empty sections to the public navigation.

## 7. URL and indexing notes

- Proposed routes use lowercase, hyphen-separated slugs and trailing slashes. Confirm conventions against the existing site and redirect changed URLs when necessary.
- Give each published page a single canonical URL; use descriptive internal links from the homepage and navigation.
- Generate the XML sitemap from published, canonical, indexable pages in the implementation. Do not include draft content, fragment identifiers, external repositories, redirects or the 404 template.
- This document is a planning sitemap, not a verified inventory of currently live URLs or an XML sitemap for submission to search engines.

## 8. References and decisions pending

- Project `DESIGN.md` v1.2 and its latest continuation, `DESIGN(2).md` (17 December 2026), including the provisional Tools concept.
- `CHAT-STRUCTURE.md` (27 November 2026).
- [Existing Figma concepts](https://www.figma.com/design/Xznt1Z0aI5xxRFlZGWd9Gq).

Confirm the proposed routes, Tools navigation item and public app selection before implementation. No agreed design changes are made by this draft; update the living design reference and change log when the sitemap is approved.
