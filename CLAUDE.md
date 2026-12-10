# WIPLabs — CLAUDE.md

Portfolio and landing site for WIPLabs apps, built with [Astro](https://astro.build) and deployed on Vercel.

## Stack

- **Framework:** Astro 7 (requires Node >= 22.23.4, pinned via `engines` in package.json)
- **Deployment:** Vercel (with `@vercel/analytics` and `@vercel/speed-insights`)
- **Styling:** Plain CSS inside `.astro` component `<style>` blocks
- **Fonts:** Syne (headings/labels), system stack (body)

## Whitespace gotcha (Astro 5+)

HTML compression drops the line break between text and an element on the next line, so
`contact us at:` ⏎ `<a …>` renders as `contact us at:hello@…`. End such lines with `{' '}`.

## Local dev

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build → dist/
npm run preview   # preview production build locally
```

## Project structure

```
src/
  data/
    apps.js          # Single source of truth for all app metadata
  layouts/
    BaseLayout.astro # Shared HTML shell (nav, footer, SEO, schema)
  pages/
    index.astro                          # Homepage
    about.astro                          # About page
    support.astro                        # Support page
    apps/
      index.astro                        # All-apps listing
      [slug]/
        index.astro                      # App detail page
        privacy-policy.astro             # Privacy policy
        terms.astro                      # Terms of use
public/
  icons/            # App icons (local fallback)
  screenshots/      # App screenshots used in hero sections
```

## Adding a new app

1. **Add an entry to `src/data/apps.js`** — fill in all fields (see existing entries for reference).
2. **Create `src/pages/apps/[slug]/`** with at minimum:
   - `index.astro` — app detail page
   - `privacy-policy.astro`
   - `terms.astro` (if needed)
3. Add screenshots to `public/screenshots/[slug]/` if the page uses a hero image carousel.

## App metadata fields (`apps.js`)

| Field | Description |
|---|---|
| `slug` | URL path segment (`/apps/[slug]`) |
| `name` | Display name |
| `tagline` | Short one-liner |
| `description` | Longer description for the detail page |
| `platform` | `['iOS']`, `['Android']`, `['iOS', 'Android']`, or `['Web']` |
| `status` | `'live'` / `'wip'` / `'coming-soon'` |
| `version` | Current version string — **auto-synced from the App Store at build time** for apps with `appStoreId`; the value here is only the fallback |
| `languages` | Array of language names |
| `supportEmail` | Support contact |
| `appIcon` | 100×100 App Store CDN URL — auto-synced (`artworkUrl100`); value here is the fallback |
| `updatedAt` | *Set by the sync, not by hand* — `YYYY-MM-DD` of the current App Store version |
| `rating` | *Set by the sync, not by hand* — `{ value, count }` from the TR App Store; feeds the visible rating and `aggregateRating` schema |
| `appStoreId` | Numeric App Store ID (used for schema markup) |
| `storeLinks.ios` | App Store URL (or `null`) |
| `storeLinks.android` | Google Play URL (or `null`) |
| `webUrl` | External web app URL (for `['Web']` platform apps) |
| `hasDataDeletion` | `true` if there is a data-deletion page |
| `note` | Optional internal note shown on detail page |

## App Store sync

`src/data/appStore.js` calls the public iTunes lookup API (`country=tr`) once per build via a top-level `await` in `apps.js`, refreshing `version`, `updatedAt`, `appIcon` and `rating`. If the lookup fails the build continues with the values in `apps.js`.

The site is static, so values only refresh on a build. `.github/workflows/daily-rebuild.yml` POSTs to a Vercel deploy hook every day at 07:00 Istanbul time (secret: `VERCEL_DEPLOY_HOOK_URL`; skips if unset).

## Apps

| App | Status | Platforms |
|---|---|---|
| Trace Order | Live | iOS, Android |
| Bade Daily List | Live | iOS |
| Gratefuly Journal | Live | iOS, Android |
| HukukAI | Live | iOS, Android |
| OpsCanary | Live | Web |
| SGEO Digital | Live | Web |
