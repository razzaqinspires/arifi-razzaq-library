# Arifi Razzaq Library — Worklog

## 2026-11-14 — v0.5.0 automated startup and Vercel database bootstrap

**Scope:** Reduce setup to one local start command and make Vercel deployments fail fast unless Neon PostgreSQL is reachable and the application schema is ready.

**Changes made in source:**

- Replaced direct `next dev` / `next start` npm scripts with `scripts/launch.mjs`: `npm run dev` and `npm start` load private `.env` files, run the database bootstrap, verify required tables, and only then start Next.js. Local `npm start` also runs `next build` automatically if `.next/BUILD_ID` is missing; `ARIFI_REBUILD_ON_START=true` forces a fresh build.
- Hardened `scripts/setup-db.mjs` with a PostgreSQL connection preflight, transaction-level advisory lock, one transaction for the idempotent schema, and post-apply core table verification.
- Replaced the plain `next build` npm script with `scripts/build.mjs`. On Vercel (`ARIFI_VERCEL_BUILD=1` or the Vercel system environment), it requires `DATABASE_URL`, runs the schema bootstrap, then executes `next build`. Local builds remain independent of a live database.
- Added `scripts/check-db.mjs`, `npm run db:check`, and a no-store `/api/health` route that returns 200 only when PostgreSQL is reachable.
- Reduced the lazy `pg` pool to one connection per warm Node.js function instance and retained the requirement to use Neon pooled connection URLs.
- Added `vercel.json` with the explicit `ARIFI_VERCEL_BUILD=1 npm run build` hook and documented the difference between application startup and one-time Neon infrastructure provisioning.
- Updated README, architecture, deployment/security, Neon setup, AGENTS, and QA records. Increased project version to 0.5.0.
- Added a safety guard so `npm run neon:setup` refuses to provision infrastructure in the Vercel build/runtime.

**Lifecycle design:** `npm start` is the local single-command production startup. Vercel does not run a permanent `npm start` process; its build invokes `npm run build`, and its Node.js Functions connect to Neon at request runtime. The Neon Console/CLI is not launched on each request or build. The owner-authorized `neon init` / `neon deploy` step remains a one-time infrastructure operation. Only PostgreSQL app-schema bootstrap is automated; Neon Auth, AI Gateway, Object Storage, Functions, and Realtime are not claimed as wired.

**Verification performed in this workspace:**

- `node --check` passed for all four `scripts/*.mjs` modules.
- JSON parsing and npm hook assertions passed for `package.json` and `vercel.json`.
- `bash -n scripts/setup-neon.sh` passed.
- TypeScript `transpileModule` syntax checks passed for `app/api/health/route.ts` and `lib/db.ts` (syntax only, not a dependency-backed typecheck).
- A temporary mock `pg` + mock Next CLI simulation confirmed the local `npm start` control flow (`schema bootstrap → next start`) and Vercel build flow (`schema bootstrap → next build`). The test stubs were removed; this does not verify a real database or Next.js build.
- Negative preflight tests confirmed that local startup rejects a missing `DATABASE_URL` and Vercel build rejects a missing `DATABASE_URL` before invoking Next.js.
- Dependency-backed `npm run lint`, `npm run typecheck`, real `npm run build`, real Neon connection/migration, live `/api/health`, and Vercel deployment remain unverified. `node_modules` is absent and no authorized database URL or accessible Vercel project is available in this workspace.

Catatan ini adalah rekam jejak perubahan proyek. Status dan hasil tes dicatat sesuai bukti yang tersedia; aktivitas yang belum diverifikasi tidak ditulis sebagai selesai.

## 2026-11-14 — Library portfolio, konsultasi website, templates, and Neon record

**Scope:** Expand the public Library into a portfolio and website-development consultation hub while retaining the existing Library, worklog, community feed, and Creator Studio.

**Changes made in source:**

