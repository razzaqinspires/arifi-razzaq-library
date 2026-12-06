## Visual portfolio refresh — 2026-12-06

### Implemented

- Added a scalable Lumóra Lavender sticker label in `public/images/projects/lumora-sticker.svg`. It follows the saved ivory label reference, double rounded border, RV mark, LUMÓRA wordmark, lavender botanical, scent line, and soy wax / 85 g / 100 ml specification panel.
- Added original SVG key art for WHISKAY RPG and AISYAH × NEXORA. These are illustrative portfolio concepts, not gameplay screenshots, real humanoid photographs, or claims that prototype features are complete.
- Updated homepage featured-work cards, the Lumóra product visual, project dossier cards, and journal cover fallbacks to use the new assets.
- Added `npm run assets:check` and included it in GitHub Actions quality checks.
- Added asset provenance notes in `docs/PROJECT_VISUAL_ASSETS.md`; historical JPEG covers remain in place.

### Verification

- The new asset checker validates SVG structure and viewBoxes, checks required sticker wording, rejects script/foreign-object/external-reference content, and verifies all four UI surfaces reference the intended SVG assets.
- The dependency-backed lint, typecheck, and Next.js build run in GitHub Actions. The resulting run must pass before the source change is described as fully quality-verified.
- A production Vercel deployment is not claimed by this change.

# QA and changelog

## v0.11.0 — Build repair and GitHub community media — 2026-12-02

### Implemented and pushed

- Fixed the /next repository index type model so optional GitHub metadata fields (description, language, updated_at) are declared before filtering/rendering.
- Removed the unused root Neon configuration that caused TypeScript to resolve a missing @neon/config/v1 module. Removed the obsolete Neon project config and provisioning shell script from the active app setup.
- Removed unused @neon/config and @neon/env packages from package.json/package-lock.json, synchronized package version 0.11.0, and bounded Node.js to >=22.16.0 <27.
- Added shared GitHub media upload service and two authenticated entry points: admin /api/admin/media and signed-in member /api/community/media. Both use GitHub Contents API, file signature checks, an allowlist of image/video MIME types, and a 3 MB per-file size cap.
- Added Creator Studio and member-feed multi-file uploader. Uploads are sent sequentially; each post composer permits up to six attachments. Social feed stores only the returned URL strings in its text payload and renders media previews.
- Added posts.media_urls (text[]) to the idempotent schema. Post create/update APIs persist only URL references. Public feed and detail APIs expose the URL list.
- Added image/video rendering on post detail pages.
- Added docs/GITHUB_MEDIA_STORAGE.md and updated README.md, docs/AUTOMATED_STARTUP.md, and docs/SUPABASE_SETUP.md.
- Added `.github/workflows/quality-checks.yml` to run npm ci, ESLint, TypeScript, and Next.js build on pushes/PRs to main.
- Fixed the first CI lint result: preserved source snapshots under `archive/` are excluded from app lint, the /next page no longer uses explicit any types, and the community social feed loads through promise callbacks rather than synchronous state calls in an effect.
- Added GITHUB_MEDIA_REPOSITORY and GITHUB_MEDIA_BRANCH to Vercel Production, Preview, and Development environment scopes.

### Verification evidence

| Check | Status | Evidence / limitation |
|---|---|---|
| Supabase PostgreSQL build bootstrap | PASS | Supplied Vercel log: Transaction Pooler connection succeeded; schema and seed verification completed |
| Next.js compilation on previous build | PASS | Supplied log: optimized production compilation succeeded in 6.5s |
| Original TypeScript failure diagnosis | CONFIRMED | Supplied log showed optional repo metadata fields missing in app/next/page.tsx and unused neon.ts import failing resolution |
| Source fix for /next type | COMMITTED | Explicit RepositoryItem type includes optional description/language/updated_at |
| Neon build blocker removal | COMMITTED | Removed neon.ts/.neon/scripts/setup-neon.sh and Neon dependencies from package/lock |
| Media upload API and UI | COMMITTED | Source routes/components, signature validation, per-file cap, GitHub Contents API upload |
| PostgreSQL media binary storage | NOT USED | Schema adds only text[] of public URLs; no binary column/object upload |
| First GitHub Actions lint pass | FAIL → FIXED | The initial run exposed lint errors in the /next page, archived source snapshots, and community effect. The corrections are documented below. |
| Final GitHub Actions quality workflow | PASS | Run 46864092462, commit f7efa531c71a6f13de9e27f5481ea52e4191ab9b: `npm ci`, ESLint, TypeScript, and Next.js production build all completed successfully. |
| Full local lint/typecheck | NOT RUN locally | No local repository checkout with dependencies was available through the connected GitHub workflow; GitHub Actions is the dependency-backed check path |
| Latest Vercel build | BLOCKED BY DEPLOYMENT API QUOTA | Vercel rejected a new production deployment with `api-deployments-free-per-day` (more than 100 deployment API calls in the current daily window). GitHub quality build passed, but Production has not yet been redeployed with this final commit. |
| Public GitHub media upload end-to-end | BLOCKED | Dedicated public repository and GITHUB_MEDIA_TOKEN must be provisioned before a real upload can succeed |

