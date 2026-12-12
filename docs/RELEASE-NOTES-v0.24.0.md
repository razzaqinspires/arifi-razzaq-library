# Arifi Razzaq Library v0.24.0

Release date: 12 December 2026

## Scope

This release executes the six-part Library upgrade as one connected platform iteration.

### 1. Repository Intelligence v2
- Extend Git Autonomy to inventory public repository branches and latest releases.
- Keep GitHub as the upstream source of truth; Library stores metadata, selected snapshots, dossier evidence, and provenance.
- Retain the existing 113-repository baseline until the authenticated owner-wide scan refreshes it. Do not represent the 9 December snapshot as a fresh live scan.
- Keep private repositories metadata-only; no private source, README body, branch list, release details, or issue content is exported.

### 2. Project Dossier v2
- Add internal detail pages at `/projects/[slug]` for all 16 curated catalogue entries.
- Each dossier records summary, status, technology stack, evidence boundary, upstream repository link, and asset references.
- Source navigation remains internal at `/next?repo=...`; external links are reserved for upstream GitHub and approved product/site destinations.

### 3. Unified Asset Registry
- Add `/assets` and `data/asset-registry.json`.
- Register 11 artwork and brand assets with dimensions, format, provenance, status, project association, and usage.
- Add five 3840×2160 SVG vector covers for Lumóra, WHISKAY RPG, AISYAH × NEXORA, VYRO MEDIA, and Razzaq Ventures.
- Preserve the approved Lumóra label master. The Razzaq Ventures editorial cover is explicitly not a recreation or replacement of the master RV logo. VYRO MEDIA remains an independent brand.

### 4. Design System v2
- Add a consistent project-dossier and asset-registry layout, responsive grids, focus-visible states, and reduced-motion handling.
- Preserve the editorial, minimal, architectural visual direction and internal navigation.

### 5. Git Autonomy v2
- Add branch and latest-release inventory for public repositories.
- Keep child repositories read-only and private repository content excluded.
- Maintain append-only history and Library-scoped writes.

### 6. Production Reliability
- Expose version, deployment commit, environment, and database connectivity through `/api/health`.
- Add project-registry integrity tests and a route smoke-test script.
- Pin GitHub Actions checkout and setup-node actions to reviewed commit SHAs.
- Add the project-registry test to the required quality workflow.

## Verification boundaries

The preview build and quality workflow must pass before merge and production promotion. The first full owner-wide Git Autonomy v2 scan still requires the read-only `GH_AUTONOMY_TOKEN` repository secret. No child repository is modified by this release.
