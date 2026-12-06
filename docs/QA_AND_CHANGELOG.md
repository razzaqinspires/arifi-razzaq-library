## Interactive Project Intelligence Dashboard — 2026-12-06

### Implemented

- `/next` now opens a project intelligence overview when no repository query is supplied. Existing `/next?repo=<name>` single-repository dossier and source reader flows are preserved.
- Added portfolio metrics, five separate evidence classes (including empty repositories), archive coverage, technology mentions from dossier stack notes, category distribution, and recently pushed/updated repository links. Each repository card also exposes recorded stars, forks, branch, archive count and archived status.
- Added local interactive search across names, descriptions, categories, stack, topics, and summaries; filters for category and evidence level; sorting by recent activity, name, and archived file count.
- Added explicit dataset generation date and limitations. The dashboard does not claim live GitHub activity, automatic dependency scanning, runtime status, or a completed security/license audit.
- Added pure summary aggregation and a dedicated test step in GitHub Actions.

### Verification

- `npm run project-intelligence:test` covers portfolio counts, evidence/archive aggregation, category counts, technology mentions, and recent ordering.
- GitHub Actions remains the authority for final lint, typecheck, and production build results.