- Added portfolio cards for HERU BALI TOUR, WHISKAY-BOT, and AISYAH × NEXORA with status labels that distinguish a published site from ongoing software projects.
- Added a website-development consultancy section with WhatsApp contact `+62 831-9390-5842` and a prefilled inquiry link.
- Added a templates section for Tour & Travel, Company Profile, and Product & Brand Landing Page. HERU BALI TOUR is the live example; the other two are explicitly labelled starter concepts.
- Added offline-friendly HTML/CSS starter previews for Company Profile and Product Landing Page under `public/website-templates/`, plus a standalone template catalogue index.
- Preserved the HERU BALI TOUR source snapshot under `projects/client-work/heru-bali-tour/`, added a provenance record and SHA-256 manifest, and recorded the deployed URL `https://heru-bali-tour-website.vercel.app/`.
- Added infrastructure references for Vercel, Neon PostgreSQL, and WHISKAY-BOT.
- Added Neon project/branch metadata and a setup checklist in `docs/NEON_SETUP.md`; no password or database URI is stored.
- Added `scripts/setup-neon.sh` and `npm run neon:setup` as an explicit, owner-authorized setup workflow, with `npx` fallback if global CLI installation fails. It is not executed automatically during build.
- Updated the database setup script command to accept both `.env` and `.env.local`, and tightened Git ignore rules for environment files, Vercel local state, and private keys.
- Added repository-level operating rules in `AGENTS.md` so future updates maintain documentation, worklog, source provenance, and test records.

**Known project references:**

- HERU BALI TOUR public website: `https://heru-bali-tour-website.vercel.app/`.
- HERU BALI TOUR contact configured in the client deliverable: `082322589437`.
- Razzaq Ventures website consultation: `https://wa.me/6283193905842`.
- Neon Console: `https://console.neon.tech/app/projects/bold-pond-23834459/branches/br-fragrant-feather-azns5f5c`.
- Neon project ID: `bold-pond-23834459`; branch: `production`.
- WHISKAY-BOT repository: `https://github.com/razzaqinspires/whiskay-bot`.

**Neon state:** Project identifiers and owner-provided CLI setup instructions recorded. Neon CLI authentication, `neon init`, `neon deploy`, database URL retrieval, Vercel environment setup, schema migration against the real branch, service-specific application wiring, and end-to-end tests are not yet verified in this working environment. The actual Neon account login and infrastructure deployment must be completed from an authorized interactive shell.

**Tests:**

- HTML parser checks passed for the template catalogue, the two new static templates, and the stored HERU BALI TOUR page.
- `package.json` JSON parse passed.
- `node --check` passed for `scripts/setup-db.mjs` and the HERU BALI TOUR booking script `projects/client-work/heru-bali-tour/app.js`.
- TypeScript transpile syntax checks passed for `app/page.tsx`, `app/layout.tsx`, `components/business-showcase.tsx`, `components/site-header.tsx`, and `components/site-footer.tsx` (zero syntax diagnostics).
- `bash -n scripts/setup-neon.sh` passed (no output).
- `npm install` was attempted but failed because the npm registry hostname could not resolve in this environment (`EAI_AGAIN registry.npmjs.org`). No dependencies or lockfile were installed.
- Global `tsc --noEmit` was attempted but cannot typecheck the app because the project dependencies and type declarations (`next`, `react`, `pg`, `@types/node`) are unavailable; these are dependency-resolution errors, not a completed typecheck.
- ESLint, dependency-backed typecheck, production build, browser tests, and Neon-backed API tests remain pending. Vercel deployment was not performed: the connected Vercel context returned no accessible teams/projects in this session.

## 2026-11-12 — v0.3.0 worklog and community expansion

- Added separate editorial posts and community discussions while retaining release/library data.
- Added post comments and moderation endpoints, Creator Studio management, content taxonomy, and publication documentation.
- Added architecture, deployment/security, workflow, and QA documentation.

## Prior baseline

The original Library supported downloadable releases, detail pages, engagement actions, anonymous visitor comments, and a password-protected Creator Studio. Existing source and documented behavior should be preserved unless a specific migration is required.

## 2026-11-14 — v0.6.0 portfolio architecture correction

**Scope:** Remove repeated portfolio content, stop presenting third-party infrastructure consoles as public portfolio items, split content into dedicated navigation pages, and add landscape visual covers to portfolio and post cards.

