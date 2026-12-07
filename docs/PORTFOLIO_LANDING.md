# Portfolio landing page

Updated: 2026-12-07

## Direction

The public `/projects` page is a restrained portfolio landing page: editorial introduction, selected-work preview, directory of available public sections, and searchable complete project register.

## Sections and destinations

- Featured projects: WHISKAY-BOT, AISYAH × NEXORA, WHISKAY RPG, and LUMÓRA.
- Available sections: `/`, `/projects`, `/library`, `/journal`, `/posts`, `/roadmap`, `/services`, `/templates`, `/infrastructure`, `/community`, `/search`, `/next`, and `/login`.
- Project Intelligence is at `/next`; repository dossiers use `/next?repo=<repository>`.
- LUMÓRA links to its product listing, not a GitHub dossier.

## Interaction and responsive behavior

- Featured artwork links to a project dossier or the external LUMÓRA product listing.
- Search and category filters operate locally against the curated 15-entry register.
- The full catalogue can be expanded or collapsed without a page reload.
- Directory links map to existing App Router pages; no unsupported Releases page is advertised.
- Layout adapts from four featured columns on wide screens to two on mobile; the destination directory becomes a single-column list on narrow screens.

## Evidence boundaries

The project register is curated content, not a live GitHub API inventory. Statuses and descriptions do not independently prove runtime health, deployment availability, or production readiness. Artwork is portfolio preview material, not a live application screenshot.
