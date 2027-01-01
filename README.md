<div align="center">
  <img src="public/aces.png" alt="ACES logo" width="120" />

  <h1>ACES Website</h1>

  <p>
    The website of <strong>ACES</strong>, the association of the Department of Computer Science and Engineering,
    Sahrdaya College of Engineering &amp; Technology, Kodakara, with a desktop app for managing its content.
  </p>

  <p>
    <a href="https://aces-web.vercel.app"><strong>Live site</strong></a> ·
    <a href="https://www.instagram.com/aces_scet/">Instagram</a> ·
    <a href="CONTRIBUTING.md">Contributing</a> ·
    <a href="https://github.com/klrab3490/aces-website/issues/new/choose">Report an issue</a>
  </p>

  <p>
    <a href="https://github.com/klrab3490/aces-website/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/klrab3490/aces-website/actions/workflows/ci.yml/badge.svg" /></a>
    <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-3b3ca8" /></a>
    <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-3b3ca8" /></a>
  </p>
</div>

## Features

- **Department website:** events, student projects, team, faculty, clubs and achievements, with light and dark themes.
- **Study materials:** module-wise KTU notes, previous year question papers and lab links for all eight semesters.
- **ACES Manager:** a desktop app where allow-listed editors update site content without touching code.
  Changes appear on the site within a minute.

## Tech stack

| Part           | Built with                                                                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website        | [Next.js](https://nextjs.org) 16 (App Router), React 19, [Tailwind CSS](https://tailwindcss.com) 4, [shadcn/ui](https://ui.shadcn.com), [Motion](https://motion.dev), Swiper |
| Desktop app    | [Tauri](https://tauri.app) 2, Vite, React, shadcn/ui                                                                                                                         |
| Content & auth | [Supabase](https://supabase.com) (Postgres with Row Level Security, Auth, Storage)                                                                                           |
| Hosting        | [Vercel](https://vercel.com)                                                                                                                                                 |

## Project structure

```
.
├── app/                  # Website routes (Next.js App Router)
│   ├── api/revalidate/   # Refreshes cached content after an edit in ACES Manager
│   └── studymaterial/    # Semester → Notes / PreYearQuestion → course pages
├── components/           # Website components (components/ui = shadcn/ui)
├── data/                 # Fallback content, also the seed for Supabase
├── lib/                  # Content fetching, icons, helpers
├── apps/desktop/         # ACES Manager (Tauri + React)
├── packages/content/     # Shared content model and seed script
├── supabase/             # Database migrations and auth config
└── public/               # Static assets
```

## Getting started

**Prerequisites:** [Node.js](https://nodejs.org) 22 or later and [pnpm](https://pnpm.io/installation).
To build the desktop app you also need [Rust](https://www.rust-lang.org/tools/install).

```bash
git clone https://github.com/klrab3490/aces-website.git
cd aces-website
pnpm install
pnpm dev            # http://localhost:3000
```

That's all you need to work on the website. Without Supabase credentials it uses the content in `data/`.

### Connecting to Supabase (optional)

Copy `.env.example` to `.env.local` and fill in a Supabase project's URL and publishable key. To run
Supabase locally instead, install the [Supabase CLI](https://supabase.com/docs/guides/local-development)
and Docker, then:

```bash
supabase start                                   # local stack with the schema applied
SUPABASE_URL=http://127.0.0.1:54321 SUPABASE_SECRET_KEY=<secret from `supabase status`> \
  pnpm seed --admin you@example.com              # load data/ and make yourself an admin
```

Sign-in codes sent by the local stack appear in Mailpit at http://127.0.0.1:54324.

## Scripts

| Command                             | What it does                                                  |
| ----------------------------------- | ------------------------------------------------------------- |
| `pnpm dev`                          | Run the website in development                                |
| `pnpm build`                        | Production build of the website                               |
| `pnpm start`                        | Serve the production build                                    |
| `pnpm lint`                         | Lint with ESLint (`pnpm lint:fix` to fix)                     |
| `pnpm format`                       | Format with Prettier (`pnpm format:check` to verify)          |
| `pnpm check`                        | Lint, format check and both builds, as CI runs them           |
| `pnpm desktop`                      | Run ACES Manager with hot reload                              |
| `pnpm --filter desktop tauri build` | Build the desktop app installer                               |
| `pnpm seed`                         | Copy `data/*.js` into Supabase (`--reset`, `--admin <email>`) |

## How content works

> **Setup status:** ACES Manager sign-in works, but the Supabase environment variables aren't set in Vercel
> yet, so the live site still shows `data/`. See
> [Finishing production setup](apps/desktop/README.md#finishing-production-setup).

Content lives in Supabase. The website reads published rows and caches them. When an editor saves in
ACES Manager, the app calls the site's `/api/revalidate`, which refreshes the cache. If Supabase isn't
configured or can't be reached, the site uses `data/` instead, so it always builds. More detail in
[`apps/desktop/README.md`](apps/desktop/README.md).

Study-material pages are regular files under `app/studymaterial/`, so they're updated through pull requests.

## Contributing

Contributions are welcome, from fixing a typo in the notes to building new features. Read
[CONTRIBUTING.md](CONTRIBUTING.md) to get started, and please follow our
[Code of Conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).

## Credits

Built and maintained by [Rahul A B](https://github.com/klrab3490), with Jose Antony,
[Vivek K J](https://www.vivekkj.in), [Joel Jaison](https://www.joeljaison.me) and
[all our contributors](https://github.com/klrab3490/aces-website/graphs/contributors).

## License

[MIT](LICENSE). Study materials, logos and photos belong to their respective owners and are included
for the students of the department.
