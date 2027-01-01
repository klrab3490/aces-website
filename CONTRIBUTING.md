# Contributing to the ACES website

Thanks for helping. Students, alumni and anyone else are welcome to contribute. This guide covers
how to get set up and how changes get merged.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report a bug or broken link:** [open a bug report](https://github.com/klrab3490/aces-website/issues/new?template=bug_report.yml).
- **Suggest a feature:** [open a feature request](https://github.com/klrab3490/aces-website/issues/new?template=feature_request.yml).
- **Fix or add study material:** notes, question papers and syllabus text live in `app/studymaterial/`.
- **Update events, projects, team or faculty:** editors use the ACES Manager app. If you're not an
  editor, [open a content update request](https://github.com/klrab3490/aces-website/issues/new?template=content_update.yml).
- **Improve the code:** look for issues labelled
  [`good first issue`](https://github.com/klrab3490/aces-website/labels/good%20first%20issue) or
  [`help wanted`](https://github.com/klrab3490/aces-website/labels/help%20wanted).

For larger changes, open an issue first so we can agree on the approach before you spend time on it.

## Development setup

You need Node.js 22 or later and [pnpm](https://pnpm.io/installation). Rust is only needed for the desktop app.

```bash
git clone https://github.com/<you>/aces-website.git   # your fork
cd aces-website
pnpm install
pnpm dev
```

The website runs without any credentials, using the content in `data/`. See the README to connect
Supabase or run it locally.

## Making a change

1. **Fork** the repo and create a branch from `main`, named for the change:
   `fix/broken-s3-links`, `feat/event-filters`, `content/s4-notes`, `docs/setup-guide`.
2. **Make your change.** Keep each pull request to one topic.
3. **Check it:** run `pnpm check`. It lints, checks formatting and builds the website and the desktop
   app, the same as CI. `pnpm format` and `pnpm lint:fix` fix most problems automatically. There's no
   test suite yet, so also click through the pages you changed, in light and dark mode and on a narrow
   window.
4. **Commit** using [Conventional Commits](https://www.conventionalcommits.org):
   `feat: add event filters`, `fix: correct CST201 module 3 link`, `docs: clarify setup`.
5. **Open a pull request** against `main` and fill in the template. Include screenshots for visual changes.

`main` is protected: every change goes through a pull request, the Vercel preview must build, and
review conversations must be resolved. Pull requests are squash-merged and the branch is deleted
automatically. Each PR gets a Vercel preview link, which is the easiest way to review it.

## Code guidelines

- Formatting is handled by Prettier (with Tailwind class sorting), so don't hand-format. Install the
  Prettier and ESLint extensions in your editor to format on save.
- The website is plain JavaScript/JSX. Follow the patterns in [`CLAUDE.md`](CLAUDE.md), which describes the architecture.
- Use the `@/` import alias and the existing shadcn/ui components in `components/ui`.
- Style with Tailwind theme tokens (`bg-background`, `text-muted-foreground`, `text-primary`), not
  fixed colours, so both themes work.
- Pages are server components; put interactivity in `"use client"` components.
- Content belongs in Supabase (or `data/` as the fallback), not inline in components.
- Keep the content model in sync: a new field needs a migration, `packages/content/collections.js`,
  the mapper in `lib/content.js` and the seed script.

### Database changes

Create migrations with the Supabase CLI (`supabase migration new <name>`), test them with
`supabase start`, and run `supabase db advisors` before opening the PR. Every table in `public`
needs Row Level Security. Never commit keys; `.env.local` is ignored by git.

### Study materials

Each course page under `app/studymaterial/S<n>/Notes/<CODE>/page.js` has one block per module:
the syllabus points and a Google Drive `/preview` iframe. Copy an existing complete page (for
example `S3/Notes/CST201`) as a starting point, and add the link to the semester page. Each page
exports its title and description with `studyMetadata(...)` from `lib/seo.js`; when you fill in a
placeholder page, remove its `stub: true` so it appears in search results and the sitemap. Only share
material you have the right to share.

## Questions

Open an issue or start a discussion on your pull request. Thank you for contributing!
