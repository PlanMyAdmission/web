# Plan My Admission Website: Engineering

How code is written here: folders, naming, rules and workflows. [ARCHITECTURE.md](ARCHITECTURE.md) covers what is built and why; [DESIGN.md](DESIGN.md) covers how it looks.

## 1. Folder structure

```text
src/
  app/
    (frontend)/        public site: home, about, pricing, contact, blog, universities, tools, privacy, terms, [...slug], next/preview
    (payload)/         generated Payload dashboard and API routes; do not hand-edit
    api/backend/       passes forms and AI tool calls to the PMA server
    llms.txt/  llms-full.txt/  healthz/  media/[filename]/
    manifest.ts  robots.ts  sitemap.ts  favicon.ico  icon.svg  apple-icon.png
  access/              isUser, isEditor, publishedOrEditor, hasScope
  actions/             server actions: recordConsent
  blocks/              one folder per block (config.ts, Component.tsx, styles.module.css) and RenderBlocks.tsx
  collections/         one file per collection
  components/
    ui/                buttons, tags, icons, FAQ, headings, prose: no data, no state
    layout/            header, footer, brand, social links
    forms/             fields, contact and consent fields, the two enquiry forms
    tools/             the document, resume and LOR, and interview reviewers and the matchmaker: forms, reports, unlock
    legal/             the privacy and terms layout
  consent/             cookie consent and the Tag Manager loader (ARCHITECTURE section 9)
  constants/           option lists shared by forms, collections and reports
  endpoints/v1/        the server's API for posts: list and ingest
  fields/              shared field factories: slug, link, seoMeta, iconField
  globals/             Header, Footer, SiteSettings
  seed/                pnpm seed: the real launch content, its images and guides
  seo/                 serverURL and schema/
  styles/              tokens.css and layout.module.css
  types/tools.ts       what the PMA server returns
  utilities/           data loading, formatting, the backend client
  payload.config.ts
  payload-types.ts     generated; commit it, never hand-edit
```

Placement rules:

- New section on a page: a folder in `blocks/`, registered on the collection, plus one line in `RenderBlocks.tsx`.
- New content type: a file in `collections/`, a route folder, a builder in `seo/schema/` and an entry in `sitemap.ts`.
- Client components only where the visitor interacts: the header menu, forms, tool reports and the video player.
- `composes` only works on a plain class selector, never on `.a b` or `.a > b`.
- One concern per file. Split a file before it grows past about 200 lines.

## 2. Naming

| Thing                      | Convention                       | Example                                      |
| -------------------------- | -------------------------------- | -------------------------------------------- |
| Collection file and export | PascalCase plural                | `collections/Posts.ts`, `export const Posts` |
| Collection slug            | kebab-case plural                | `posts`, `service-accounts`                  |
| Global                     | PascalCase file, kebab-case slug | `globals/SiteSettings.ts`, `site-settings`   |
| Field names                | camelCase                        | `publishedAt`, `heroImage`                   |
| Block folder and component | PascalCase                       | `blocks/Hero/Component.tsx`                  |
| Block slug                 | camelCase                        | `mediaFeature`                               |
| Routes and folders         | kebab-case                       | `app/(frontend)/blog/`                       |
| CSS Module classes         | camelCase                        | `styles.cardMedia`                           |
| Design tokens              | `--kebab-case`                   | `--radius-pill`                              |
| Env vars                   | SCREAMING_SNAKE_CASE             | `GCS_BUCKET`                                 |

A name says what the thing is (`revalidate.ts`, never `helpers.ts`). No abbreviations.

## 3. Code rules

1. TypeScript everywhere. Types come from `payload-types.ts`: run `pnpm generate:types` after any schema change and commit the result.
2. No comments. The one exception is a single line explaining a non-obvious reason, such as an upstream bug, ideally with its URL.
3. No abstraction before the second real use.
4. CSS Modules only, and module files use tokens only: no raw hex, no raw pixel values for spacing or type. A missing value becomes a token in `tokens.css` first. Write a `-webkit-` prefixed property before its standard one, because the CSS optimiser keeps only the last of an identical pair.
5. Server components by default, reading through the Local API.
6. No invented content anywhere (ARCHITECTURE section 0).
7. Access control lives on collection configs.
8. No automated tests and no test tooling. Verify a change by running the site and using the page in a browser.
9. No em dashes in code, copy or docs.

## 4. Database

MongoDB through Payload. Each collection slug is a Mongo collection of the same name; collections with drafts also get `_<slug>_versions`. Relationships store ObjectIds. Globals share one `globals` collection. Never query Mongo directly: go through the Local API so access control, hooks and validation run.

## 5. Environment

| Var                                                              | Purpose                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SERVER_URL`                                         | Canonical origin; feeds `serverURL` and `metadataBase`    |
| `PAYLOAD_SECRET`                                                 | Payload's signing secret                                  |
| `DATABASE_URL`                                                   | MongoDB connection string                                 |
| `GCS_BUCKET`, `GCS_PROJECT_ID`, `GOOGLE_APPLICATION_CREDENTIALS` | Media storage; leave `GCS_BUCKET` empty to use local disk |
| `PMA_API_URL`                                                    | The PMA server's gateway, called only from the server     |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`                        | The first dashboard user, read by `pnpm seed`             |
| `NEXT_PUBLIC_SENTRY_DSN`                                         | Turns Sentry on when set                                  |
| `NEXT_PUBLIC_GTM_ID`                                             | Google Tag Manager container; leave empty in dev          |

Real values live in `.env` (dev) and `prod.env` (production), both ignored by git. `.env.example` lists every variable.

## 6. Workflows

- Dev: `pnpm dev`, then the site at `http://localhost:3000` and the dashboard at `/admin`. Mongo comes from `docker compose up -d mongo`.
- First run: set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`, then `pnpm seed`. It creates the dashboard user, the pages and the four launch guides. Running it again resets the pages to the launch copy, and leaves guides alone.
- Schema change: edit the config, run `pnpm generate:types` and `pnpm generate:importmap`, commit the generated files with it.
- Before pushing: `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`.
- Production: `docker-compose.prod.yml` runs Mongo and the site, published on `127.0.0.1:9600`.
- Commits: Conventional Commits, one line, ending with the Kaneo ticket, for example `feat: add tools hub page (MAR-4)`.
