# ACES Manager

Desktop app (Tauri 2 + React + shadcn/ui) for editing the ACES website's content, backed by the
`aces-website` Supabase project.

## Run

From the repo root, with `.env.local` filled in (see `.env.example`):

```bash
pnpm install
pnpm desktop                                # tauri dev: opens the app with hot reload
pnpm --filter desktop dev                   # UI only, in the browser at http://127.0.0.1:1420
pnpm --filter desktop tauri build           # release build → src-tauri/target/release/bundle/
```

Building needs Rust (`rustup`) and, on macOS, the Xcode command line tools.

`VITE_*` settings are read from the repo root `.env.local` and **baked in at build time**, so rebuild
after changing them. The publishable key is safe to ship; every write is checked by Row Level Security.

## How it works

- **Sign in:** email one-time code. Only emails on the `editors` allow-list can create an account (enforced
  by the `before-user-created` auth hook); admins manage that list on the Editors screen.
- **Editing:** forms are generated from `packages/content/collections.js`. Images upload to the public
  `media` storage bucket.
- **Publishing:** after every save the app calls the website's `/api/revalidate` with the editor's access
  token, so the site refreshes within a minute. Pages also refresh on their own every hour.
