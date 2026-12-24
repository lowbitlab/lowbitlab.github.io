# Site audit, 24 December 2026

Not published (listed in `exclude` in `_config.yml`).

## Starting point

Measured on 24 Dec 2026 (reported by the requester): the sitemap listed 39 URLs, it was valid, and robots.txt allowed everything. Google showed only the home page. On 14 Dec, 10 guides were "Crawled, currently not indexed". So this pass does not add more pages of the same kind. It merges overlapping pages, adds measured material that the top results lack, adds one tool, and links the guides to each other.

## Method

- Internal links were counted on the site built with Jekyll 3.10 from `main` (commit ffe19b6) and again from this branch. The script reads every page listed in `sitemap.xml`, takes every `<a href>` in the body (structured data excluded), resolves it, and counts each linking page once per target. "In" is the number of other pages that link to a page; the home page counts as one.
- "Top results" were read from web searches run on 24 Dec 2026 for each page's main query. Only the result titles and summaries were read, not every page in full, so the "what it adds" column says what our page has that those results do not show. It does not claim our page is better.
- itch.io pages could not be read from this environment on 24 Dec (Cloudflare challenge, HTTP 403). No product fact was re-checked today. Product facts keep the date they were read on, which the pages state.
- Godot and Unity are not installed here and could not be downloaded (network policy). Nothing on the site is presented as tested in Godot or Unity. Blender 5.3.1 was available as the `bpy` Python module, so the Blender snippets and all renders were really run.

## Page by page

In = incoming internal links from other pages, before (main) → after (this branch).

