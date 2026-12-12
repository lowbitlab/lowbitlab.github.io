# JSON-LD pass (12 Dec 2026)

Internal note, excluded from the published site (`_config.yml`).

## What changed

- **One block per page:** every page in sitemap.xml (36) now has exactly one `<script type="application/ld+json">` in `<head>`, with one `@context` and an `@graph`. The visible HTML is unchanged: each page minus its JSON-LD is byte-identical to main.
- **BreadcrumbList on all 36 pages:** Lowbit Lab (https://lowbitlab.github.io/) > page, with the page's visible H1 as its name.
  - There are no section pages: "Lowbit Lab guides" is an anchor on the home page, so it is not a breadcrumb level.
  - The home page has a single item.
- **Home page:** WebSite + Organization (name Lowbit Lab, url). `sameAs` lists only accounts linked on the site:
  - https://lowbitlab.itch.io/
  - https://lowbitlab-pixelart.itch.io/ (linked in page footers)
  - https://sketchfab.com/LowbitLab (linked on the home page)
- **What sameAs and the Organization leave out:**
  - **lowbitlab-retrofx.itch.io:** only individual products are linked, never the store page.
  - **github.com/lowbitlab:** only a repository is linked, not the account.
  - **No logo:** there is no logo image on the site, and the itch profile uses itch's default avatar, so none was invented.
- **Kept as they were:** Article, Product/Offer, ImageGallery and WebApplication nodes, with no ratings or reviews anywhere.
- **Prices:** all 29 product URLs were checked live on 12 Dec 2026; the markup uses the normal public price.
  - The PSX Horror Game Template v2 is on sale on itch (14.99, 25 % off); the markup and the page both keep its normal price, 19.99.
  - The Honeyfield packs show a 1 % sale (4.94); the markup keeps the normal 4.99.
- **Fixes:**
  - On asset-licenses, the PSX 3D Mega Bundle Product was removed: the page only quotes its licence and shows no price.
  - On footstep-sounds, pixel-art-farm-animals and ps2-style-graphics, HowTo was replaced by Article: their steps were not visible numbered steps.
- **HowTo (11 pages):** the steps are now the visible steps, word for word.
  - Each step's name is the visible "Step N" or "N." heading, and its text is the first paragraph or list under it.
  - On make-a-ps1-game the steps are the items of the visible numbered list.
  - On vhs-crt-effect there is one HowToSection per numbered list.
  - No totalTime, cost, tool or supply.
- **FAQPage (2 pages):** questions and answers are the visible text, word for word. No FAQ section was added to any page.
- **Sitemap:** lastmod is 2026-12-12 for all 36 URLs, because all 36 pages were edited.

## Count of pages per type

BreadcrumbList 36, Article 19, Product 27, HowTo 11, FAQPage 2, ImageGallery 2, WebApplication 1, WebSite 1, Organization 1.

## Google's current documentation (read on 12 Dec 2026)

- **Breadcrumb:** requires itemListElement; each ListItem needs name, position and item.
- **Product snippets:** require name plus one of review, aggregateRating or offers; we use offers only.
- **FAQ:** Google removed the FAQ rich result documentation because the feature is no longer shown in Search (changelog, May 2026). The FAQPage markup is still valid schema.org; it was added only where you asked, and will not produce a rich result.
- **HowTo:** HowTo is not shown as a rich result in Google Search either; the markup stays valid schema.org.

## Checker

`python3 tools/check_jsonld.py` (Python standard library only, run from the repository root). It fails on:
- a missing or extra JSON-LD block, a block outside `<head>`, or invalid JSON;
- a missing or malformed BreadcrumbList;
- any rating or review key or type;
- FAQ or HowTo text that is not in the visible HTML;
- HowTo time, cost, tool or supply fields;
- a missing Product name, url or offer field;
- a price above 0 that is not shown on the page as "<price> USD", or one product URL with two prices.

Result: 36 pages checked, 0 with errors. A negative test, with six faults injected into a copy of the site, made it fail on every one.

The repository has no CI (no `.github/workflows`), so the checker is run by hand.

## Pages

| URL | Types now | Added | FAQ / HowTo reason, notes |
|---|---|---|---|
| / | WebSite, Organization, BreadcrumbList | WebSite, Organization, BreadcrumbList | Organization without logo: no logo image exists on the site or the itch profile |
| /ps1ify/ | WebApplication, FAQPage, BreadcrumbList | BreadcrumbList | FAQPage: 8 visible h3 questions with their answer paragraphs (section "Questions") |
| /free-ps1-assets/ | BreadcrumbList | BreadcrumbList | none |
| /bundles/ | BreadcrumbList | BreadcrumbList | no FAQ: only the H1 is a question |
| /godot-ps1-assets/ | BreadcrumbList | BreadcrumbList | none |
| /ps1-horror-assets/ | BreadcrumbList | BreadcrumbList | no FAQ: one question heading ("Need more than horror?") is a link prompt |
| /make-a-ps1-game/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: visible numbered list of 10 steps under "How to make a PS1 style game, step by step" |
| /godot-ps1-graphics/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 6 visible "Step N" headings |
| /unity-ps1-graphics/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 5 visible "Step N" headings |
| /ps1-horror-asset-list/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /make-a-horror-game/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 10 visible numbered headings (1. to 10.) |
| /horror-sound-effects-license/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /footstep-sounds/ | Article, Product, BreadcrumbList | Article, BreadcrumbList (removed: HowTo) | HowTo replaced by Article: no single visible numbered procedure (only the UE5 section has a list) |
| /free-cc0-low-poly-models/ | Article, Product, BreadcrumbList | BreadcrumbList | no FAQ: a single question heading |
| /asset-licenses/ | Article, FAQPage, BreadcrumbList | FAQPage, BreadcrumbList (removed: Product) | FAQPage: 7 visible question headings (h1, h2, 5 h3 under "Common questions") with their answer paragraphs; Product (PSX 3D Mega Bundle) removed: the page quotes its licence only, no offer or price shown |
| /make-money-indie-games/ | Article, BreadcrumbList | BreadcrumbList | none |
| /sell-game-assets-itch/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 7 visible numbered headings (1. to 7.) |
| /avoid-the-ai-look/ | Article, BreadcrumbList | BreadcrumbList | no HowTo: numbered principles, not a procedure |
| /blender-ps1-style/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 7 visible "Step N" headings |
| /ps1-textures/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /puppet-combo-style/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /backrooms-liminal-assets/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /vhs-crt-effect/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 3 visible numbered lists (Godot 4, Unity URP, DaVinci Resolve) as HowToSection |
| /stardew-style-tileset/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /ps2-style-graphics/ | Article, Product, BreadcrumbList | Article, BreadcrumbList (removed: HowTo) | HowTo replaced by Article: summary page since lot 4, no visible numbered steps |
| /ps2-style-horror/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /cozy-farm-pixel-art/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /16x16-vs-32x32-tileset/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /pixel-art-farm-animals/ | Article, Product, BreadcrumbList | Article, BreadcrumbList (removed: HowTo) | HowTo replaced by Article: its steps were a summary, not visible numbered steps |
| /ps2-style-graphics-godot/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 5 visible "Step N" headings |
| /ps2-style-graphics-unity/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 5 visible "Step N" headings |
| /ps2-style-blender/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 6 visible "Step N" headings |
| /ps1-style-characters/ | Article, ImageGallery, Product, BreadcrumbList | BreadcrumbList | none |
| /psx-style-houses/ | Article, ImageGallery, Product, BreadcrumbList | BreadcrumbList | none |
| /ps1-look-without-ai-prompts/ | Article, Product, BreadcrumbList | BreadcrumbList | none |
| /solo-dev-asset-pipeline/ | HowTo, Product, BreadcrumbList | BreadcrumbList | HowTo: 6 visible numbered headings (1. to 6.) |
