# GitHub Library Inventory

The public `/library` page is a browser for the connected GitHub repository archive. It is not the PostgreSQL downloadable-release catalogue.

## Data flow

- `data/github/repositories.json` is the versioned inventory snapshot.
- `app/api/github/repositories/route.ts` exposes only public, active repository metadata.
- `components/library-browser.tsx` renders search, category filters, sorting, counts, and internal dossier links.
- `/next?repo=NAME` opens the repository dossier inside this site. The GitHub website is not opened as the primary detail view.
- Downloadable releases remain a separate Creator Studio / PostgreSQL workflow and must not be used as the source of repository inventory.

## Inventory refresh

Refresh the snapshot using the authenticated GitHub integration or the local `npm run github:sync` script. The script requires a GitHub token in the execution environment; never place it in source code or a public repository.

The 4 December 2026 connected-account search returned **106 repositories**: **103 public** and **3 private**. The public catalogue displays only the 103 public repositories. Private repository names and metadata are excluded from the public API response. Existing source-snapshot and dossier fields are retained for records already reviewed.

The current connector inventory response did not confirm 300 repositories. Do not show a 300+ count until a complete paginated authenticated inventory refresh verifies that number. The GitHub connector's repository-list action may return only its first page; use the local sync script's authenticated pagination for a complete owner inventory.

## Evidence and limitations

Repository metadata is not the same as a source archive. The UI labels the per-repository source archive/audit status and links to `/next` for dossier details. A repository without a snapshot must not be presented as if its full source was mirrored. Private source, secrets, session state, environment files, and user data must never be included in the public archive.


## Repository dossier page

The internal route `/next?repo=NAME` is a single-repository dossier. It must not append the full repository list below the detail page.

- Use one shared category helper for Library filters and previous/next dossier navigation.
- Previous and next links are limited to public active repositories in the selected repository's category.
- File paths in the snapshot section come from `source_archived_paths`. Files listed as reviewed but absent from the archive remain a distinct group.
- Show Git blob SHA only when a corresponding dossier source reference actually contains it.
- Keep source, runtime, security, license and deployment audit claims separate. A README snapshot alone does not establish runtime verification.
- The back action returns to the Library catalogue. No GitHub View or external repository tab is used as the dossier's primary destination.