### Required one-time media setup

- Create the public repository razzaqinspires/arifi-razzaq-library-media and initialize its main branch with a README.
- Create a Fine-grained GitHub PAT restricted to that repository and grant Contents: Read and write.
- Add GITHUB_MEDIA_TOKEN as a Vercel Sensitive/Secret for Production, Preview, and Development.
- Never commit or expose that token. Do not upload private/consent-restricted media because repository contents are public.

### Security and storage boundaries

- PostgreSQL retains structured text, comments, engagement rows, and media URL metadata only. It does not store image/video bytes.
- The upload endpoint is guarded by the existing Creator Studio admin session and sends one file per GitHub Contents API request.
- Public Git history retains uploaded binaries even if a post reference is removed; orphan cleanup is a manual repository operation.
- The uploader accepts JPEG, PNG, WebP, GIF, MP4, WebM, and MOV; maximum 3 MB/file and six media references per post from Creator Studio.

---

## v0.5.0 — Automated Startup & Neon Build Bootstrap — 2026-11-14

### Implemented

- `npm start` now loads `.env` / `.env.local`, bootstraps and verifies the PostgreSQL schema, builds Next.js if `.next/BUILD_ID` is missing, and starts `next start` only after the database and production build are ready.
- `npm run dev` follows the same one-command bootstrap before `next dev`.
- Vercel's configured `ARIFI_VERCEL_BUILD=1 npm run build` command runs a database bootstrap first, requires a valid `DATABASE_URL`, and stops the deployment build if the schema or connection check fails.
- Added PostgreSQL advisory locking around the schema transaction to serialize concurrent build/start bootstrap attempts.
- Added `npm run db:check` and `/api/health` for database diagnostics.
- Sized the lazy Node.js `pg` pool to one client per warm serverless instance; documented Neon pooled connection URI requirements.
- Added `vercel.json`, `docs/AUTOMATED_STARTUP.md`, and updates to README, architecture, deployment/security, Neon setup, worklog, and agent rules.
- Explicitly kept `neon init` / `neon deploy` out of app startup and Vercel request runtime. Those remain one-time infrastructure operations; only the app schema bootstrap is automated.

### Verification status at packaging

- `node --check scripts/build.mjs scripts/check-db.mjs scripts/launch.mjs scripts/setup-db.mjs`: PASS.
- JSON parsing for `package.json` and `vercel.json`, including version and npm hook assertions: PASS.
- `bash -n scripts/setup-neon.sh`: PASS.
- TypeScript `transpileModule` syntax checks for `app/api/health/route.ts` and `lib/db.ts`: PASS (syntax only; no dependency typecheck).
- Startup/build control-flow simulation with temporary mock `pg` and `next` modules: PASS. `npm start` ran schema bootstrap, first-run build and `next start`; a second simulation with an existing build skipped compilation; forced rebuild ran build and start again. `ARIFI_VERCEL_BUILD=1 npm run build` ran schema bootstrap before `next build`. The mock did not contact a real Neon database or run the real Next.js compiler.
- Negative preflight tests: `npm start` stopped when `DATABASE_URL` was absent; `ARIFI_VERCEL_BUILD=1 npm run build` stopped before Next.js build when `DATABASE_URL` was absent. Both behaved as intended.
- `npm run lint`, dependency-backed `npm run typecheck`, and `npm run build`: not run successfully because `node_modules` is absent in this workspace and npm registry access previously failed with `EAI_AGAIN`.
- Live Neon authentication, `neon deploy`, database migration, `/api/health` against the production database, and Vercel deployment remain unverified. No actual credentials were available in the workspace.

