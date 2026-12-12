

## Project catalogue redesign — 2026-12-07

### Implemented

- Rebuilt `/projects` into an editorial portfolio landing page with responsive catalogue cards, category filters, local search, sorting, project count, stack tags, status/version labels, and dossier links.
- Preserved the complete 15-entry curated portfolio list and placed four featured entries first.
- Added dedicated WHISKAY-BOT vector artwork and documented provenance for each current project visual.
- Added responsive layout rules for desktop, tablet, and narrow mobile viewports; card art and copy now use a consistent hierarchy and bounded image ratio.

### Verification boundary

- The asset checker validates SVG structure and route references.
- Interactive filtering is local state and does not imply live GitHub synchronization.
- Visual/browser QA on physical Android devices and production deployment remain separate checks and must not be described as complete without a successful run.

## Minimal portfolio landing — 2026-12-07

### Implemented
- Replaced the dense project landing composition with an editorial introduction, selected project previews, compact navigation directory, and expandable full register.
- Added links to existing Library destinations, preserving all 15 curated projects, local search, category filters, internal dossiers, and LUMÓRA product listing.
- Documented that curated project metadata is not live operational evidence.

### Verification boundary
- Static source and asset checks are covered by the repository quality workflow.
- Browser rendering, physical Android screenshot review, and Vercel production deployment remain unverified until separately observed.

## Dossier and Project Intelligence refinement — 2026-12-08

### Implemented
- Refined repository dossier layout and responsive information hierarchy.
- Added copy identity, copy clone command, upstream navigation, and browser print/PDF action.
- Added searchable folder-grouped source explorer with counts and selected-file state; source allowlisting remains enforced by the existing server reader.
- Added progressive repository list rendering in `/next`, showing 18 results at a time and loading additional results on demand.

### Verification boundary
- Existing source-reader and intelligence tests remain applicable; CI must run lint, typecheck, and production build against this commit.
- Clipboard permissions, browser print output, physical Android layout, and production deployment are not inferred from code changes.

## Digital Hub directory — 2026-12-08 (v0.22.0)

### Implemented
- Added `/hub` as a central directory to ten existing Library destinations.
- Added responsive cards, editorial hero, platform principles, and CTA links.
- Added access through Command Search, footer, homepage, sitemap, and roadmap.
- Bumped application version to 0.22.0 and updated README.

### Verification boundary
- CI verifies lint, typecheck, source tests, and Next.js production compilation.
- Physical-device visual QA remains separate from CI.


## Git Autonomy & Repository Governance — 2026-12-09 (v0.23.0)

### Implemented
- Reconciled the repository register to 113 live owner repositories and 109 dossier entries; archived eight additional public README snapshots.
- Added Git Autonomy policy, baseline state, append-only JSONL event history, and a cross-repository scanner for repository metadata, root files, tracked path indicators, open issues and pull requests.
- Added scheduled GitHub Actions automation and a single Library governance issue synchronization path.
- Added local Git policy hooks and unit tests.

### Safety and verification boundaries
- Child repositories are read-only. The only automated writes target this Library repository.
- Private repository source is not mirrored. Path-based warnings are indicators, not proof of secret exposure.
- Full workflow execution requires the owner-wide read-only `GH_AUTONOMY_TOKEN` secret. CI test/build and the first scheduled scan must be verified after the commit.
- Ocha Lidya Bot tracked operational JSON/JSONL/backup paths are marked for owner review; no credentials are reproduced.

### Privacy boundary refinement
- Public Issues and Pull Requests are indexed; private repository issue details are excluded from public Library data.
- The intentional shared event journal path is allowlisted by the local pre-commit policy, while runtime JSONL/log/backup paths remain blocked.

- Issue lifecycle index covers open and closed public Issues and Pull Requests; private repository issue metadata remains excluded from the public Library.


## Archive hygiene and Git Autonomy operations — 2026-12-12 (v0.23.1)

### Implemented
- Moved `AGENTS.md` to `docs/governance/AGENTS.md` and removed the root copy.
- Moved `SHA256SUMS.txt` to `archive/manifests/SHA256SUMS.txt`.
- Updated the Git Autonomy writer and Actions workflow for the new manifest location.
- Scoped default Actions token permissions to read-only; write permissions are declared only for the inventory job.
- Synchronized application and npm lockfile versions at `0.23.1`.
- Added an operator runbook for cross-repository governance.

