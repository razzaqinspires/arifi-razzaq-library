# VYRO Pipeline Integration Contract

## Pipeline

`Script Intake → AI Content Engine → Human Content Review → AI Voice Studio → Video Render Engine → Human Final Review → Instagram Publisher`

The Publisher accepts a normalized `PublishManifest`. `manifest-from-render` maps the Render Engine `content_id`, `caption`, and `sha256` to a publisher manifest and records the render digest as `source_render_sha256`. The operator supplies the public HTTPS URL after object-storage upload. The adapter always leaves final review unapproved. It does not generate content, synthesize speech, render video, queue schedules, or auto-publish.

## Render Engine handoff

Video Render Engine output must be uploaded to a publicly reachable HTTPS media origin before publication. The render manifest's local output path is not itself publishable. The integration layer must produce a stable public URL, preserve the file hash and ownership, and keep the asset reachable while Meta fetches/processes it.

## Scheduler handoff

Publishing Scheduler may trigger an operator workflow, but this release does not provide unattended scheduled publishing. A scheduled job must not bypass human review or CLI-level live confirmation without a separately reviewed security design.

## Example mapping

- `content_id`: stable ID from the content package.
- `media_type`: `REELS`, `VIDEO`, `IMAGE`, or `CAROUSEL`.
- `items[].url`: public HTTPS URL from approved object storage/CDN.
- `caption`: final caption from approved content package.
- `review`: independent approval declaration with rights and disclosure checks.

## Duplicate safety

`content_id` is unique within the local SQLite ledger. Reusing an ID is rejected. A job that has begun remote container creation and then fails is marked `NEEDS_REVIEW`; do not delete this record or retry blindly. Reconcile the state with Meta before any manual recovery.