| Page | Question it answers | What it adds beyond the top results | Overlap with our pages | In |
|---|---|---|---|---|
| / | What Lowbit Lab is | Guides now grouped by topic; canonical added | none | n/a (31 links out → 33) |
| /make-a-ps1-game/ | How to make a PS1 style game | The top results are forum threads, news pieces and tool posts. Ours now has one test room measured at 320, 640 and 1280 px wide, a texel-density table and a barrel side-count table with the outline error in pixels | Engine pages repeat the settings in their own engine; kept, they link back | 13 → 13 |
| /godot-ps1-graphics/ | PS1 graphics in Godot 4 | Settings by name with reference links, integer scale per monitor table. Merged /godot-ps1-assets/ into its "ready" section | none after the merge | 10 → 12 |
| /unity-ps1-graphics/ | PS1 graphics in Unity | Import, render texture and URP shader steps | none | 10 → 9 |
| /blender-ps1-style/ | PS1 style in Blender | Results are a character walkthrough, a 2024 tutorial and add-on news. Ours now has five Python snippets run in Blender 5.3.1 with their output, and a CC0 file to try them on | none | 7 → 9 |
| /ps1-textures/ | PS1 texture size | Results give 256 x 256 and "64 or 128 was common". Ours now shows one texture at four sizes and five colour modes with exact VRAM bytes, and free CC0 textures | /ps1-texture-converter/ (the tool links here for the explanation) | 6 → 7 |
| /ps1-texture-converter/ (new) | Convert an image to a PS1 texture; will my textures fit in VRAM? | See "The new page" below | ps1-textures (explanation vs tool) | new → 5 |
| /ps2-style-graphics/ | PS2 style graphics in Godot, Unity, Blender | Results are PS1 shader packs; no PS2 setup came up. Ours: every Godot 4 and Unity setting step by step, and a measured filtering comparison. Merged the Godot and Unity pages into it | ps2-style-blender (models only, kept) | 9 → 7 (two of the old links came from the merged pages) |
| /ps2-style-blender/ | PS2 style models in Blender | Budgets, Linear textures, AO baking, export | none | 5 → 4 |
| /ps2-style-horror/ | PS2 style horror games | What defines the look and an asset checklist | ps1-horror-assets (different era) | 4 → 5 |
| /psx-style-houses/ | How a PSX house is built | Results are house packs with triangle counts. Ours adds a CC0 house kit with a triangle and file-size table per piece, and what a PS1 living room needs | none | 3 → 5 |
| /ps1-style-characters/ | PS1 character traits | Gallery with stated counts; now a "free PS1 characters under CC0" section | ps1-horror-assets (monsters), linked | 3 → 5 |
| /ps1-horror-assets/ | What a first PS1 horror game needs | Checklist, how to judge a pack, Godot 4 pack checks. Merged /ps1-horror-asset-list/ into it | make-a-horror-game (code steps, kept) | 4 → 10 |
| /make-a-horror-game/ | How to make a horror game | Ten engine steps | none after the merge | 8 → 8 |
| /puppet-combo-style/ | Puppet Combo style | Ingredients and the Demo Disc editions | none | 4 → 5 |
| /backrooms-liminal-assets/ | Backrooms assets | Modules and Level 0 on a grid | none | 3 → 4 |
| /vhs-crt-effect/ | VHS and CRT effect | Godot shader, URP pass, Resolve | none | 4 → 5 |
| /avoid-the-ai-look/ | How to make a game that does not look generated | Now includes why a "PS1 graphics" prompt gives a picture, not an asset. Merged /ps1-look-without-ai-prompts/ into it | none after the merge | 3 → 5 |
| /ps1-sound-effects/ | What makes a sound PS1 | 16 packs compared (dated) | horror-sound-effects-license (licences only) | 2 → 7 |
| /footstep-sounds/ | Footsteps per surface | Code for three engines | none | 7 → 8 |
| /horror-sound-effects-license/ | Which horror sounds can I use commercially | Licence-by-licence | asset-licenses (general), linked | 8 → 8 |
| /retro-car-engine-sounds/ | Engine loops pitched with speed | Godot and Unity steps | none | 2 → 5 |
| /free-ps1-assets/ | Free PS1 assets | Checked list with licences (not touched apart from no change) | none | 7 → 7 |
| /free-cc0-low-poly-models/ | Free CC0 low-poly models | Sources with stated licences | free-ps1-assets (PS1 only), linked | 9 → 9 |
| /stardew-style-tileset/ | Stardew style tilesets | 16 x 16 grid and a cozy asset list | Had a full 16x16 vs 32x32 section duplicating /16x16-vs-32x32-tileset/; now a short summary and a link | 5 → 5 |
| /16x16-vs-32x32-tileset/ | 16x16 or 32x32 | Results are forum threads. Ours: tiles on screen at four base resolutions, and now how much of six monitor sizes each fills, with the formula | stardew (trimmed) | 4 → 4 |
| /cozy-farm-pixel-art/ | What a cozy farm game needs | Now: what to check in a pixel art pack and in a farm sound pack | stardew (grid), linked | 5 → 5 |
| /pixel-art-farm-animals/ | Farm animal sprite sizes | Sizes, directions, frames | none | 5 → 5 |
| /pixel-art-fishing-assets/ | Fishing assets | Fishing system needs | none | 1 → 5 |
| /asset-licenses/ | Can I use this asset commercially | Licences explained | horror-sound-effects-license | 10 → 11 |
| /make-money-indie-games/ | Making money from indie games | Income options with sources | none | 4 → 4 |
| /sell-game-assets-itch/ | Selling assets on itch.io | Steps with quotes from itch docs | none | 6 → 6 |
| /solo-dev-asset-pipeline/ | Solo dev asset pipeline | Buy, kitbash, ship | none | 3 → 5 |
| /ps1ify/ | PS1 filter for a photo or model | Now answers "turn a photo into PS1 low-poly style" | ps1-texture-converter (different output) | 6 → 6 |
| /bundles/ | Which bundle to buy | Not a guide. Its pack counts were written before later releases and could not be re-checked today; left out of the home guide list | none | 4 → 3 |

Every guide now has at least 4 incoming links (the lowest are 16x16-vs-32x32-tileset, ps2-style-blender, backrooms-liminal-assets and make-money-indie-games, at 4). The four pages named as weak in the request went from 1, 2, 2 and 2 to 5, 5, 5 and 7, counting the merged ps1-look-without-ai-prompts as its new home avoid-the-ai-look.

## Merges

