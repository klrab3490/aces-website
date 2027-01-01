# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

This is the website for ACES, the CSE department student association at Sahrdaya College. It is a Next.js 16 App Router site (React 19, Turbopack) written in plain JavaScript/JSX (no TypeScript). It uses Tailwind CSS v4, shadcn/ui (Base UI primitives) and `motion`, and is deployed on Vercel. Site content (events, projects, team, faculty, clubs, achievements, stats) comes from Supabase and is edited with the ACES Manager desktop app; see "Content and the CMS" below. Study materials are still hardcoded pages.

## Commands

The package manager is pnpm (pinned via `packageManager` in package.json).

```bash
pnpm install
pnpm dev         # dev server at http://localhost:3000
pnpm build       # production build; use this to verify changes
pnpm start       # serve the production build
pnpm lint        # ESLint (pnpm lint:fix to auto-fix)
pnpm format      # Prettier, writes changes (pnpm format:check to verify)
pnpm check       # lint + format check + website build + desktop build, same as CI
pnpm dlx shadcn@latest add <component>   # add a shadcn/ui component
pnpm desktop     # run the ACES Manager desktop app (Tauri dev)
pnpm seed        # copy data/*.js into Supabase (see below)
```

There is no test suite. Linting is ESLint 9 flat config (`eslint.config.mjs`: `eslint-config-next/core-web-vitals` plus `eslint-config-prettier`, with Next-only rules off for `apps/desktop`); Next 16 removed `next lint`, so it runs through the ESLint CLI. ESLint is pinned to 9 because eslint-config-next's plugins don't support 10 yet. Formatting is Prettier (`.prettierrc.json`, with `prettier-plugin-tailwindcss` sorting classes; print width 110). Run `pnpm check` before opening a PR; CI (`.github/workflows/ci.yml`) runs the same steps. The React Compiler lint rules are on: don't create components during render (use `DynamicIcon` from `lib/icons.js` for icons by name) and don't call setState synchronously in effects.

`main` is protected: changes land through squash-merged pull requests that need a passing Vercel check, and merged branches are deleted automatically. Use Conventional Commits. Contributor-facing docs are README.md, CONTRIBUTING.md, SECURITY.md and CODE_OF_CONDUCT.md; keep them in step with architecture changes.

## Architecture

