# Community Media Storage — GitHub Public Repository

**Status:** Upload API and Creator Studio uploader are implemented in v0.11.0. The dedicated media repository and its upload token must be provisioned before the live upload flow can succeed.

## Storage design

Community post text and relational metadata remain in Supabase PostgreSQL. The database stores only the URL references for attachments:

- `posts.cover_image_url`: optional cover image URL.
- `posts.media_urls`: array of public GitHub raw-content URLs.

The binary files themselves are stored in a separate public GitHub repository:

- Intended repository: `razzaqinspires/arifi-razzaq-library-media`
- Branch: `main`
- Folder pattern: `community/YYYY/MM/`

No image/video bytes are written to Supabase Storage, PostgreSQL, or the Vercel function filesystem. This keeps the free PostgreSQL database focused on structured records and small text fields.

## One-time GitHub setup

1. Create a **public** repository named `arifi-razzaq-library-media` under `razzaqinspires`.
2. Initialize it with a README so the `main` branch exists.
3. Open GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens.
4. Create a token restricted to this repository only.
5. Grant **Contents: Read and write** permission. No organization, workflow, administration, or broader repository permissions are required by this upload endpoint.
6. Add the token in Vercel Project → Settings → Environment Variables as `GITHUB_MEDIA_TOKEN`, with type **Sensitive/Secret** and targets Production, Preview, Development.
7. Keep the already configured `GITHUB_MEDIA_REPOSITORY=razzaqinspires/arifi-razzaq-library-media` and `GITHUB_MEDIA_BRANCH=main` values.

The source code deliberately does not contain a GitHub token. The repository must be public because the website returns `raw.githubusercontent.com` URLs for unauthenticated display.

## Upload behavior

The two uploader entry points share one GitHub upload service:

- Creator Studio post editor: `POST /api/admin/media`, protected by the admin session.
- Member community feed (`/community`): `POST /api/community/media`, protected by the HttpOnly Nexora member session. The route verifies the session against the Library identity endpoint and rejects cross-origin requests.

- Requires the existing authenticated Creator Studio session.
- Uploads files sequentially to avoid conflicting commits to the same branch.
- Accepted types: JPEG, PNG, WebP, GIF, MP4, WebM, and QuickTime/MOV.
- Validates file signature as well as declared MIME type.
- Maximum 3 MB per file and six media attachments per post.
- Uses a timestamp and random suffix in each filename to avoid collisions.
- Returns public URL and metadata. Creator Studio adds the returned URL to its `media_urls` post metadata.
- The member social feed appends the public URL references to the social post text payload; the feed removes those URL-only lines from the displayed text and renders image/video previews. This does not add binary data or a separate media table to Nexora/Supabase.
- A first uploaded image becomes the default post cover when no cover URL has been set.
- Post create/update APIs validate that attachment URLs are HTTPS/HTTP and use the `raw.githubusercontent.com` host.

The 3 MB cap leaves margin below the standard 4.5 MB Vercel Functions request/response body limit. Uploads are sent one at a time; do not package multiple files into one request.

## Environment variables

| Variable | Purpose | Visibility |
|---|---|---|
| `GITHUB_MEDIA_REPOSITORY` | `owner/repository` name | Plain |
| `GITHUB_MEDIA_BRANCH` | Target branch | Plain |
| `GITHUB_MEDIA_TOKEN` | Fine-grained token with Contents read/write on the media repo only | Secret |
| `DATABASE_URL` | Supabase pooled PostgreSQL URL for text/metadata records | Secret |

The repository and branch environment variables have been added to Vercel for Production, Preview, and Development. The token must be added separately by an owner and must never use the `NEXT_PUBLIC_` prefix. Member-feed uploads additionally require the existing `NEXORA_CLOUD_URL` and `NEXORA_LIBRARY_INTEGRATION_KEY` to validate the signed-in account session.

## Public data and retention

Files uploaded to this repository are public. Do not upload private photos, identity documents, private customer content, API keys, credentials, or material without distribution rights. Git commit history preserves uploaded files even if a post later stops referencing them. Remove unwanted media from the repository separately, and consider retention / size management before growing the archive.

This implementation intentionally has no background image optimizer, CDN, or automatic cleanup service. Large files should be resized or compressed before upload. If traffic or bandwidth grows beyond the suitability of GitHub raw file hosting, move the media delivery layer to a dedicated CDN/object host while keeping PostgreSQL attachment URLs as lightweight metadata.

## Troubleshooting

- **503 — upload media belum dikonfigurasi:** check `GITHUB_MEDIA_TOKEN`, repository name, and branch in Vercel.
- **Repository not found (404):** verify that the public repository exists, the owner/name are exact, and `main` has been initialized.
- **401/403:** recreate/adjust the fine-grained token so it is scoped to the media repository with Contents read/write.
- **415:** the declared MIME type or file signature is not supported.
- **413:** compress the media to 3 MB or less.
- **502 / 409 / 422:** retry once after confirming the preceding GitHub commit is visible.

## Current verification boundary

The API, file validation, sequential uploader, Creator Studio post metadata persistence, and both the Creator Studio and member-feed rendering flows are committed to the application repository. Full upload verification requires the dedicated public repository and the `GITHUB_MEDIA_TOKEN` secret to be present, followed by an authenticated test upload and checking the resulting public URL.