Each old URL is now a static page with `<link rel="canonical">` to the new page, a meta refresh to the matching section, and a visible link. All five were removed from sitemap.xml, sitemap.txt and llms.txt, and every internal link to them was repointed.

| Old URL | Now in | Why |
|---|---|---|
| /ps1-horror-asset-list/ | /ps1-horror-assets/ | Both answered "what assets does a PS1 horror game need". The checklist moved into the stronger page, which also got the Godot 4 pack checks from PR 6. |
| /godot-ps1-assets/ | /godot-ps1-graphics/#ready | The asset page listed the same add-on, shader kit and template that the Godot guide needs at its end. |
| /ps1-look-without-ai-prompts/ | /avoid-the-ai-look/#ps1-prompt | Same question from two sides. The table and the campsite figure moved; text was not duplicated. |
| /ps2-style-graphics-godot/ | /ps2-style-graphics/#godot | The overview page repeated a short version of each engine page. The full steps now live in one page. |
| /ps2-style-graphics-unity/ | /ps2-style-graphics/#unity | Same. |

Not merged: the two tileset pages answer different questions (which tile size vs. what a Stardew-like tileset needs). The duplicated comparison on the Stardew page was cut to a short summary and a link.

/free-ps1-assets/ and /ps1ify/ were not merged or renamed. Note for later: the title of /free-ps1-assets/ starts with "Best", which reads as a claim; it was left as it is because that URL gets impressions, and changing a title that ranks is a decision for the owner.

## Depth: the 8 guides and what was measured

All measurements were made in this environment with scripts that are in the CC0 kit (`files/lowbit-ps1-house-kit-cc0.zip`, folder `scripts/`), so anyone can repeat them.

1. make-a-ps1-game: one 6 x 6 x 3 m test room (348 triangles) rendered in Blender 5.3.1 with Cycles. Crops at 320 x 240, 640 x 480 and 1280 x 960. The width of 2 m of wall in pixels was computed by projecting the wall's corners through the camera (76, 152 and 304 px), and texels per pixel = texture width / that number. Barrels with 6, 8, 12, 16 and 32 sides were triangle-counted after triangulation (20 to 124), and the outline error is the sagitta r(1 − cos(π/n)) at the measured 47 px width.
2. ps1-textures: six procedural tileable textures. Every size by box filter from the 256 px master; 15-bit by rounding to 32 levels; palettes by median cut on 15-bit colours; 4 x 4 Bayer dither. VRAM bytes = w × h × bits / 8 + palette (32 or 512 bytes). Distinct colours counted in each result. CC0 zip of the textures.
3. blender-ps1-style: five Python snippets, each run as printed on the page against the assembled room GLB; the outputs quoted are the real outputs (5 nodes set, 392 triangles, 64 x 64 textures, a 49,684-byte GLB).
4. godot-ps1-graphics: integer scale and screen coverage per monitor (arithmetic). Settings come from the Godot docs and are marked as not run here.
5. ps2-style-graphics: the same room at 640 x 448: 128 px Closest without anti-aliasing against 256 px Linear with a 1.5 px filter (18 % of pixels differ by more than 10 of 255 levels). A third render, 256 px Closest with everything else equal, differed from the Linear one on only 0.7 % of pixels, so the page now says that in a still frame at this distance the bigger textures and the anti-aliasing matter far more than bilinear filtering, and shows two pictures instead of three. The back wall is 5.6 m from the camera (24 mm lens); an earlier draft said 3.3 m, which was wrong and is corrected on every page.
6. psx-style-houses: 13-piece CC0 kit on a 2 m grid with a triangle and file-size table, and the assembled room render (392 triangles, 17 pieces).
7. 16x16-vs-32x32-tileset: scale and coverage for four base resolutions on six monitor sizes (arithmetic, formula stated).
8. ps1-horror-assets: merged checklist, Godot 4 pack checks, and the dated pack facts.

Downloads added: `files/lowbit-ps1-textures-cc0.zip` (256,590 bytes) and `files/lowbit-ps1-house-kit-cc0.zip` (53,036 bytes), both CC0 1.0 with a README.

