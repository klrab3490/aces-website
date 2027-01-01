# ACES Manager

Desktop app (Tauri 2 + React + shadcn/ui) for editing the ACES website's content, backed by the
`aces-website` Supabase project.

> **Status: demo setup.** The database, content and permissions are live, but email sign-in is not
> turned on for the hosted Supabase project yet, so editors can't sign in to the built app. See
> [Finishing production setup](#finishing-production-setup). Everything works against a local
> Supabase stack (`supabase start`), where sign-in codes appear in Mailpit.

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

## Finishing production setup

These steps are deliberately left undone while the project is a demo.

### 1. Connect an email provider (SMTP)

Supabase's free plan only allows custom email templates with your own SMTP provider. The built-in
sender also only delivers to members of the Supabase organization, a few emails an hour, so invited
editors would never get a code.

In the Supabase dashboard: **Authentication → Emails → SMTP Settings**, enable custom SMTP and enter
the provider's details. Any SMTP provider works, for example:

| Provider | Host | Port | Username | Password |
| --- | --- | --- | --- | --- |
| Gmail (fine for a few editors) | `smtp.gmail.com` | 465 | the Gmail address | a Google [app password](https://myaccount.google.com/apppasswords) |
| Resend (needs a domain) | `smtp.resend.com` | 465 | `resend` | a Resend API key |

### 2. Push the auth config

```bash
supabase config push --remote      # review the preview, then confirm
```

This applies `supabase/config.jsonc` to the hosted project: the email template with the sign-in code,
the `before-user-created` allow-list hook, the site URL and no email confirmation step. Without SMTP
it fails with `entitlement_required` (`auth.email_templates`) and changes nothing.

### 3. Set the website's environment variables

Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in the Vercel project
(Production and Preview). Until then the live site shows the fallback content in `data/`.

### 4. Rebuild the app

`pnpm --filter desktop tauri build`, then sign in with an admin email and add the other editors.

### What's safe in the meantime

Until step 2 is done the allow-list hook is off, so anyone could try to create an account with the
publishable key. That account can't change anything: every write is checked against the `editors`
table by Row Level Security, and only published content is readable.