- Replaced `SELECTED DIGITAL WORKS` with a project-focused section and unique project descriptions.
- Removed public Neon Console and Vercel provider cards from the home page.
- Added separate routes: `/projects`, `/services`, `/journal`, `/community`, `/library`, `/templates`, and `/infrastructure`.
- Clarified journal purpose (traceable development history) separately from community purpose (discussion, questions, feedback, collaboration).
- `/infrastructure` now lists only owned Razzaq Ventures systems: WHISKAY-BOT, AISYAH × NEXORA, WHISKAY RPG, and Arifi Razzaq Library.
- Added five landscape cover assets for HERU BALI TOUR, WHISKAY-BOT, AISYAH × NEXORA, WHISKAY RPG, and LUMÓRA. Generated covers are illustrative art, not product screenshots.
- Added category-specific landscape fallbacks for public posts without custom covers.
- Added Tour & Travel starter template and updated navigation/footer labels.

**Verification:** image assets and route files were created; static source and path checks are recorded in the release QA note. Dependency-backed lint/typecheck/build and live deployment still require an environment with installed packages and authorized deployment access.

**Additional v0.6.0 verification note:** `node --check` passed for the existing `.mjs` scripts; package JSON, route presence, image dimensions, showcase copy, and owned-systems content checks passed. Global `tsc --noEmit` was attempted but failed because this workspace has no installed Next.js, React, PostgreSQL, or Node type dependencies. Production build, ESLint, browser tests, and deployment remain pending.

## 2026-11-15 — WHISKAY-BOT v2.35.58 Stage 82: SPR audit contention and menu response recovery

**Scope:** Record the next WHISKAY-BOT iteration based on the supplied production `.accesscheck` output and SPR lock timeout logs.

- Separated SPR audit reads from mutation writes. `list`, `stats`, and `findOutbound` now read the atomically replaced JSON file without acquiring a persistent write lock or rewriting the file.
- Added batch receipt updates. Duplicate status events are coalesced, statuses are monotonic, and untracked/unchanged receipts do not rewrite the audit file.
- Updated Baileys `messages.update` and `message-receipt.update` listeners to submit one receipt batch per event.
- Added owner-only read-only `.sprhealth` / `.spraudithealth` diagnostics and extended `.accesscheck` with SPR lock/write-pressure indicators.
- Added a bounded quick-menu fallback for slow full-menu rendering; `.menu full` requests the full render path.
- Preserved the Stage 81 OTP gateway in `src/index.js` and did not modify API keys, OTP secrets, WhatsApp auth/session data, owner records, or ban records.
- Verified the uploaded OBRA contributor source and the preserved `vendor/library/obra/obra-original.cjs` have identical SHA-256 bytes. The original contributor file was not edited; the existing adapter and command surface remain separate.
- Added a Stage 82 journal entry and a community discussion seed, each with its own original landscape SVG cover (`whiskay-stage82-reliability.svg` and `whiskay-stage82-community.svg`). The covers are hand-authored vector illustrations; AI image generation was unavailable in this session.

**Local verification:** `npm run verify:stage82-all` passed 94/94 tests across Stage 82, Stage 81, Stage 80, Stage 79, and Stage 75. An additional Stage 75/78/79 run passed 32/32 tests. Changed-file syntax checks passed. Live production diagnostics, full `npm test`, dependency-backed build/lint, and public Library deployment were not performed in this workspace. Upstream research also recorded Baileys issue #2901 (rc13/rc14 forced session refresh report) and the closed PR #2372 review caveats; these were documented, not patched into the vendored dependency.


## 2026-12-02 — v0.8.0 GitHub engineering archive

**Scope:** Turn `/next` into the internal project-record destination and populate the Library with fetched GitHub repository evidence rather than relying on a manually maintained static repository list.

- Refreshed the GitHub metadata manifest for 100 repositories returned by the account listing plus one directly confirmed repository, including visibility, default branch, repository size, URL and audit status.
- Fetched and reviewed README files for 20 selected projects; created structured dossier records with source-derived summaries, stacks, inspected files and known limitations.
- Fetched and preserved 20 README snapshots under `archive/github-source/<repository>/README.md`.
- Fetched and preserved selected executable sources: Arifi Library startup/build/database/integration-check scripts, Nexora Cloud bootstrap, and VYRO Media catalog validator/API guard/content/voice proxy files.
- Recorded original Git blob SHA-1 identifiers and source paths in `archive/github-source/PROVENANCE.md`; these are Git object IDs, not SHA-256 checksums.
- Replaced the static /next repository grouping with a data-driven manifest and same-site `Link` navigation to `/next?repo=...`. No repository card opens GitHub View or a new browser tab.
- Updated repository register and source audit documents. Metadata-only repositories are explicitly not presented as source-audited.

