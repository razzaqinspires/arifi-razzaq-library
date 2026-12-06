## In-page source snapshot reader — 2026-12-06

### Implemented

- Added a read-only source reader inside `/next?repo=...`. Individual files and README snapshots open in the same dossier page through a `file` query parameter.
- Reads exact paths from the repository's archived file manifest, from expanded source snapshots or from matching versioned UTF-8 bundle entries.
- Added strict repository/path containment, symlink containment, manifest path allowlisting, text-format allowlisting, a 350 KiB preview cap, and exact repository/path bundle matching.
- Shows source storage type, line and byte counts, and upstream Git blob SHA when a batch entry contains one.
- The reader does not open the GitHub file view, does not substitute live upstream content, and never mutates archived source bytes.
- Added focused tests and wired them into the repository quality workflow.

### Verification

- `npm run source-reader:test` covers direct source reads, bundle extraction, path traversal rejection, manifest allowlisting, unsupported file types, and size limits.
- GitHub Actions lint, TypeScript, and production build must pass after this commit. No deployment is implied by a successful build.

