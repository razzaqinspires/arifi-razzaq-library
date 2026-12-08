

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
