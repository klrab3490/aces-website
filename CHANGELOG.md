# Changelog

Notable changes to this project. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- ACES Manager desktop app (Tauri) for editing site content, with email-code sign-in for allow-listed editors.
- Supabase backend: content tables with Row Level Security, an editors allow-list, and image storage.
- The website reads content from Supabase and refreshes within a minute of an edit, falling back to `data/`.
- `data/` content folder with sample entries, and KTU Lab Work among the projects.
- ESLint (Next.js rules) and Prettier, with `pnpm lint`, `pnpm format` and `pnpm check`; CI runs all three plus both builds.
- Farewell 2026 event and the 2026 Arts & Sports overall championship, from the official Instagram.
- SEO: sitemap, robots.txt, canonical URLs, Open Graph and Twitter previews with a generated share image, structured data for the organisation and events, a web app manifest and icons, and descriptive titles for every study-material page (placeholder pages are kept out of search results).
- Open-source project files: license, contributing guide, code of conduct, security policy, issue and PR
  templates, CI and Dependabot.

### Known limitations

- The live site serves the fallback content in `data/` until the Supabase environment variables are set in Vercel.

## [0.2.0] - 2027-01-01

### Changed

- Redesigned the site with shadcn/ui, Motion and a new theme based on the ACES brand colours.
- Upgraded to Next.js 16, React 19 and Tailwind CSS 4, and switched to pnpm.
- Dark mode now follows the system setting and is remembered between visits.

### Removed

- Unused dependencies (Material Tailwind, Framer Motion, cross-env, css-loader, webpack).

## [0.1.0] - 2023-10-05

- First version of the ACES department website.

[Unreleased]: https://github.com/klrab3490/aces-website/compare/e3a387b...HEAD