### Required Vercel configuration

- Set `DATABASE_URL` to the pooled Neon URI separately for Production and Preview. Use a non-production Neon branch/URL for Preview.
- Set `ADMIN_PASSWORD`, `SESSION_SECRET`, and `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables.
- Leave Build Command as `ARIFI_VERCEL_BUILD=1 npm run build`. The app's Vercel build script performs the idempotent schema bootstrap before `next build`.
- Do not add `neon init` or `neon deploy` to Vercel Build Command or runtime. Do not store `DATABASE_URL` or provider credentials in source control.

---

## v0.4.0 — 2026-11-14

### Changes

- Added public portfolio, project status labels, website service consultation CTA, static starter template catalogue, and an infrastructure overview.
- Added Company Profile and Product Landing static HTML/CSS starters plus an offline catalogue index.
- Preserved HERU BALI TOUR project source and recorded its supplied public deployment URL.
- Added Neon setup script (with `npx` fallback) and operational documentation for the specified project and `production` branch.
- Added worklog and portfolio documentation plus agent operating rules.
- Extended seed posts for HERU BALI TOUR and WHISKAY-BOT work records.
- Updated `db:setup` to load `.env` and `.env.local` if present; tightened Git ignore rules for environment secrets and local deployment state.

### Verification status at packaging

- Source and documentation edits were inspected.
- Python's standard HTML parser accepted the template catalogue, both starter template pages, and the stored HERU BALI TOUR page.
- `package.json` parsed successfully as JSON.
- `node --check` passed for the database setup script and the HERU BALI TOUR client booking script.
- TypeScript transpile syntax checks passed for the updated TSX files (`app/page.tsx`, `app/layout.tsx`, `components/business-showcase.tsx`, `components/site-header.tsx`, `components/site-footer.tsx`) with zero syntax diagnostics.
- `bash -n scripts/setup-neon.sh` passed with no syntax errors.
- `npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=15000` failed with `EAI_AGAIN registry.npmjs.org`; dependencies and a lockfile could not be downloaded in this environment.
- A global TypeScript 5.8.3 `tsc --noEmit` attempt did not complete because `next`, `react`, `pg`, and Node type declarations were unavailable without installed dependencies. This is not a pass.
- ESLint, complete dependency-backed typecheck, production build, local browser smoke test, PostgreSQL connection, Neon service provisioning, Vercel environment setup, and live deployment remain unverified. The connected Vercel account context returned no accessible teams/projects in this session, so no deployment was attempted.
- Neon authentication is interactive and requires an authorized account session; project metadata and the setup script are recorded but provisioning is not claimed as complete.

### Next verification commands

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run db:setup
npm start
```

After `npm start`, verify homepage sections, `/website-templates/index.html` and both starter previews under `/website-templates/`, public API routes, and database-backed CRUD flows. Test Neon Auth, AI Gateway, Object Storage, Functions, and Realtime only after the corresponding feature wiring is implemented.

---


## v0.3.0 — Public Worklog & Community Posts — 2026-11-12

### Implemented

- Repositioned the public website from a release-only creator library into a combined public worklog, digital library, and post-based community.
- Kept the existing downloadable release routes and engagement behavior intact.
- Added an expanded category taxonomy for the library, including coding, bot automation, web, AI, embedded/robotics/IoT, applications, game modding, open source, tutorials, product development, creative work, and documentation.
- Added `posts` with `journal`, `community`, and `announcement` kinds; public/draft visibility; category, tags, optional cover, optional external reference, featured status, and timestamps.
- Added public post listing/search/filter API, post detail API/page, post comment API, admin post create/update/delete/list APIs, and admin comment moderation APIs.
- Added a unified Creator Studio with separate release, post, and moderation tabs.
- Added thirteen launch posts through idempotent schema seed statements. These include six worklog topics and three discussion starters; no internal budget, credentials, or private operations details are included.
- Fixed a variable-shadowing defect in the original release search API so its imported database query function remains callable.
- Updated the homepage, navigation, metadata, footer, responsive styles, README, and publication guidelines.
- No new runtime dependencies.

### Database migration

- Added `posts` and `post_comments` tables and indexes.
- Existing `releases`, likes, ratings, and release comments are unchanged.
- Seed records use `ON CONFLICT (slug) DO NOTHING` and may be added to an existing database by re-running `npm run db:setup`.
- Back up production PostgreSQL before applying schema changes.