**Verification boundary:** GitHub fetch and write operations succeeded for the files listed in the provenance manifest. A local dependency-backed lint/typecheck/build, browser QA, and live Library deployment were not run in this session. README-level review does not prove runtime or deployment status.


**Production deployment follow-up (2026-12-02):** GitHub push triggered Vercel Production build for commit `5d7a741`. The build reached the project build script and stopped because `DATABASE_URL` is absent from the Vercel project environment. The environment-variable listing returned no configured project variables. This is an infrastructure configuration blocker, not evidence of a source compilation error. The database guard was intentionally not bypassed. Configure the pooled Neon/PostgreSQL URL directly in Vercel Project Settings → Environment Variables for Production (and Preview if needed), then redeploy. Do not paste the credential into chat or commit it.


## 2026-12-02 — Repository dossier reconciliation

- Reconciled manifest and dossier records with README snapshots already present under `archive/github-source/`.
- Current source-index state: 48 dossiers in the Library index, with 28 additions beyond the original 20 selected dossiers.
- Manifest status was updated to reflect repositories with reviewed README evidence; metadata-only records remain explicitly marked for repositories without a dossier.
- Audit register now includes the added source summaries, fetched-file lists, and verification boundaries.


## 2026-12-02 — Repository source audit continuation

- Expanded repository dossier index to 66 of 101 repositories.
- Coverage now includes 63 README-backed dossiers, 3 source-reviewed/no-README or empty records, and 35 metadata-only repositories pending further inspection.
- Reconciled `data/github/repositories.json` audit status to match the dossier records.
- Updated source audit register with the additional 18 dossiers and consolidated coverage counts.
- README capture is not a full implementation, dependency, test, security, or production-deployment audit. Selected scripts and manifests remain identified separately.


## 2026-12-02 — v0.9.0 expanded GitHub source archive

- Reconciled the 101-repository inventory with the current dossier index: 101 dossiers, 74 README snapshots, 21 metadata-only repositories and 5 source-reviewed/no-README records.
- Added selected fetched source to the archive for VYRO Instagram Publisher, VYRO Publishing Scheduler, VYRO Script Intake, and VYRO Video Render Engine. Captured relevant contracts, model schemas, CLIs, queue/render workflows, examples, tests, and integration docs.
- Expanded Ocha Lidya WhatsApp Bot evidence with AI engine/catalog docs, hot-reload and Git sync docs, plugin loader, source-batch policy, model catalog worker, paired-release notes, and Git setup scripts. Private runtime, sessions and credentials were excluded.
- Added Claude AI Connector Skill source/operations files, AION bootstrap/command/media utilities, Lyra-LLM core/training/upgrader files, and Sentience Engine entrypoint/orchestrator/schema/manifest snapshots.
- Kept source bytes from fetched files and recorded the original Git blob SHA-1 in the dossier source references/provenance record. Git blob SHA-1 is an object ID, not a SHA-256 checksum.
- Updated `/next` to show dossier, README snapshot and metadata-only counts, and to expose source file paths and blob IDs while keeping repository details on the same site route.
- Bumped package metadata to v0.9.0 and updated README/release documentation.

**Verification boundary:** GitHub fetch/write operations were successful for the listed snapshots. File paths were taken from repository search results, explicit README references, or successful fetches. A missing root README is not treated as an empty repository unless the repository response explicitly identifies it as empty. No full local lint/typecheck/build, runtime integration tests, browser QA or production deployment was completed. The Vercel `DATABASE_URL` requirement remains a separate infrastructure blocker.


**Coverage reconciliation:** The latest dossier JSON contains 101 records. Its review labels are 47 `readme-reviewed`, 39 unspecified, 5 empty/no-file, 7 source-reviewed/no-README and 3 source-inventory-only. The manifest separately marks 74 README-reviewed, 24 metadata-only, one empty, and two source-reviewed/no-README. Archive-level `source_coverage` reports 94 source-snapshotted repositories (74 README-backed, 20 without README), four empty repositories, and three private source exclusions. These fields describe different stages and must not be read as a full code audit.


