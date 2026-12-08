# Interactive Project Intelligence Dashboard

The `/next` landing route is the project intelligence index. A selected `?repo=<name>` query continues to open the existing single-repository dossier.

## Dashboard surfaces

- Portfolio metrics: active public repository count, source snapshots, archived file paths, and reviewed evidence count.
- Evidence coverage: README-reviewed, source-reviewed without README, source-inventory-only, empty repositories, and metadata-only records.
- Technology index: labels and frequencies extracted from dossier stack notes.
- Repository intelligence directory: local search across repository identity, category, language, topic, stack, and dossier summary; category/evidence filters; sort by activity, name, or archived file count.
- Category distribution and recent activity links into existing Library/dossier routes.

## Data semantics

- Source data is the checked-in GitHub inventory and dossier JSON. The dashboard displays the inventory generation date and must not be described as a live GitHub event stream.
- Evidence levels describe what is recorded in the Library archive. They do not prove runtime health, deployment, security review, dependency integrity, or license compliance.
- Technology frequencies come from dossier stack notes, not automatic parsing of each repository's current dependency manifests.
- Missing language, license, date, or evidence data remains visibly missing; it is not inferred from a repository name.
- Repository selection keeps the user on the same `/next` route and opens the existing dossier. The source snapshot reader remains available there.

## Verification

Run `npm run project-intelligence:test`. The test covers counts, categories, evidence aggregation, archive aggregation, technology extraction, and recent ordering.

## Dossier experience

The selected repository dossier includes local copy actions for repository identity and a git clone command, upstream GitHub navigation, and browser print / save-to-PDF support. Its source archive explorer is searchable and grouped by folder. It receives only manifest-listed archive paths and preserves same-page source preview navigation. The print stylesheet removes navigation/action controls. The `/next` repository directory renders the first 18 filtered records and exposes a local load-more action in increments of 18. Search, category, evidence, and sort remain client-side and do not call the GitHub API.