### Verification status in this workspace

| Check | Status | Notes |
|---|---|---|
| ZIP extraction and project structure | Pass | All original project files extracted; existing release code retained |
| New route and component source creation | Pass | Post routes/pages, Creator Studio tabs, and public feed added |
| TypeScript/TSX syntax transpilation | Pass | 41 `.ts` / `.tsx` source files transpiled with zero syntax diagnostics |
| Full `npm run typecheck` | Blocked | Project dependencies are absent; `npm install` timed out. A separate structural TypeScript check using temporary framework declarations passed; dependency-backed checks remain unavailable |
| ESLint | Not verified | Requires installed dependencies |
| Next.js production build | Not verified | Requires installed dependencies |
| PostgreSQL migration/integration | Not verified | No live database credentials in the supplied archive |
| Browser/mobile visual QA | Not verified | Requires running application and browser session |

### Known limitations

- Public comments currently publish immediately; Creator Studio provides delete moderation, not a pre-approval queue.
- There is no distributed rate limiter or CAPTCHA in this version. Consider adding edge/database-backed rate limiting before high-traffic community launch.
- Visitors are anonymous; the site does not include registration, user profiles, direct messages, follows, or notifications.
- Release files are hosted externally. There is no upload service or binary storage.
- Post body is plain text with preserved line breaks; no Markdown editor or rich-text upload is included.
- Game modding content must comply with source licenses and copyright; the site does not inspect uploaded/downloaded binaries.

## v0.2.2 — Database query initialization hotfix

- Replaced lazy database Proxy with a plain `query()` function.
- API route handlers initialize PostgreSQL only when an actual request executes a query.
- Added deployment publishing helper. Build and live deployment remain the operator's responsibility.

## v0.2.1 — Vercel build hotfix

- Removed eager database connection initialization during build-time module import.
- Required runtime database setting remains `DATABASE_URL`.

## v0.2.0 — Soft Professional Redesign

- Redesigned homepage, cards, release details, responsive behavior, metadata, and Creator Studio with an off-white/sage visual system.
- Added release edit-in-place support and sorting.

## v0.1.0 — Initial Creator Library MVP

- Searchable category library, release detail, download redirect, likes, ratings, comments, admin login, release CRUD, and PostgreSQL schema.

## v0.6.0 — portfolio structure, dedicated tabs, landscape covers

- PASS: JSON parsing for `package.json`.
- PASS: all five portfolio image assets exist and are landscape.
- PASS: dedicated route source files exist for projects, services, journal, community, library, templates, and owned systems.
- PASS: public showcase component no longer contains the old `SELECTED DIGITAL WORKS` label or a public Neon Console/Vercel provider showcase.
- PASS: owned-systems page contains only Razzaq Ventures products and project systems.
- PENDING: `npm run lint`, `npm run typecheck`, production build, and browser test because `node_modules` is not present in this workspace.
- PENDING: deployment to the public Arifi Razzaq Library website; source package changes do not automatically update the live deployment.

### v0.6.0 dependency-backed check detail

- Global `tsc --noEmit --pretty false` was attempted and could not complete because project dependencies and type packages are not installed in this workspace (`next`, `react`, `react/jsx-runtime`, `pg`, and `@types/node` are unresolved). The output also includes JSX intrinsic-element errors cascading from the missing React types; this is an environment limitation, not a passing typecheck.
- `npm run build` and ESLint were not run because `node_modules` is absent. Do not treat static file/path checks as a substitute for a Next.js build.

## v0.7.1 — WHISKAY-BOT Stage 82 engineering record (2026-11-15)

- Added the Stage 82 worklog and community discussion seed in `db/schema.sql`, both idempotent by slug.
- Added separate landscape SVG cover assets for the Journal and Community posts (`whiskay-stage82-reliability.svg` and `whiskay-stage82-community.svg`). These are original vector illustrations, not AI-generated images.
- Recorded the actual local test evidence: `npm run verify:stage82-all` passed 94/94 tests across Stage 82/81/80/79/75; an additional Stage 75/78/79 run passed 32/32 tests.
- Production verification, deployment, dependency-backed Library lint/typecheck/build, and database migration against the live database remain pending. This source package does not claim that the community post is already published to the live site.


## v0.8.0 — GitHub repository archive and same-site /next index (2026-12-02)

