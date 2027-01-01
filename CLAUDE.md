# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

This is the website for ACES, the CSE department student association at Sahrdaya College. It is a Next.js 16 App Router site (React 19, Turbopack) written in plain JavaScript/JSX (no TypeScript). It uses Tailwind CSS v4, shadcn/ui (Base UI primitives) and `motion`, and is deployed on Vercel. It has no backend, database or API routes: every piece of content is hardcoded in the source.

## Commands

The package manager is pnpm (pinned via `packageManager` in package.json).

```bash
pnpm install
pnpm dev         # dev server at http://localhost:3000
pnpm build       # production build; use this to verify changes
pnpm start       # serve the production build
pnpm dlx shadcn@latest add <component>   # add a shadcn/ui component
```

There is no test suite and no linter (Next 16 removed `next lint`). `pnpm build` is the check.

## Architecture

- **Imports** use `@/*` (the repo root, e.g. `@/components/ui/button`, `@/lib/utils`). The older `@components/*`, `@lib/*` and `@public/*` aliases in `jsconfig.json` still resolve.
- **Server vs client:** `app/layout.js` and every `page.js` are server components, and each page exports its own `metadata`. The root layout defines a title template (`%s · ACES`), so page titles should not repeat "ACES". Anything that needs hooks, `motion` or Swiper goes in a `"use client"` component. A server component can't import plain data from a `"use client"` file, because it gets a client reference instead. Shared data such as the nav links lives in `lib/nav.js` for that reason.
- **Theming:** `next-themes` (`components/theme-provider.jsx`) toggles a `.dark` class on `<html>`. Colours are shadcn CSS variables defined in `styles/globals.css` (`:root` and `.dark`). The brand indigo is `--primary`. Use token classes (`bg-background`, `text-muted-foreground`, `border`, `text-primary`) and the `dark:` variant, never hardcoded colours. There is no `tailwind.config.js`: theme settings go in `@theme inline` in `globals.css`. Fonts are Inter (`--font-body`, i.e. `font-sans`) and Space Grotesk (`--font-display`, i.e. `font-heading`, applied to h1–h4), loaded with `next/font` in the layout.
- **shadcn/ui** components live in `components/ui/` and are built on `@base-ui/react`, not Radix. To render a button as a link, use `render`: `<Button render={<Link href="/x" />} nativeButton={false}>`, not `asChild`. After running `shadcn add`, check that new files import `cn` from `@/lib/utils`: the CLI has written `from "cn"` instead, which pulls in an unrelated npm package.
- **Motion:** `components/motion/reveal.jsx` provides `Reveal` and `Stagger`/`StaggerItem`, which are scroll-triggered entrances that respect reduced-motion settings. Server pages can use them as wrappers. The navbar's active pill uses a `layoutId` animation.
- **Shared building blocks:** `PageHeader`/`SectionHeading` (`components/page-header.jsx`), `ImageCarousel` (a Swiper coverflow carousel used for events, achievements and gallery), and `PersonCard` (team and faculty; it shows initials when there's no photo and hides placeholder links like `"a"` or `"mailto: @…"`).
- **Content lives inside the components.** Faculty, team, project, event, club and achievement cards each hold their data array inline (e.g. `components/faculty/facultycard.jsx`). Images are imported statically from `@/public/img/...` or the component's own `img/` folder. To add or edit content, edit that array.
- **Study materials** are routed as `app/studymaterial/S{1-8}/{Notes|PreYearQuestion}/{COURSECODE}/page.js` (KTU course codes such as `CST201`):
  - `app/studymaterial/layout.js` wraps all of them in a `.study` class. Its rules in `globals.css` style the list links, titles and Drive iframes, so the many copy-paste course pages don't need per-page styling. The legacy `head_text`/`flex-center` classes they use are kept as `@utility` definitions.
  - Each semester page lists its course links by hand. Adding a course means creating its page directory and also adding the link to the semester page.
  - Course pages contain one block per module, with the syllabus bullets and a Google Drive `/preview` iframe. Many course and `Notes/page.js` pages are still placeholder stubs.

## Content data

Page content lives in `data/*.js` (team, events, projects, clubs, achievements, stats). Components import it; don't put content back inline. Entries marked `sample: true` are placeholders added to fill out the design; `grep -rn "sample: true" data/` lists them. Icons are referenced by name and resolved through `lib/icons.js`. Items without an image get a `GeneratedCover`. Faculty data is still inline in `components/faculty/facultycard.jsx`.
