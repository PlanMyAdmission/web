# Plan My Admission Website: Architecture

What the website is and why it is built this way. If a decision here changes, change this doc in the same pull request as the code.

Stack: Payload 3, Next.js 16, React 19, MongoDB (`@payloadcms/db-mongodb`), Google Cloud Storage, pnpm, TypeScript.

## 0. Content integrity

Never invent content or data: no fake students, testimonials, admit results, universities, counsellors, statistics, phone numbers or addresses. Not in pages, seed scripts, placeholders, OG images or structured data. If real content has not been provided, build the structure with the field empty or the section hidden, and ask for it.

## 1. What lives where

PMA is three repos. This one is the public site and its content dashboard.

| Concern                                                        | Owner                                         |
| -------------------------------------------------------------- | --------------------------------------------- |
| Pages, blog posts, categories, media, header, footer, SEO meta | This repo (Payload)                           |
| Leads, AI tool runs, staff accounts, email                     | The PMA server (`PlanMyAdmission/server`)     |
| Working leads and reviewing tool runs                          | The PMA admin (`PlanMyAdmission/admin`)       |
| Student log in, sign up, course search                         | Coursefinder, on `portal.planmyadmission.com` |
| Chat                                                           | A Duvi Studio agent, added with a script tag  |

The student portal is Coursefinder with PMA's branding, so this site only links to it. Its addresses live in `src/constants/studentPortal.ts`, which the header, the match results, the seed and the `/login`, `/sign-up`, `/register` and `/dashboard` redirects all use. Portal accounts and the results of the AI tools are not connected.

Payload holds content only. It never stores a lead or anything a visitor submits, except a cookie choice, which names nobody (section 9). Forms and AI tools call `/api/backend/...` on this site (`src/app/api/backend/[...path]/route.ts`), which passes a short allowlist of routes to the server's gateway. No backend URL or key reaches the browser. It gives each visitor a random id in an httpOnly cookie, so they can reopen their own results, refuses posts from other sites and passes on the visitor's IP for rate limiting. It lives under `/api/` because nginx never caches that path: anywhere else, one visitor's results could be served to another.

## 2. One app, one host

One Next.js app serves the public site and the Payload dashboard on `www.planmyadmission.com`. The dashboard is at `/admin`, sends `X-Robots-Tag: noindex, nofollow`, and is never cached by nginx. `admin.planmyadmission.com` is a different product: the staff admin for leads and tool runs (`PlanMyAdmission/admin`).

## 3. Content model