| Check | Status | Evidence / limitation |
|---|---|---|
| Repository metadata inventory | PASS | 101 repositories indexed (100 from account listing plus one direct lookup) and stored in `data/github/repositories.json` |
| README review | PASS (scoped) | 20 README files fetched; dossier data and source audit document created |
| README snapshots | PASS | 20 source README snapshots stored under `archive/github-source/` |
| Selected script snapshots | PASS | 9 source scripts/API files fetched and preserved with source blob SHA provenance |
| Provenance register | PASS | Original Git blob SHA-1 IDs and source paths recorded in `archive/github-source/PROVENANCE.md` |
| /next same-site navigation | SOURCE UPDATED | Next.js page uses local JSON manifest and `Link` to `/next?repo=...`; no GitHub View links are authored |
| Lint / TypeScript / production build | NOT RUN | No local checkout/dependency installation was available in this GitHub connector workflow |
| Browser/mobile QA | NOT RUN | Requires running deployment/browser session |
| Live Library deployment | NOT VERIFIED | GitHub source commits do not prove that the public website deployment completed |

### Known audit boundaries

- 80 repositories remain metadata-only in this batch.
- README review is not a full code, security, license, runtime, or deployment audit.
- Git blob SHA-1 values are Git provenance identifiers, not SHA-256 content digests.
- Never infer that features described in README are live or operational without source/runtime verification.


### v0.8.0 Production deployment follow-up (2026-12-02)

- Vercel build was triggered for commit `5d7a741`.
- **BLOCKED:** `scripts/build.mjs` stopped before Next.js compilation because Vercel has no `DATABASE_URL` configured. The project environment-variable listing returned an empty set.
- The database bootstrap guard was not disabled. This avoids publishing a misleading build that cannot support the PostgreSQL-backed application.
- Next action: configure the pooled PostgreSQL/Neon URL directly in Vercel Project Settings → Environment Variables, then redeploy.
- No claim is made that v0.8.0 is live on the public site.


## v0.9.0 — Expanded GitHub source archive (2026-12-02)

| Check | Status | Evidence / limitation |
|---|---|---|
| GitHub repository inventory | PASS | 101 repository records in the local manifest |
| Dossier register | PASS (scoped) | 101 structured dossier records; review labels and limitations are retained per dossier |
| README snapshots | PASS (scoped) | 74 repositories marked with archived README snapshots in the manifest |
| Selected source fetch/archive | PASS (scoped) | VYRO pipeline, Ocha, Claude skill, AION, Lyra-LLM, and Sentience Engine files archived with source blob IDs |
| Source provenance | PASS (scoped) | Source paths and Git blob SHA-1 IDs recorded in dossier `source_refs` / provenance documentation |
| Credential exclusion | PASS (pattern screening) | Private keys and common provider/GitHub token patterns were excluded; placeholder values are not treated as live credentials |
| Same-site `/next` UI | SOURCE UPDATED | Counts and per-file source references are displayed; dossier navigation remains `/next?repo=...` within the site |
| Local lint / typecheck / production build | NOT RUN | No local checkout with installed dependencies was available in this GitHub connector workflow |
| Runtime / integration tests | NOT RUN | Source snapshots were not executed against external services |
| Browser / mobile QA | NOT RUN | Requires a running deployment and browser session |
| Live Vercel deployment | BLOCKED / NOT VERIFIED | Production/Preview need the pooled PostgreSQL `DATABASE_URL`; the build guard must remain enabled |

### Coverage interpretation

- Current manifest audit-state distribution: 75 `readme-reviewed`, 5 `source-reviewed-no-readme`, and 21 `metadata-only`. The README snapshot register independently marks 74 snapshots as archived.
- The 101 dossier records contain 47 explicit `readme-reviewed` labels, 39 unspecified review labels, five empty/no-file records, seven source-reviewed/no-README records, and three source-inventory-only records. These counts describe distinct fields in the current data and should not be collapsed into a full code-audit claim.
- The archive collector's separate `source_coverage` reports 97 source-snapshotted repositories (75 README-reviewed and 22 without README), four empty repositories, and 141 file entries across 12 bundles. This is a collection-stage counter and should be read separately from the manifest audit states and dossier review labels. Three private repositories are excluded from public source mirroring.
- README snapshots and selected scripts are archival evidence. They do not prove that the described feature is implemented completely, secure, tested, deployed or connected to a live third-party account.
- Do not archive `.env` files, live credentials, private keys, WhatsApp sessions, private runtime modules, user data, or confidential deployment state.


