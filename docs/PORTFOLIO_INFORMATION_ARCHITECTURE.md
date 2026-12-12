# Portfolio information architecture — v0.25.0

## Service-first home (v0.25.0)

- `/` is a concise service landing page, not a project gallery. It presents member access first, then the available service categories and a single route to the full project archive.
- Service cards open the relevant section on `/services`; they do not jump directly to an unrelated external showcase.
- `/projects` remains the complete project and repository catalogue, with individual internal project dossiers.
- Login and registration remain dedicated routes. Public registration must stay closed until the configured identity provider, persistent account storage, session lifecycle, and WhatsApp OTP flow have passed production checks.



## Correction applied

- Removed the repeated `SELECTED DIGITAL WORKS` label and the previous mixed portfolio/infrastructure block from the home page.
- The home page now contains only a concise introduction, distinct project summaries, a public-library preview, and a service CTA.
- Project details are separated at `/projects`; each record has its own landscape cover, field, status, scope, technology summary, and only a relevant public link where one exists.
- Website consultation is separated at `/services` and uses the owner-provided WhatsApp number `+62 831-9390-5842`.
- The previous public section linking to the third-party Neon Console and listing Vercel as if it were a Razzaq Ventures product has been removed.
- `/infrastructure` now documents only systems/products developed in the Razzaq Ventures ecosystem: WHISKAY-BOT, AISYAH × NEXORA, WHISKAY RPG, and Arifi Razzaq Library. Hosting and database vendors are not presented as owned work.
- `/journal` and `/community` are separate destinations. Journal records chronology, development decisions, tests, blockers, and release notes; community is for questions, feedback, discussion, and collaboration.
- `/library` and `/templates` are also separate pages.

## Landscape cover policy

All portfolio records have a landscape cover in `public/images/projects/`. Public posts without a custom cover use a category-specific landscape fallback. When publishing a post, prefer a project/category-specific cover and store the correct `coverImageUrl`; do not reuse one generic image across unrelated subjects. Generated visual covers are illustrative portfolio artwork, not screenshots or evidence of product functionality.

## Navigation

- `/` — overview and concise featured projects
- `/projects` — detailed project register
- `/services` — consultation and service scope
- `/library` — downloadable/public files and releases
- `/journal` — development worklog
- `/community` — discussion and contributions
- `/templates` — open website starter templates
- `/infrastructure` — owned systems and internal products only
