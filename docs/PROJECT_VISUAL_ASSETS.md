# Project Visual Assets

The current portfolio artwork for Lumóra, Whiskay RPG, and Aisyah × Nexora is stored as scalable vector source.

## Current assets

| Asset | Intended use | Format | Provenance |
|---|---|---|---|
| `lumora-sticker.svg` | Lumóra Lavender label preview on the homepage, project dossier, and product-category journal covers | SVG, 1600 × 1185 viewBox | Hand-authored vector reconstruction from the saved Lumóra Lavender sticker reference. Wording and specification hierarchy follow the supplied reference; this is not represented as the original print-production source file. |
| `whiskay-rpg.svg` | WHISKAY RPG portfolio card and game-category journal covers | SVG, 1600 × 1185 viewBox | Original hand-authored vector key art created for the Library. Illustrative concept art, not a gameplay screenshot. |
| `aisyah-nexora.svg` | AISYAH × NEXORA portfolio card and AI-category journal covers | SVG, 1600 × 1185 viewBox | Original hand-authored vector concept art created for the Library. It depicts a fictional AI companion, not a completed humanoid product or a photograph of a person. |

## Rendering and integrity

- SVG assets are resolution-independent and scale cleanly on high-density screens; the `viewBox` is the design canvas, not a claim of native 4K raster output.
- Previous JPEG covers remain in the repository as historical assets. Current UI routes reference the new SVG artwork.
- SVG source contains no external image URLs, embedded scripts, or foreign objects.
- Run `npm run assets:check` to validate SVG roots, dimensions, required Lumóra copy, and UI references.
- SHA-256 values are maintained in the root `SHA256SUMS.txt` manifest.

## Usage boundary

The Lumóra label is a portfolio presentation asset. For commercial printing, packaging manufacture, or regulated product labeling, use the owner's approved master artwork and validate all mandatory labeling information before production.