### Latest index reconciliation — 2026-12-02

- Dossier count: 101 across the 101-repository metadata inventory.
- Manifest audit states: 75 README reviewed, 5 source reviewed without a README, and 21 metadata-only.
- README snapshot register: 74 archived README snapshots.
- Dossier review labels: 47 explicit README-reviewed, 39 unspecified, 5 empty/no-file, 7 source-reviewed/no-README, and 3 source-inventory-only.
- Archive collector aggregate: 97 source-snapshotted repositories (75 README-reviewed and 22 without README), 4 empty repositories, 141 file entries across 12 bundles.
- The three private repositories listed in provenance exclusions are not mirrored as source into this public repository.


## v0.9.0 — Expanded GitHub source archive — 2026-12-02

### Archive result
- Repository inventory: 101 repositories.
- Public source snapshots: 94 repositories (74 README snapshots, 20 no-README source snapshots).
- Dossier register: 81 records.
- Empty Git repositories: 4.
- Private repositories excluded from source mirroring: 3 (axiom-lm, cuankita-market, rise-crystals).
- Public source bundles: 9 files, 119 upstream file entries (batch-02 through batch-10).
- /next now differentiates README/source snapshot, private exclusion, empty repository, and metadata-only status; it uses internal same-site routing only.

### Verification and limits
- GitHub tree scans were performed for the previously metadata-only repositories. Actual source paths were used; no filename guesses were archived.
- Upstream Git blob object IDs are recorded as provenance. They are Git SHA-1 object IDs, not SHA-256 content checksums.
- WhatsApp session/authentication material, pre-keys, runtime DBs, environment credentials, private source bodies and binary assets are excluded from the active public archive.
- The initial versions of private-source exclusion batches 11–13 were committed before visibility reconciliation. Their active versions now contain only exclusion metadata; earlier commit history may still expose those bodies. No history rewrite was done because it would require a force-push and would alter commit history.
- Dependency-backed lint, TypeScript typecheck, full production build, live integrations, browser/mobile QA and production deployment were not run in this GitHub connector workflow.
- Vercel production/preview build remains blocked until the required pooled PostgreSQL DATABASE_URL is configured. Do not bypass this guard.


## v0.9.0 — Final source archive coverage (2026-12-02)

| Check | Status | Evidence / limitation |
|---|---|---|
| Repository inventory | PASS | 101 repositories indexed |
| Dossier register | PASS (coverage register) | 101 dossier records; evidence labels retained per repository |
| Public README snapshots | PASS (scoped) | 74 README snapshots marked archived |
| Public source snapshots | PASS (scoped) | 94 repositories snapshotted: 74 README-backed and 20 source-reviewed without README |
| Empty repository records | PASS | 4 repositories explicitly recorded as empty |
| Private source exclusion | PASS | 3 private repositories excluded from public source mirroring; one private README review was not mirrored |
| Bundle/provenance inventory | PASS (scoped) | 119 file entries across 9 bundles, with source paths and Git blob SHA-1 identifiers |
| Same-site `/next` route | SOURCE UPDATED | Details remain on `/next?repo=...`; no GitHub View or new-tab links are authored |
| Local lint / typecheck / production build | NOT RUN | No full local checkout/dependency-backed build was run in this connector workflow |
| Runtime / integration tests | NOT RUN | Archived source was not executed against external services |
| Browser / mobile QA | NOT RUN | Requires a running application and browser session |
| Vercel Production | BLOCKED | Build stops because `DATABASE_URL` is not configured; the database guard remains enabled |

### Evidence classification

- Manifest and dossier evidence classes: 74 README-backed, 16 source-reviewed without README, 4 source-inventory-only, 4 empty repositories, and 3 metadata-only.
- README-backed means a README was retrieved and used as documentation evidence. It does not mean every script or feature was reviewed.
- Source-reviewed without README means selected source, manifest or scripts were found without a root README; it does not mean every file was audited.
- Source-inventory-only records identify available source paths or evidence without implementation verification.
- A source snapshot is an archival copy with provenance; it does not prove build success, security, correctness, runtime operation, third-party integration, or deployment.
- Private repositories `axiom-lm`, `cuankita-market`, and `rise-crystals` are excluded from source mirroring to this public Library. Do not copy `.env`, tokens, private keys, sessions, private runtime modules, or user data.