**Latest index reconciliation (2026-12-02):** The dossier JSON now contains 101 records. Manifest audit states are 75 `readme-reviewed`, 5 `source-reviewed-no-readme`, and 21 `metadata-only`. The README snapshot register marks 74 snapshots as archived. Dossier labels are 47 `readme-reviewed`, 39 unspecified, 5 empty/no-file, 7 source-reviewed/no-README, and 3 source-inventory-only. The archive collector separately reports 97 source-snapshotted repositories, including 75 README-reviewed and 22 without README, plus 4 empty repositories and 141 file entries across 12 bundles. Private source repositories remain excluded from the public archive. These are collection and classification counts, not a claim that all code was audited or executed.


## 2026-12-02 — Repository archive continuation and coverage reconciliation

- Audited Git trees for the 81 repositories previously labelled metadata-only and selected README files, manifests, documentation, scripts, entrypoints, and tests based on actual paths.
- Added twelve source-derived dossiers, bringing the current dossier register to 81 records.
- Reconciled the public archive to 94 source-snapshotted repositories: 74 README snapshots and 20 no-README source snapshots. Four Git repositories are empty; three private repositories are not mirrored in the public Library.
- Added source-bundle manifests and retained upstream Git blob object IDs. Current content bundles are batch-02 through batch-10, totaling 119 file entries.
- Kept private axiom-lm, cuankita-market, and rise-crystals source bodies out of the active public archive. WhatsApp auth/session data, pre-keys, runtime database state, environment credentials, and binary assets are excluded.
- Refined /next to show source snapshot state separately from README review, private-source exclusion, empty repository state, and metadata-only entries. Detail navigation remains the same-site /next?repo=... route; no GitHub View link or new tab was added.

**Verification boundary:** repository trees and source files were fetched through the connected GitHub integration; archive writes and manifest updates returned commit IDs. No local dependency-backed lint/typecheck/build, live integration tests, browser QA, or production deployment was performed. Vercel still requires the pooled PostgreSQL DATABASE_URL. Batches 11–13 are public-source exclusion records; their original earlier versions may remain in Git commit history. No force-push/history rewrite was performed.


## 2026-12-02 — v0.9.0 final source archive reconciliation

- The current GitHub inventory contains 101 repositories and 101 dossier records.
- Public archive evidence classes: 74 README-backed repositories, 16 source-reviewed repositories without README, 4 source-inventory-only, 4 empty, and 3 metadata-only.
- Public source archive coverage: 94 repositories snapshotted (74 README-backed and 20 without README), 4 empty repositories, and 3 private repositories excluded from source mirroring.
- The archive collector reports 119 file entries across 9 source bundles. Source bundles and the consolidated provenance inventory retain upstream blob SHA-1 identifiers and original repository paths.
- The internal `/next` index uses same-site `/next?repo=...` navigation and displays per-repository archive status and paths. It does not link out to GitHub View or open dossier details in a new tab.
- Private repository bodies are not included. `axiom-lm`, `cuankita-market`, and `rise-crystals` remain metadata-only/private-exclusion records; the stale Axiom provenance row was removed after verifying the archived path no longer exists.

**Verification boundary:** GitHub source fetching, archiving and register updates were performed through the connected repository tools. No complete local lint/typecheck/Next.js build, browser test, external service test or production deployment was completed. The latest Vercel Production build still stops at the required missing `DATABASE_URL` check; no credential was added or exposed.


## 2026-12-02 — v0.10.0 GitHub inventory refresh and reproducible export

**Scope:** Continue the repository archive update, reconcile the live GitHub inventory, expose project dossiers as Markdown, and provide a repeatable export workflow.

**Changes committed:**

- Added `scripts/sync-github-repositories.mjs` and `npm run github:sync`. The script reads the authenticated GitHub repository inventory, preserves manual dossier/source-audit fields, marks missing upstream entries as historical, and generates a Markdown catalogue.
- Added optional `--with-readmes` fetching for public repositories. It records upstream Git blob SHA and local SHA-256, skips oversized/non-text content and credential-like strings, and never fetches private source.
- Refreshed `data/github/repositories.json`: 100 repositories in the current GitHub listing and one historical record retained from the previous inventory. Updated dossier coverage accordingly.
- Updated `/next` to label historical entries separately and to display language/last-updated metadata when available. Dossiers remain on the internal `/next` route without opening GitHub View or a new tab.
- Updated README, repository register and source audit notes to v0.10.0. Added a reproducible source-export workflow; generated ZIP excludes `.git`, dependency/build caches, old ZIPs, and private environment files.

