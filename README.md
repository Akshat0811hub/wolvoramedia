# wolvoramedia

**Wolvora Media — Worth a replay.**

An independent digital marketing and technology studio website connecting creator campaigns, editorial content, web experiences, and operational software into one continuous story.

## Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export via `output: "export"`)
- **Language:** TypeScript + React 19
- **Styling:** Tailwind CSS v4 with custom editorial design tokens (`#FFF5E7` warm ivory, `#141311` ink, `#FF681D` tangerine, `#FFA2BA` guava, `#2848E8` ultramarine, `#DFFF59` citron)
- **Typography:** Bricolage Grotesque (display), Instrument Serif Italic (editorial accent), Plus Jakarta Sans (UI & body), JetBrains Mono (proof marks & tabular figures)
- **Single-source Content Model:** Structured service catalog (`src/data/services.ts`), case studies (`src/data/work.ts`), and journal articles (`src/data/journal.ts`) power navigation, the Services directory, all 18 service pages, sitemap, and the Contact brief builder.

## Local Development

```bash
npm install
npm run dev
```

Build the production static output (`out/`):

```bash
npm run build
```

## Deploying to Vercel

1. Import the GitHub repository (`Akshat0811hub/wolvoramedia`) in Vercel.
2. Vercel auto-detects Next.js and uses `vercel.json` (clean URLs, trailing slashes, and immutable asset caching).
3. Deploy — every route (`/`, `/work/*`, `/services/*`, `/about`, `/process`, `/journal/*`, `/contact`, `/privacy`, and `/404`) is pre-rendered and served instantaneously.

## Deploying to Hostinger

Because `next.config.ts` uses `output: "export"` and `trailingSlash: true`, `npm run build` outputs a pure static site in `out/` with `public/.htaccess` automatically copied into `out/.htaccess`:

- **Hostinger Git / Node Web App Hosting:** Connect `Akshat0811hub/wolvoramedia`, set build command `npm run build` and publish directory `out`.
- **Hostinger Shared / Cloud Hosting (`public_html`):** Run `npm run build` and upload the contents of `out/` into `public_html`. The included `.htaccess` handles clean URLs, custom `/404.html`, security headers, and static asset caching on Apache/LiteSpeed.