| Collection         | Holds                                                                                                                                                               | Access                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `pages`            | Block-built pages (`layout`), slug, SEO meta, drafts                                                                                                                | Public reads published only                   |
| `posts`            | Blog posts: title, slug, hero image, excerpt, rich text, author, categories, FAQs, sources, SEO meta, drafts. `origin` and `reviewNotes` are hidden from the public | Public reads published only                   |
| `categories`       | Blog categories                                                                                                                                                     | Public read                                   |
| `media`            | Images with alt text, photo credit and sizes                                                                                                                        | Public read                                   |
| `users`            | Content and SEO people who log in to the dashboard                                                                                                                  | Logged-in users only                          |
| `service-accounts` | API-key machines, scope `content:post` (for the server's blog writer)                                                                                               | Logged-in users only                          |
| `consent-records`  | Cookie choices: a random id, what was allowed, the Global Privacy Control flag and the policy version                                                               | Logged-in users read and delete, nobody edits |

Globals: `header` (navigation and the call to action), `footer` (tagline and link columns), `site-settings` (site name, default SEO meta, contact details, social links). Contact details live only here: the footer, the contact page, structured data and `llms.txt` all read them.

**What is not in Payload.** The AI tools, the university pages, contact, privacy and terms are code, because they are tied to the server or to law. University facts come from the server's `/tools/universities`, cached for an hour.

**One role.** Every logged-in dashboard user can create, edit, publish and delete everything (`src/access/isEditor.ts`). There are no admin, HR or SEO roles.

**Blog pipeline.** The server picks topics, writes posts and makes banners. It reads what exists from `GET /api/v1/posts` and sends each post to `POST /api/v1/posts/ingest` (`src/endpoints/v1/`), authenticated with a `content:post` service-account key. Payload converts the markdown to Lexical, saves the banner to `media` and creates a draft. The key can do nothing else: it can't publish, edit or use the normal collection API. The content team works through "Check before publishing" and publishes it here.

## 4. Storage

Uploads go to a private Google Cloud Storage bucket when `GCS_BUCKET` is set, under the `media/` prefix, and to local disk when it is not. Files are served through `src/app/media/[filename]/route.ts`, which streams from a short-lived signed URL, so the bucket itself stays private. Production and development use separate buckets.

## 5. Data flow and caching

- Server components read through the Payload Local API (`src/utilities/getPayload.ts`). The frontend never calls its own REST or GraphQL API.
- Reads are wrapped in `unstable_cache` with tags: per collection (`pages`, `posts`), per document (`page-<slug>`) and per global.
- `afterChange` and `afterDelete` hooks call `revalidateTag(tag, { expire: 0 })` (`src/utilities/revalidate.ts`), so publishing shows on the site at once.
- Content routes export `generateStaticParams` and render unknown slugs on demand. A missing or unpublished slug returns a real 404, never an empty page with a 200.
- Live preview and drafts go through `/next/preview`, which turns on Next's draft mode.

## 6. Search, AI answers and sharing

- Metadata comes from the Next.js Metadata API only. The root layout sets the title template, `en_IN` locale and default share image (`public/og-image.png`). University pages draw their own share image; guides use their banner.
- JSON-LD builders live in `src/seo/schema/`: the organisation and website on every page, plus articles with their sources, FAQs, breadcrumbs, universities, the free tools and the pricing plans. Everything refers to one `#organization` id.
- `sitemap.ts` lists pages, guides and every university with a description or official figures. Universities with neither are `noindex`. Search, filter and result pages are `noindex` too.
- `robots.ts` welcomes search and AI crawlers, and blocks `/admin`, `/api/` (except images) and `/next/`.
- `llms.txt` is a short map of the site for AI assistants; `llms-full.txt` is the full text of every guide.
- Each page answers its main question in the first lines, in text that is there without JavaScript.
- A visitor's results are private: `noindex`, no referrer, and only opened by their own browser or by the link in their email.

## 7. Errors and monitoring

`@sentry/nextjs` reports from the browser and the server when `NEXT_PUBLIC_SENTRY_DSN` is set, and stays off otherwise. `error.tsx` and `global-error.tsx` call `captureException`. `/healthz` answers the container health check.

## 8. Security

- Secrets live only in env files that are never committed. `PAYLOAD_SECRET` is rotated if it ever leaks.
- Access control lives on collection configs, never in route handlers. The one exception is `src/endpoints/v1/`, which checks the service account's scope itself so the key never gets collection access.
- The site accepts one public write into Payload, the cookie choice, through a server action that checks every field. All other visitor data goes to the server.

## 9. Cookie consent and analytics

Analytics is Google Tag Manager `GTM-PZ8GJLD4`, which holds GA4 (`G-79JBCMH5X8`) and Microsoft Clarity (`k3lnvsxob0`). **GTM loads only after a visitor accepts Analytics.** Before that, nothing reaches Google or Microsoft. It works the way DigiIQ's site does, and everything lives in `src/consent/`:

- `categories.ts` is the single registry: Necessary, Analytics and Marketing, each with its Google consent signals, its vendors and their cookies. The consent card and the privacy page both render from it. A category with no vendors (Marketing today) is hidden and never granted.
- The choice is a first-party cookie, `pma_consent`, kept for 6 months and read only in the browser, so pages stay cacheable. **Adding a tracker or changing what a category covers means raising `CONSENT_VERSION`**, which asks everyone again.
- `tagManager.ts` loads GTM with the consent signals and sends events through `trackEvent`, which does nothing unless GTM is loaded. Events never carry names, contact details or document text.
- Withdrawing sets consent to denied, deletes the analytics cookies and reloads the page, because Clarity can't be stopped in place.
- Every choice is saved in `consent-records` as proof, with no IP address or user agent.
- "Cookie settings" in the footer and on the privacy page reopens the card.

| Event           | Sent when                                          | Parameter                                                                                                                               |
| --------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `generate_lead` | Someone sends their contact details                | `lead_source`: `plan_form`, `contact_form`, `essay_review`, `resume_review`, `interview_review` or `university_match`, as on the server |
| `use_ai_tool`   | A document review or university match is delivered | `tool`: `essay_review`, `resume_review`, `interview_review` or `university_match`                                                       |

Page views come from GA4's enhanced measurement. Leads from the chat never pass through the site's code, so they are not counted here.

**What recordings can't show.** Forms, AI results and the chat carry `data-clarity-mask`. A result link holds a private `?key=`, so Clarity never starts on one, and GA4 redacts the `key` parameter. A new page that shows a visitor's own data needs the mask too.

In GTM, both tags also require `analytics_storage`, a second gate behind the loader. Leave `NEXT_PUBLIC_GTM_ID` empty in development.