**Verification status:** GitHub listing and repository files were fetched through the connected GitHub integration. This commit does not claim that local `npm install`, lint, typecheck, full Next.js build, browser QA, production deployment, or live database checks were executed. The repository source archive continues to exclude private repository bodies and secrets.

## 2026-12-06 — Portfolio visual asset system refresh

**Scope:** Correct the Lumóra project visual to the Lavender sticker reference and make project artwork consistent across the homepage, project register, and journal fallbacks.

- Added `public/images/projects/lumora-sticker.svg`, a resolution-independent label illustration based on the saved sticker reference. It follows the ivory horizontal label, double black border, RV mark, LUMÓRA wordmark, lavender botanical, Lavender scent line, Relax / Calm / Balance tagline, and soy wax / 85 g / 100 ml specification row. This is a vector reconstruction for the Library, not the original print-production source file.
- Added original vector key art for WHISKAY RPG and AISYAH × NEXORA. The illustrations are portfolio concepts and are not represented as screenshots of running software or completed hardware.
- Updated homepage featured-work imagery, the Lumóra product visual, project dossier cards, and post category fallbacks to use the new assets.
- Added `npm run assets:check` to validate SVG structure, required label copy, and UI asset references; integrated it into the GitHub quality workflow.
- Added `docs/PROJECT_VISUAL_ASSETS.md` with provenance, rendering, and commercial-use boundaries. Historical JPEG assets remain in place.

**Verification:** The asset-check results and dependency-backed checks are recorded by the GitHub Actions run for this commit. A Vercel production deployment is not claimed.

## 2026-12-06 — In-page engineering source reader

**Scope:** Make archived source files readable from the Library's `/next` dossier without sending visitors to the upstream GitHub file viewer.

- Added a read-only source snapshot reader for expanded archive files and dated source-bundle JSON entries.
- Added same-page dossier links for individual files and README snapshots, using the `file` query parameter.
- Added manifest allowlisting, repository/path containment checks, symlink containment, supported text-format filtering, a 350 KiB preview cap, and exact source-bundle identity matching.
- Displays storage origin, line/byte counts, and upstream Git blob SHA when recorded. Does not silently fall back to current upstream content or rewrite archived bytes.
- Added isolated tests for direct snapshot reads, batch bundle reads, path traversal, manifest allowlisting, file type, and size limits.

**Verification:** The dedicated test is wired into GitHub Actions as `source-reader:test`. The workflow result is the authority for the repository build/test outcome.

## 2026-12-06 — Interactive Project Intelligence Dashboard

- Replaced the empty `/next` landing state with a portfolio-level Project Intelligence Dashboard. Existing `/next?repo=<name>` dossier routing remains intact.
- Added dataset-cutoff-aware metrics for active public repositories, source snapshots, archived path counts, and reviewed README/source records.
- Added evidence coverage, stack notes index, category distribution, and recent repository activity derived from the checked-in repository/dossier inventory.
- Added client-side repository search, category/evidence filters, and deterministic sorting without additional API requests.
- Added a pure summary helper, tests, documentation, and a GitHub Actions quality step.
- Dashboard labels explicitly distinguish recorded documentation evidence from runtime/security/deployment verification and stack notes from dependency manifest analysis.


## 2026-12-07 — Project catalogue redesign and visual identity pass

**Scope:** Reconstruct the public `/projects` page after mobile review showed oversized, inconsistent project covers and weak information hierarchy.

- Rebuilt the page as a responsive project catalogue with a clear hero, portfolio summary, live local search, category filters, deterministic sorting, and consistent project cards.
- Restored all 15 curated portfolio entries to a single searchable catalogue, with four featured projects (WHISKAY-BOT, AISYAH × NEXORA, WHISKAY RPG, and LUMÓRA) shown first.
- Added concise project summaries, technical context, stack tags, status/version metadata, repository identifiers, and same-page internal dossier links to `/next?repo=<name>`.
- Added original WHISKAY-BOT vector key art. Retained the Lumóra, AISYAH × NEXORA, and WHISKAY RPG artwork with explicit provenance boundaries.
- Introduced a dedicated visual system: graphite surfaces, restrained gold accents, editorial typography, balanced landscape art, compact metadata, and mobile-first spacing.
- Search and filters are local client-side interactions; they do not issue GitHub API requests. Repository data is a curated project register, not a live repository inventory.