## The new page: /ps1-texture-converter/

What exists (searched on 24 Dec 2026): general texture-memory and VRAM budget calculators for modern GPUs (west-games.com, renderhub), a downloadable multi-platform texture converter on itch.io (Retro DevTexture Tool), command-line TIM tools (tim-cli, img2tim), online file-format converters for TIM, and the psx-spx and psxsplash documentation with the rules. No search result showed a browser page that converts an image to a PS1 palette texture and also lays the textures, palettes and frame buffers out in the 1024 x 512 VRAM grid.

What the page does, in the browser, on a phone, with no account and no upload:

- converts an image to a 4-bit (16 colours) or 8-bit (256 colours) palette texture made of 15-bit colours, or to 15-bit direct colour, at 8 to 256 texels a side, with optional 4 x 4 ordered dither and the PS1's "black is transparent" rule handled;
- shows the exact bytes of the texture and its palette and the share of the 1 MB;
- saves an indexed PNG with the palette inside;
- plans the VRAM: screen mode, double buffering, any number of texture rows; draws the 1024 x 512 map with texture page borders and reports what does not fit;
- quotes the psx-spx rules it follows, with the link.

Why it is worth linking to: it answers a practical question that homebrew and PS1-style developers have ("will this fit, and at what depth?") with a picture, and the rules it follows are cited. It is static, free and has no tracking, which makes it safe to link from forums and wikis.

Tested in headless Chromium at 390 and 1366 px: no console errors, no horizontal scroll, the downloaded file is an indexed 128 x 128 PNG (mode P), and a plan with two 320 x 480 buffers shows the "does not fit" message.

## Waiting queries, answered as sections

| Query | Section |
|---|---|
| PS1 style assets | /make-a-ps1-game/#assets |
| PSX horror 3D asset pack for Godot | /ps1-horror-assets/#godot |
| cozy farm pixel art asset pack | /cozy-farm-pixel-art/#asset-pack |
| farm sound effects pack for games | /cozy-farm-pixel-art/#sound |
| free PS1 characters CC0 | /ps1-style-characters/#free-cc0 |
| free PSX textures CC0 | /ps1-textures/#cc0 |
| PS1 living room and house interior assets | /psx-style-houses/#living-room |
| turn a photo into PS1 low-poly style | /ps1ify/#photo-to-low-poly |

From PR 6 (open since 13 Dec, out of date, not merged): the "what a farming game needs to hear" list and the Godot pack checks were reused. Its competitor table was not reused, because the competitor pages could not be read again today.

## Prices and structured data

- The PSX 3D Mega Bundle price was removed from guide text (unity-ps1-graphics, sell-game-assets-itch, solo-dev-asset-pipeline, make-a-ps1-game, llms.txt). Each now says the current price is on its itch.io page.
- No itch.io price could be read live today, so every Product node with an offer price was removed from the structured data of all guides (26 pages). Visible dated prices ("x USD when checked on <date>") stay, since they are true statements about the date given. ps1ify keeps its WebApplication (free tool, price 0).
- Wording that described how our own packs were made ("cut from real recordings", "synthesised", "recorded from real sources") was removed from llms.txt, the cozy farm pack table and the merged horror page. Older sound pages (ps1-sound-effects, footstep-sounds, pixel-art-fishing-assets, retro-car-engine-sounds) still contain such wording; they only got link changes in this pass and should be reviewed against that rule next.
- The winter sale line was removed from llms.txt; it ends on 26 Dec.

## Other fixes found during the checks

- Ten itch.io images used on eight existing pages returned "not found" (nine from the image server, one only to the browser). Their figures were removed, and share images and structured data were pointed to images that load.
- The PS2 page would have weighed 6.4 MB after the merge; the two heaviest merged images (a 2.7 MB GIF and a 1.2 MB PNG) were left out, since the measured crops show the same thing.

## Fresh review

A reviewer that had not written the pages read the 8 guides and the converter as a developer arriving from Google. Its overall verdict: the pages are unusually honest and checkable, with numbers that can be repeated from the kit, but several errors had to be fixed first. What it found and what was done:

