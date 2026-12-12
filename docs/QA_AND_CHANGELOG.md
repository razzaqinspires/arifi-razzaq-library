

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