**Verification:** Static asset integrity and UI reference checks are wired into `npm run assets:check`. Dependency-backed lint, typecheck, production build, browser/mobile screenshot QA, and Vercel deployment must be confirmed by CI and deployment evidence; they are not inferred from source edits.

## 2026-12-07 — Minimal portfolio landing and section directory

- Simplified `/projects` into an editorial landing with restrained RV identity, selected project previews, a directory of existing Library destinations, and an expandable complete register.
- Preserved all 15 curated project entries, local search and category filtering, same-site dossier links, and the external LUMÓRA product listing.
- Reduced repeated metadata and removed the oversized hero orbit/stat treatment from the active composition.
- Confirmed the route directory against existing App Router pages; no unsupported Releases page is advertised.
- Added `docs/PORTFOLIO_LANDING.md` with route inventory and evidence boundaries.

**Verification boundary:** CI must validate the source changes. Physical Android screenshot QA and production deployment are not inferred from this commit.

## 2026-12-08 — Dossier UX and Project Intelligence refinement

- Reworked dossier hierarchy with a wider editorial grid, clearer metric cards, consistent section spacing, and refined mobile breakpoints.
- Added local dossier actions: copy repository identity, copy a git clone command, open the upstream repository, and print/save the dossier as PDF through the browser.
- Replaced the flat archived-file list with a searchable, folder-grouped source explorer. It only displays paths already present in the archive manifest and preserves same-page source preview navigation.
- Improved the source viewer and print stylesheet for dossier export.
- Added progressive rendering to the repository index: first 18 results, then load 18 more, preserving local search and filters.
- Documented all new controls and their local-only behavior.

**Verification boundary:** Browser rendering, clipboard permission behavior, print-to-PDF output, mobile screenshot QA, and production deployment still require direct runtime verification. CI checks source correctness and production compilation only.

## 2026-12-08 — v0.22.0 Digital Hub directory

- Added `/hub` as the platform's central directory for ten existing destinations: projects, engineering archive, library, work journal, services, community, templates, roadmap, unified search, and infrastructure.
- Added responsive editorial hero, directory cards, platform principles, and focused next-step links.
- Added Digital Hub to command search, footer, homepage, sitemap, and roadmap.
- No new runtime dependency, API endpoint, or database schema was introduced.
- CI and production deployment are tracked separately; physical-device visual QA remains outstanding.


## 2026-12-09 — v0.23.0 Git Autonomy & Repository Governance

- Reconciled 113 repositories from two paginated GitHub search result pages; added eight missing public repositories and README snapshots, and expanded the dossier register to 109 entries.
- Corrected the misattributed `ocha-lidya-whatsapp-bot` name/ID row to `ocha-lidya-platform` after direct repository metadata verification.
- Added `git/` governance configuration, baseline state and append-only JSONL event history.
- Added `scripts/git-autonomy.mjs` to discover owner repositories, inventory public root files, review tracked-path risk indicators, index open Issues/PRs, detect repository metadata changes, and append deduplicated events.
- Added a scheduled GitHub Actions workflow (six-hour cadence) with a read-only cross-repository token and a Library-scoped write token for inventory commits and one governance summary issue.
- Added local pre-commit policy and post-commit metadata journaling hooks.
- Added unit tests for repository normalization, issue/PR classification, path-risk detection, metadata fingerprints, event transitions and concurrency mapping.
- Audited Ocha Lidya Bot public tree names; tracked operational JSON/JSONL/backup paths require owner privacy review. No credential values were copied into the Library.
- Child repositories remain read-only; no child issue is auto-closed, no PR is auto-merged, and no child source is pushed.
- First scheduled run requires configuring the `GH_AUTONOMY_TOKEN` repository secret.

- Privacy boundary: the public issue/PR index excludes private repository issue details; only public-repository issue metadata is exported.
- Added a deterministic identity-correction event for the prior ocha-lidya-platform repository-name/ID mismatch.

- Expanded issue history monitoring to include open and closed public Issues and Pull Requests, with explicit created, updated, closed, reopened and merged transitions.
