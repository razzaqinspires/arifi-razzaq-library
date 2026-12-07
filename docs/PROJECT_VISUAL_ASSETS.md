# Project Visual Assets

## Current assets

| Asset | Intended use | Provenance |
|---|---|---|
| `lumora-sticker.svg` | Lumóra Lavender label preview and product-category cover | Hand-authored vector reconstruction from the saved Lumóra Lavender sticker reference. Not the original print-production source file. |
| `whiskay-rpg.svg` | WHISKAY RPG portfolio card and game-category cover | Original hand-authored vector key art. Illustrative concept art, not a gameplay screenshot. |
| `aisyah-nexora.svg` | AISYAH × NEXORA portfolio card and AI-category cover | Original hand-authored vector concept art. It depicts a fictional AI companion, not a completed humanoid product or a photograph of a person. |
| `whiskay-bot.svg` | WHISKAY-BOT portfolio card | Original hand-authored vector key art for the modular WhatsApp automation project. It is illustrative artwork, not a running bot screenshot. |

## Rendering and integrity

- SVG assets are resolution-independent and scale cleanly on high-density screens.
- Portfolio cards use a consistent 16:9 visual frame, with responsive cropping controlled by the card layout.
- SVG source contains no external image URLs, embedded scripts, or foreign objects.
- Run `npm run assets:check` to validate SVG roots, dimensions, required Lumóra copy, and UI references.
- SHA-256 values are maintained in the root `SHA256SUMS.txt` manifest.

## Usage boundary

The Lumóra label is a portfolio presentation asset. For commercial printing, packaging manufacture, or regulated product labeling, use the owner's approved master artwork and validate all mandatory labeling information before production.
