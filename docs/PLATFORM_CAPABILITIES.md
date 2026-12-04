# Platform Capabilities — v0.17.0

## Navigation and discovery

- Responsive navigation: desktop links remain visible on wide screens; a compact navigation panel appears below 980px.
- Command Search: open from the header, with Ctrl/Command + K, or slash when focus is outside an editable field.
- Route discovery: filters public workspace destinations by label, description, and path.
- Repository discovery: submits the current term to `/library?q=...`, where the existing GitHub repository catalogue searches its supported metadata and dossier summary.
- Search parameters initialize the Library search field on direct visits and refresh.

## SEO and machine-readable identity

- Root metadata contains Open Graph, Twitter, robots, icons, and the web manifest.
- JSON-LD describes Razzaq Ventures as the publishing organization and Arifi Razzaq Library as the website.
- WebSite SearchAction targets the public Library query route.

## Accessibility and responsive behavior

- Navigation triggers and search controls have explicit accessible names and expanded/current state.
- Command Search uses a modal dialog, autofocus, Escape dismissal, and body scroll locking.
- Keyboard focus indicators are visible on navigation and command controls.
- Dark and light themes are supported by the new controls and surfaces.
- Reduced-motion behavior follows the existing global preference stylesheet.

## Scope boundaries

- Command Search currently discovers public routes and forwards repository terms to the Library catalogue. It does not index every journal post, comment, account profile, or private repository.
- The GitHub media upload pipeline still requires its dedicated public media repository and scoped GitHub token before it can be treated as operational.
- Structured data communicates site identity and the search route; it does not guarantee search-engine indexing or rich-result display.