- **Imports** use `@/*` (the repo root, e.g. `@/components/ui/button`, `@/lib/utils`). The older `@components/*`, `@lib/*` and `@public/*` aliases in `jsconfig.json` still resolve.
- **Server vs client:** `app/layout.js` and every `page.js` are server components, and each page exports its own `metadata`. The root layout defines a title template (`%s · ACES`), so page titles should not repeat "ACES". Anything that needs hooks, `motion` or Swiper goes in a `"use client"` component. A server component can't import plain data from a `"use client"` file, because it gets a client reference instead. Shared data such as the nav links lives in `lib/nav.js` for that reason.
- **Theming:** `next-themes` (`components/theme-provider.jsx`) toggles a `.dark` class on `<html>`. Colours are shadcn CSS variables defined in `styles/globals.css` (`:root` and `.dark`). The brand indigo is `--primary`. Use token classes (`bg-background`, `text-muted-foreground`, `border`, `text-primary`) and the `dark:` variant, never hardcoded colours. There is no `tailwind.config.js`: theme settings go in `@theme inline` in `globals.css`. Fonts are Inter (`--font-body`, i.e. `font-sans`) and Space Grotesk (`--font-display`, i.e. `font-heading`, applied to h1–h4), loaded with `next/font` in the layout.
- **shadcn/ui** components live in `components/ui/` and are built on `@base-ui/react`, not Radix. To render a button as a link, use `render`: `<Button render={<Link href="/x" />} nativeButton={false}>`, not `asChild`. After running `shadcn add`, check that new files import `cn` from `@/lib/utils`: the CLI has written `from "cn"` instead, which pulls in an unrelated npm package.
- **Motion:** `components/motion/reveal.jsx` provides `Reveal` and `Stagger`/`StaggerItem`, which are scroll-triggered entrances that respect reduced-motion settings. Server pages can use them as wrappers. The navbar's active pill uses a `layoutId` animation.
- **Shared building blocks:** `PageHeader`/`SectionHeading` (`components/page-header.jsx`), `ImageCarousel` (a Swiper coverflow carousel used for events, achievements and gallery), and `PersonCard` (team and faculty; it shows initials when there's no photo and hides placeholder links like `"a"` or `"mailto: @…"`).
- **Content components take props.** Faculty, team, project, event, club and achievement cards receive their data from the page, which loads it through `lib/content.js`. They no longer hold data inline. Images are either static imports (fallback data, with a blur placeholder) or Supabase storage URLs.
- **Study materials** are routed as `app/studymaterial/S{1-8}/{Notes|PreYearQuestion}/{COURSECODE}/page.js` (KTU course codes such as `CST201`):
  - `app/studymaterial/layout.js` wraps all of them in a `.study` class. Its rules in `globals.css` style the list links, titles and Drive iframes, so the many copy-paste course pages don't need per-page styling. The legacy `head_text`/`flex-center` classes they use are kept as `@utility` definitions.
  - Each semester page lists its course links by hand. Adding a course means creating its page directory and also adding the link to the semester page.
  - Course pages contain one block per module, with the syllabus bullets and a Google Drive `/preview` iframe. Many course and `Notes/page.js` pages are still placeholder stubs.

## SEO

- Site facts (name, URL, description, social links) live in `lib/site.js`; `NEXT_PUBLIC_SITE_URL` overrides the default `https://aces-web.vercel.app`. The root layout sets `metadataBase`, Open Graph and Twitter defaults.
- Pages export metadata through helpers in `lib/seo.js`: `pageMetadata({ title, description, path })` for top-level pages and `studyMetadata({ semester, kind, code, name, stub })` for study material. Page-level `openGraph`/`twitter` objects replace the layout's instead of merging, so always go through `pageMetadata`, which repeats the shared image and card type.
- Study pages that are still placeholders carry `stub: true`: they render `noindex` and `app/sitemap.js` skips them (it scans `app/**/page.js` for that text). Remove the flag when a page gets real content.
- Generated routes: `app/sitemap.js`, `app/robots.js`, `app/manifest.js`, `app/opengraph-image.js` (the social preview card, built with `next/og`), plus `app/icon.png` and `app/apple-icon.png`.
- Structured data goes through `components/json-ld.jsx`: the home page has the organisation and website (`organizationJsonLd`), the events page lists dated events (`eventsJsonLd`).

## Content and the CMS

This repo is a pnpm workspace: the website at the root, `apps/desktop` (the ACES Manager desktop app, Tauri 2 + Vite + React + shadcn), and `packages/content` (the shared content model and seed script).

- **Source of content:** the hosted Supabase project `aces-website` (ref `wojmloemunwtobsklqyk`, ap-south-1). Schema and RLS are in `supabase/migrations/`; auth settings (allow-list hook, OTP email template) are in `supabase/config.jsonc`. The repo is linked, so `supabase db push --remote` and `supabase config push --remote` target production.
- **Website reads** go through `lib/content.js` (server-only), which fetches published rows over PostgREST with the publishable key and the `content` cache tag. Pages are async server components that pass data to components as props. If the Supabase env vars are missing or the fetch fails, it falls back to `data/*.js`, so the site always builds.
- **Publishing:** the desktop app calls `POST /api/revalidate` with the editor's access token after each save. The route checks editor access by reading `editors` with that token (RLS only returns rows to editors), then runs `revalidateTag("content", "max")`.
- **Access model:** `public.editors` is the allow-list (`editor` or `admin`). The `before-user-created` hook `public.hook_editor_allowlist` rejects sign-ups from other emails. RLS helpers `private.is_editor()`/`private.is_admin()` key off the verified JWT email claim. Visitors can read rows where `published`; editors can read and write everything; admins manage `editors`. Images go in the public `media` bucket.
- **Changing the content model:** add a migration (`supabase migration new <name>`), update `packages/content/collections.js` (the desktop forms are generated from it), the row mapper in `lib/content.js`, the seed mapping in `packages/content/scripts/seed.mjs`, and the fallback file in `data/`.
- **`data/*.js`** is the fallback and the seed source. Entries marked `sample: true` become `is_sample` rows (shown with a "Sample" badge in the app). `pnpm seed` copies `data/` into Supabase (it needs `SUPABASE_URL` and `SUPABASE_SECRET_KEY`; `--reset` replaces rows, `--admin <email>` adds an admin).
- Icons are referenced by name and resolved through `lib/icons.js` (website) and `apps/desktop/src/lib/icons.js`; the allowed names are `ICONS` in `packages/content/collections.js`.
- **Env:** see `.env.example`. The website needs `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, including in Vercel. The desktop app reads `VITE_*` from the root `.env.local` at build time.
- **Setup status:** the hosted project has the schema, seed data, RLS, a custom SMTP provider (set in the dashboard, not in config.jsonc) and the pushed auth config (OTP template, allow-list hook, site URL). Sign-in from ACES Manager works. Still pending: the Supabase env vars in Vercel, so the live site serves `data/` for now. Steps are in `apps/desktop/README.md` under "Finishing production setup".
- **Local Supabase:** `supabase start` runs the full stack in Docker with the migration applied. The local mail catcher (Mailpit) at http://127.0.0.1:54324 shows OTP emails.