### Verification boundary
- This change is prepared on a dedicated upgrade branch and must pass repository CI before merge.
- The first complete owner-wide scan remains blocked until `GH_AUTONOMY_TOKEN` is configured in repository Actions secrets.
- No child repository is written to; private source and private issue details remain excluded.


## v0.24.0 — full Library upgrade — 2026-12-12

### Repository Intelligence v2
- Git Autonomy now inventories up to 50 public branch names per repository and the latest published GitHub release.
- Repository reports and issue indexes move to schema version 2.
- The 9 December inventory baseline is retained until the owner-wide read-only scan runs with `GH_AUTONOMY_TOKEN`; no partial page of repository metadata is presented as a complete refresh.

### Project Dossier v2
- Added `/projects/[slug]` internal detail pages for all 16 curated project and brand records.
- Added stack, status, evidence/provenance boundary, asset references, and internal upstream dossier navigation.
- All catalogue previews now navigate within the Library.

### Unified Asset Registry
- Added `/assets` and a metadata registry with provenance, usage, format, dimensions, and status.
- Added five 3840×2160 SVG covers. Existing source artwork and the approved Lumóra label master remain unchanged.
- Razzaq Ventures cover is editorial artwork, not the master RV logo; VYRO MEDIA is registered as an independent brand.

### Design System v2
- Added responsive project detail and asset registry layouts, shared editorial treatments, keyboard focus-visible states, and reduced-motion support.

### Production Reliability
- Added project-registry integrity tests and a route smoke-test script.
- Extended `/api/health` with release version, deployment commit, environment, and database connectivity.
- Pinned GitHub Actions checkout and setup-node actions to reviewed commit SHAs and included the registry test in quality checks.

### Verification boundary
- Vercel preview and CI must pass before merging to main and promoting production.
- The first full Git Autonomy v2 scan requires `GH_AUTONOMY_TOKEN` in GitHub Actions secrets.
- Child repositories remain read-only; private source, branch names, release details, README bodies, and issue details are excluded from public Library data.


## v0.25.0 — Service-first homepage and member entry — 2026-12-12

### Implemented
- Removed featured project cards and product promotion from the homepage; the full project/repository catalogue remains on `/projects`.
- Added a compact member access band at the top of the homepage with dedicated create-account and login routes.
- Reworked the homepage into a responsive six-category service directory. Each card opens the corresponding detail anchor on `/services`.
- Simplified primary navigation to Services, Project Archive, and Library while retaining secondary destinations in quick navigation.
- Bumped application and lockfile versions to `0.25.0`.

### Account readiness and verification boundary
- Existing registration/login forms still use the Nexora Cloud same-origin BFF and HttpOnly session cookie.
- Vercel environment inventory did not contain `NEXORA_CLOUD_URL`, `NEXORA_LIBRARY_INTEGRATION_KEY`, or `NEXORA_PUBLIC_REGISTRATION_ENABLED`; public registration remains disabled by design.
- Supabase PostgreSQL is configured and healthy, but the current member forms are not wired to Supabase Auth. No provider migration or OTP bypass was introduced.
- Do not describe account creation as operational until identity persistence, password verification, session refresh/logout, WhatsApp OTP delivery, and abuse controls pass an end-to-end production test.

### Verification boundary
- Source updates are on a review branch. CI/build and Vercel preview must complete before merge/deploy.
- Physical Android visual QA remains pending; the screenshot supplied on 12 December was used as the layout reference.


## v0.25.1 — Registration form visibility fix — 2026-12-12

- Render the two-step member registration form unconditionally instead of replacing it with a pre-launch placeholder.
- Put full name, date of birth, and mobile / WhatsApp number in the first step; keep username and password setup in the security step.
- Remove mandatory avatar upload so it does not block basic registration.
- Keep server-side Nexora activation gate. When account service credentials and the public-registration switch are absent, the form remains usable for previewing and validation but does not send or persist personal data; submitting shows a clear status message.
- Update the integration contract tests to enforce visible form rendering and safe submission gating.

Verification boundary: UI visibility and form validation are covered by CI; actual account creation and WhatsApp OTP remain unavailable until the Nexora service is connected and tested.
