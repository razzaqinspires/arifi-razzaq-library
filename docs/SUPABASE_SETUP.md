# Supabase PostgreSQL — Arifi Razzaq Library

**Status:** Project created, initial schema applied and verified on 2026-12-02.

## Project

- Provider: Supabase PostgreSQL
- Project: `arifi-razzaq-library`
- Project reference: `wcvuoqhyuypbnfkbvfxb`
- Region: Singapore (`ap-southeast-1`)
- PostgreSQL: 17
- Dashboard: https://supabase.com/dashboard/project/wcvuoqhyuypbnfkbvfxb
- API URL: https://wcvuoqhyuypbnfkbvfxb.supabase.co
- Organization: `razzaqinspires' projects`

No database password, connection URI, or secret API key is stored in this repository.

## Initial schema

Migration `initial_arifi_library_schema` was applied successfully. It creates:

- `releases`
- `release_likes`
- `release_ratings`
- `release_comments`
- `posts`
- `post_comments`

The migration seeds 19 starter journal/community posts. The current application schema also has `posts.media_urls` (`text[]`) for public GitHub attachment URLs. It stores URL references only; image and video bytes do not go into PostgreSQL or Supabase Storage. Initial verification found 19 rows in `posts`, zero rows in the other five tables, and all six tables present. All six public-schema tables have Row Level Security enabled.

## Security model

The Library currently uses trusted server-side PostgreSQL connections through the Node.js `pg` package. RLS is enabled on every application table in the exposed `public` schema, with no public `anon` or `authenticated` policies. This intentionally keeps direct Data API access closed until a separately designed user-facing policy model is implemented.

Use the database owner connection only from server-side runtime/build environments. Never expose the database URI, database password, service-role/secret key, or other privileged credentials in browser code, `NEXT_PUBLIC_*` variables, Git, logs, or chat.

## Obtain the application connection URI

1. Open the [Supabase project dashboard](https://supabase.com/dashboard/project/wcvuoqhyuypbnfkbvfxb).
2. Open **Connect** and select the **Transaction pooler** connection method for Vercel serverless runtime.
3. If the database password is not known, reset it in the project's Database settings, then use the new password only in the connection string editor / secret manager.
4. Copy the complete URI into Vercel Project → Settings → Environment Variables as `DATABASE_URL` for Production and Preview. Do not send the URI in chat or commit it.
5. For local development, put the same URI in the ignored `.env.local` file.
6. Set `DATABASE_SSL` only when needed; Supabase hosted connections should use SSL.

The project reference and API URL above are identifiers, not a complete PostgreSQL connection string. Do not construct a connection URI from guessed pooler hostnames or credentials; copy the exact value from the Connect panel.

## Required application environment

- `DATABASE_URL`: Supabase Transaction pooler URI (server-only).
- `ADMIN_PASSWORD`: unique Creator Studio password.
- `SESSION_SECRET`: cryptographically random secret (at least 32 characters).
- `NEXT_PUBLIC_SITE_URL`: canonical public website URL.
- `ARIFI_DB_AUTO_MIGRATE=true`: keep enabled for the existing Vercel build bootstrap.

Do not place database passwords or privileged API keys in `NEXT_PUBLIC_*` variables.

## Bootstrap and verification

The application schema remains in `db/schema.sql`; `scripts/setup-db.mjs` applies it idempotently and verifies the core tables. Run:

```bash
npm run db:check
npm run db:setup
npm run lint
npm run typecheck
npm run build
```

The Vercel build log on 2026-12-02 confirms that the Transaction Pooler `DATABASE_URL` connected successfully and the idempotent schema/seed bootstrap completed before Next.js compilation. The prior build then failed later during TypeScript checking; it was not a database connection failure. The `/api/health` route and authenticated CRUD flows still require post-deployment runtime verification.

## Media storage boundary

Community images/videos are stored in a dedicated public GitHub repository, not in this database. PostgreSQL stores only attachment URL metadata in `posts.media_urls` and the existing `cover_image_url`. Upload setup is described in `GITHUB_MEDIA_STORAGE.md`.

## Historical provider

Neon setup notes are retained in `docs/NEON_SETUP.md` for provenance only. Supabase is the active provider for this Library project.