- The test-room wall was given as 3.3 m from the camera; the scene file puts it at 5.6 m. Fixed in make-a-ps1-game, godot-ps1-graphics (text and HowTo data) and ps2-style-graphics.
- The PS2 Closest and Linear crops looked the same. Measured (0.7 % of pixels differ), the claim was dropped and the finding is stated instead.
- blender-ps1-style said its ranges were the ones used for our own packs: removed. Setting names corrected (glTF Images: Automatic; Cycles: Pixel Filter Width). Step 5 has an anchor so the houses page links to it.
- ps1-textures said an 8-bit palette keeps "all" colours of the brick: it keeps 102 of 108. Props row made consistent with the measured section.
- make-a-ps1-game: an alt text named crates that are not in the picture; the kit description and the "every texture repeats" line were imprecise. Fixed after looking at the image.
- ps2-style-graphics: Godot glow and Unity Main Light settings worded as the reference pages name them; PS1 screen modes now include 480 interlaced; the pack section moved below the technical sections.
- godot-ps1-graphics: the add-on was pitched twice; the second mention now points to the first.
- ps1-horror-assets: the "A place" line offered a graveyard set for a building; it now points to the CC0 house kit first. Monster triangle range replaced with the measured range of our free sampler. Dates explained.
- Converter: black handling now quotes psx-spx (0000h transparent, 8000h black only for opaque polygons, 0400h as the safe dark colour); transparent pixels become 0000h on palette entry 0; palettes are padded to 16 or 256 entries; palettes are only counted for textures that fit; the preview keeps a square box for non-square textures; "Add to plan" confirms; 24-bit display mode explains that the GPU cannot draw into it (psx-spx); a file the browser cannot decode gives a message. The reviewer also asked for 224 and 256 line heights: psx-spx lists only 240 and 480 as display modes (224 and 256 are visible lines on a TV), so they were not added.

## Owner review, 25 Dec 2026

The owner side reviewed PR 7 and read the itch.io pages live on 25 Dec 2026 (they cannot be read from this environment). Changes made from that review:

- Mega Bundle and PSX Complete counts updated to the counts read that day and dated 25 Dec 2026. The Mega has 64 PS1 packs, 4 PS2 packs and 2 Heavy Duty packs (7,147 models), and every new PS1, PS2 and Heavy Duty 3D pack is added as a free update. PSX Complete has the 64 PS1 packs. The old counts (55 / 5,089 on /bundles/, 63 + 3 / 6,733 in llms.txt and on solo-dev-asset-pipeline) are gone. /bundles/ no longer describes the Mega as PS1 only, no longer gives one texture size for every pack, and its last-checked date is 25 Dec 2026. Still no Mega price anywhere; pack names unchanged.
- Converter: the palette note said "palette colours in use" for every palette entry (102) while the texture used 93. It now gives the palette size and the number of entries the texture really uses, which matches the table, in 4-bit and 8-bit.
- /godot-ps1-assets/ redirect: the meta refresh and the visible link now go to /godot-ps1-graphics/#ready, as stated above. The redirect test now checks the anchor too.

## Checks run before the PR

- `python3 tools/check_jsonld.py` with the online image check: 35 pages, 0 errors.
- html-validate (recommended rules, same config as before): 17 findings against 23 on main; none on the pages written in this pass. The remaining ones are in the home header, the itch.io embeds and ps1ify's form.
- Internal links and anchors: 0 broken.
- External links: every link that this environment can reach answers. itch.io pages (Cloudflare 403), github.com, sketchfab.com, godotengine.org and opengameart.org could not be reached from here, so they were not checked today.
- 390 and 1366 px in Chromium for 25 changed pages: no horizontal scroll, no broken image after the fixes above.
- The five redirects land on the right page and section.

## Left undone

- itch.io product facts (counts, licences, prices) were not re-checked: the pages were unreadable from here today.
- The Godot and Unity snippets were not run here; the pages say so.
- /bundles/ pack counts may be out of date.
- External links to itch.io, GitHub, Sketchfab, godotengine.org and opengameart.org were not checked today.
