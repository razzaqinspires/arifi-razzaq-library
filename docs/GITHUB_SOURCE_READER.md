# In-page GitHub Source Snapshot Reader

The \`/next?repo=\` dossier can display text source already recorded in the Library archive without opening the upstream GitHub file viewer.

## User flow

- Open a public repository dossier at \`/next?repo=<repository-name>\`.
- Choose **Baca README snapshot** or **Baca source di sini** beside an archived file path.
- The selected content is rendered inline on the same dossier URL using the optional \`file\` query parameter.
- The reader displays whether the bytes came from an expanded snapshot file or a dated source-bundle JSON entry, plus line count, byte count, and the upstream Git blob SHA when recorded.

## Safety and integrity boundaries

- The reader accepts only paths listed in the selected repository's \`source_archived_paths\` manifest.
- Path segments are checked against absolute paths, parent traversal, backslashes, and repository-root escape.
- Real filesystem paths are resolved before reads; source symlinks that point outside the repository archive are rejected.
- Only text/source formats are previewed. Binary assets and unsupported file types are not decoded into the page.
- Inline preview is capped at 350 KiB per source file. Larger originals remain in their archive and are not silently truncated.
- Batch names must match the dated source-bundle format; bundles must declare \`arifi-razzaq-library-source-bundle-v1\` and entries must match the exact upstream owner/repository and relative path.
- Source bytes are read-only. The reader never mutates, normalizes, or rewrites archived files.
- Unavailable or mismatched entries are reported as unavailable instead of substituting current upstream content. The recorded README/source archive status is not upgraded by a successful preview.

## Verification

Run \`npm run source-reader:test\` to test direct snapshots, batch entries, path traversal, manifest allowlisting, unsupported formats, and preview-size boundaries.
