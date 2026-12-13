# SEO lot 5 (13 Dec 2026)

Internal note, excluded from the published site in `_config.yml`.

## 1. Figures corrected
Read on itch.io on 13 Dec 2026:
- PSX 3D Mega Bundle: 39.99 USD, 61 packs, 6,100 models.
- PSX Complete (itch.io/s/214873): 35.99 USD, 61 packs.
- PS1 Horror Game Kit (itch.io/s/223862): 17.99 USD.

The old figures (45.99, 60 packs, 5,972 models; 55 packs and 5,089 models on /bundles/) were replaced in:
- make-a-ps1-game, unity-ps1-graphics, sell-game-assets-itch and solo-dev-asset-pipeline: JSON-LD description and price, and visible text;
- bundles: added Product nodes and a visible Price row for each bundle;
- llms.txt.

All 62 Lowbit Lab itch.io URLs linked from the site were fetched on 13 Dec 2026. Every visible price and every JSON-LD price matches the normal price on its page. Sale prices and the advent calendar are not mentioned.

## 2. Freshness
- 34 guide and product pages show the visible line "Last updated: 13 December 2026" (all pages except the home page and ps1ify).
- dateModified is 2026-12-13 on every Article and HowTo node. Pages that had neither now have a WebPage node.
- tools/check_jsonld.py fails if the visible Last updated date and dateModified differ.
- New page /changelog/.
- Sitemap lastmod is 2026-12-13 for every edited or new URL.

## 3. New comparison pages
- best-ps1-asset-packs
- psx-horror-assets-godot
- retro-horror-game-assets-itch
- ps1-texture-packs-compared
- farm-sound-effects-pack

Competitor rules:
- A competitor's price is the normal price on their itch.io page on 13 Dec 2026, in the creator's currency. When the page showed a sale, the original price is used.
- Licences are copied from the page. When a page states no licence, the table says so.
- A pack whose creator name looks like a person's name is left out.

The images are ours only: img.itch.zone screenshots of Lowbit Lab pages, with alt text written after looking at each one.

## Checks
- check_jsonld.py: 42 pages, 0 errors.
- html-validate: 23 errors, the same count as main (all pre-existing).
- Playwright at 1366 px and 390 px on 42 pages: no overflow.
  - One pre-existing image on cozy-farm-pixel-art (URL with %2B) does not load through this sandbox's proxy in Chromium; curl loads it.
- Links: every internal link resolves. External links return 200, except github.com and sketchfab.com, which this sandbox cannot reach.
