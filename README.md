# Stacks

**Where your next favorite book finds you.**

A social reading app that feels like a book club you belong to, not a
database you fill in. Intentional, not intrusive: no ads, no reading
goals, trust over algorithms.

Built with React + Vite, Supabase (accounts and database), deployed on Vercel.

## Run it on your computer

You need Node.js, Docker Desktop (running), the Supabase CLI
(`brew install supabase/tap/supabase`), and Google Chrome (for the
screenshot and end-to-end checks).

```bash
npm install
npm run db:start     # starts a private copy of Supabase on this computer
```

Create `.env.local` (never committed) with the local values that
`supabase status` prints. See `.env.example` for the two names:

```
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

```bash
npm run dev          # app at http://localhost:5173
```

Emails sent locally (sign-up confirmations, password resets) don't leave
your computer. Read them at http://127.0.0.1:54324.

## Checks (run before calling a phase done)

```bash
npm run check        # lint + build + security tests + secret scan
npm run test:e2e     # sign-up → confirm → profile → logout → reset → login, in Chrome
```

- `tests/security/` proves one reader can't read or edit another's data,
  signed-out visitors can't read anything, every table has Row Level
  Security, and no table stores emails or passwords.
- `scripts/check-secrets.mjs` scans tracked files, the full git history,
  and the built app for secret keys.
- `scripts/visual/` takes full-height screenshots of every screen and
  compares two runs pixel by pixel (used to prove refactors change nothing).

## Security rules

- Row Level Security on every table; readers can change only their own rows.
- Profiles are private by default. Signed-out visitors can read nothing.
- Emails and passwords stay in Supabase Auth, never in app tables.
- Only the **publishable** key goes in the app. Secret keys never go in
  this repo, which is public. The app refuses to start with a secret key.

## Project layout

```
src/
  pages/          one file per screen (auth/ holds the account screens)
  components/     shared pieces: sidebar, book card, book popup, ...
  auth/           sign-in state and account actions
  state/          in-app state shared across screens
  data/           sample books, readers, clubs (replaced in later phases)
  lib/            Supabase connection, handle rules
supabase/
  migrations/     database tables and security rules, applied in order
  config.jsonc    local Supabase settings
tests/security/   database security tests
scripts/          screenshot comparison, end-to-end walkthrough, secret scan
```
