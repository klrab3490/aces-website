# Security policy

## Reporting a vulnerability

Please **don't** report security problems in public issues.

Use GitHub's [private vulnerability reporting](https://github.com/klrab3490/aces-website/security/advisories/new)
instead. Include what you found, how to reproduce it, and what someone could do with it. You should
hear back within a week. We'll keep you updated and credit you in the fix if you'd like.

## What's in scope

- The website (this repository and https://aces-web.vercel.app)
- The ACES Manager desktop app in `apps/desktop`
- The Supabase schema, Row Level Security policies and auth configuration in `supabase/`

Particularly valuable: ways to edit content without being on the editors allow-list, to read
unpublished content, to bypass the sign-up hook, or to abuse `/api/revalidate`.

## Supported versions

Only the latest version on `main`, which is what's deployed, receives fixes.

## For contributors

- Never commit secrets. `.env.local` is git-ignored; only the **publishable** Supabase key may
  appear in client code, and the secret key is used only by the local seed script.
- Every table in an exposed schema needs Row Level Security, and `supabase db advisors` should be
  clean before merging a migration.
