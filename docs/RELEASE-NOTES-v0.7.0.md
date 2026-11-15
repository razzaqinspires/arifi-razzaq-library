# Arifi Razzaq Library v0.7.0 — Nexora member integration

- Added registration with required full name, E.164 WhatsApp number, birth date, profile photo, unique lowercase username, and strong password confirmation.
- Added login, opaque Nexora sessions stored in PostgreSQL, HttpOnly cookie BFF, profile view, and WhatsApp verification modal.
- Added member posts, comments, likes/unlikes, and share event tracking.
- Added a paired Nexora Cloud identity/social API and schema migration version 3.
- Added a paired Whiskay-Bot private OTP webhook.
- Added source-contract tests and deployment documentation.

Not yet verified against live infrastructure: Vercel deployment, real DATABASE_URL/schema migration, live registration/login persistence, profile image retrieval from deployed DB, and WhatsApp OTP delivery. Deployment and secrets are required before public launch.
