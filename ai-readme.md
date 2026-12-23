# Haven Food (standalone): ai-readme

The handbook for an AI session working on the standalone edition of Haven Food (public repo kultrshok/haven-food, MIT) without the chats it was built in. Read this, then `README.md`. Content and code in `www/` are changed first in the Project Haven kit's `haven-food` unit and copied here unchanged. **Keep this file current:** a change bumps `VERSION`, updates the README and this file's changelog, and a release gets its own folder of notes and checksums, in the same pass.

## 1. Rules for this project
### House rules
- Author and credit as **kultrshok** (and **Emacartoon** for Twig art). Never put a real name in any file, comment, commit or metadata. Strip location, device and timestamp metadata from images you add; Twig art keeps its "copyright Emacartoon <year>" tags on purpose.
- Code style: comments on their own line, never trailing a line of code or config; tabs for indentation; descriptive names in the language's standard casing (camelCase where there's none).
- Field hardening on everything: every input, parameter, stored value and CSV row is validated (regex, then clamp) and can't inject HTML, script, paths, commands or a slow regex.
- Units: metric first, imperial in parentheses: 1.2 × 2.4 m (4 × 8 ft); °C (°F).
- The owner hand-edits files: re-read a file before changing it, change only the lines you need, keep any line marked "kultrshok: hand-edited, keep", and never regenerate a whole file without asking.
- Don't deploy or publish anything live; the owner does that.

### Owned by the user
`www/zips.js` (built by the scripts) and `.env`. Don't ship a zips.js in the kit or the repo: the zone data is downloaded by each user from PRISM.

### Content rules (strict)
- One fact, one source. Every option, card, note and number carries `src` ids that exist in `sources`. Primary sources only: Extension (UA, NMSU, CSU, UC ANR/UC IPM, USU, K-State, Clemson, UMass, Missouri, Kentucky, Oregon State, Washington State, PNW Extension, CTAHR University of Hawaiʻi, University of Idaho, Montana State, NDSU, Oklahoma State, University of Minnesota, Purdue, University of Missouri, UVM, UNH, Cornell, University of Maryland, Virginia Cooperative Extension, NC State, UGA, UF/IFAS, Mississippi State, NC State, SDSU, Texas A&M AgriLife), state agriculture departments (WSDA), USDA, NIH (NCCIH, LiverTox, LactMed), MSKCC, the Xerces Society, VCA (veterinary). Canada (2.0): Ontario's agriculture ministry (OMAFA), Québec's urban agriculture guides and Espace pour la vie, BC's berry, vegetable and tree fruit production guides, New Brunswick's planting directory, Perennia (Nova Scotia), the University of Saskatchewan, Memorial University's Botanical Garden, Newfoundland and Labrador's farm guide, the NWT Northern Lights manual, Natural Resources Canada, Statistics Canada and Pollinator Partnership Canada, Canada Post (postal areas only).
- Derived numbers show their working on the page with each input cited (see the bed planner's "What that needs"). The flock greens math: feed g/day (cited per bird) × 10% treat cap (VCA, PNW 477) × months × 30 ÷ 1.6 kg/m² (K-State MF315 yields at its row spacing).
- Medicine: uses + evidence tag (Some / Limited / Little / Not supported) + cautions. No doses, ever.
- Safety boxes: local planting bans (mulberries: Phoenix, Tempe, Pima County, Clark County, Albuquerque), toxic plants (UC ANR Publication 8560, UC toxic plant list), plants toxic to poultry (NC State). `planner.flock.toxicPicks` maps pick ids that should trigger the poultry warning.
- Flowers tier: `helps` codes bi / sb / bb / lh / pol (mapped to words in app.js `helpWords`), taken from the Xerces sheet codes or the cited Extension text. Optional `caution` + `cautionSrc`.
- Bed recipes are written for a 1.2 × 2.4 m bed. app.js scales counts by planted area and says so on the page.
- Units: metric first, imperial in parentheses: 1.2 × 2.4 m (4 × 8 ft).

### Code rules specific to this page
- All output goes through `esc()` (escapes & < > " '). Never put data into innerHTML unescaped.
- All numbers from inputs or storage go through `wholeNumber()` / `metres()` (regex, then clamp). Ids are checked against the data (optionById, sizeById, recipeValid). localStorage is untrusted: `validPicks()` and `cleanHousehold()` rebuild clean objects or fall back to defaults.
- Saved picks from 1.1-1.3 (`a` / `b` recipe ids) migrate to the `beds` list. Keep migrations when the shape changes again.
- Bed drawings are SVG (any size, keyhole). Styles come from classes in food.css.

- **Python:** `tools/build-fsas.py` is standard library only and is a maintainer tool (it rebuilds `www/fsas.js`); users never run Python, so there's no requirements.txt and Setup-Python doesn't apply.

## 2. What it is
The standalone edition of Haven Food, the food forest planner from the Project Haven kit (where it's the `haven-food` unit). An offline planner for all 50 states and DC plus, from 2.0, all of Canada: 28 climate regions. A static page: open `www/index.html` directly, serve it with the bundled Docker setup (one read-only nginx-unprivileged container, port 8096), or copy `www/` to any web server. No logins, no database, no outside calls (CSP `connect-src 'none'`). Version in `VERSION` (2.2 as of Dec 4 2026).

**Same page as the Haven unit.** `www/` is identical to the Project Haven unit's `www/`; content and code changes are made there first and copied here, so the two never drift. What's different here: `install.sh` (adds `--offline` and `data/`, no Haven wording), `build-zips.ps1` (Windows), `data/README.txt`, `README.md`, `LICENSE` and this file.

The user enters a ZIP (or picks a zone and region). The page recommends a small food forest, and every slot is a dropdown: trees (2-8), mid cover (3-8), ground cover (3-8), herbs and spices (0-12, from 2.1) and "pretty helpers", meaning non-edible flowers and ornamental shrubs that feed pollinators and pest-eating insects (0-8). Then a bed planner: people × a per-person goal, plus poultry (chickens, ducks, turkeys) → recommended bed area → an editable list of beds in any mix of sizes (0.6 × 1.2 m to 1.2 × 3.6 m), keyholes (1.8 or 2.4 m) or a custom size, each with a recipe (warm season, cool season or flock greens). It also covers pests, companion planting that research supports, a medicine cabinet (no doses), and per-plan sources plus a full bibliography.

### Design intent (owner decisions; keep these true)
- **Every fact has a primary source** (Extension services, government agencies); nothing goes in because it sounds right.
- **Works with no internet and no account:** a static page, no outside calls, nothing stored but the browser's own picks.
- **Safety first:** toxic-to-people/pets/poultry warnings, local planting bans, and no medicine doses, ever.
- **One page, two homes:** the Haven unit and the public standalone edition carry the identical `www/`; content is made in the Haven unit first.
- Friendly enough for a first-time gardener: every slot is a dropdown with a sourced recommendation, and Twig Gardener on the page.

## 3. Files
- `www/data.js` (`window.HF`): ALL content. `sources` (id → cite + url or find), `medicine`, `rules` (mulberry bans by ZIP prefix), `planner` (goals, sizes, keyhole geometry, flock math inputs, flockBed), `regions` (low, high, mountain, socal, hawaii, pnw, norcal, intermountain, nplains, splains, umidwest, ohio, northeast, midatlantic, southeast, gulf, alaska, goldenhorseshoe, ontariocentral, ontarionorth, quebecsouth, quebecnorth, maritimes, newfoundland, prairies, bccoast, bcinterior, north), plus `canada` (fallback when fsas.js is missing), each with `tiers` {trees, mid, ground, flowers} {rec, options, note}, `beds` {a, b} {label, rec, recipes}, pests, companions, medicine and timing.
- `www/herbs.js` (`window.HF_HERBS`, 2.1): the Herbs and spices tier per region (note, rec, options with sources), a `kitchenherbs` bed recipe per region with an herb guide, `groundAdd` (extra ground covers) and their sources. `mergeAddons()` in app.js merges it into `HF` at load (data.js ids win). Regions with no herb source yet: alaska and every Canadian region except prairies and north.
- `www/regional.js` (`window.HF_REGIONAL`, 2.2; theme beds 2.3): `themes` plus per-region `themePlants` and `themeNote` (2.3, merged by `mergeThemes()` in `app.js`); garden styles library, per-region native food plants and "exotic but possible" picks (full plants join their tier's dropdown; `ref` entries point at an existing option). Drawn by `regionalCards()`; every card is a `<details>` accordion (`card()`), open state in `havenFood.openCards`. Details in the Haven unit's ai-readme.
- `www/layout.js` (`window.HF_LAYOUT`, 2.1): the 1/8 acre layout card's lot and band sizes (drawing choices, labelled as such), cited placement rules, water note and fruit spacing table. `layoutCard()` in app.js draws it.
- `www/app.js`: the page logic. `www/index.html`, `www/food.css`: the kultrshok × Twig look (dark workshop, parchment and slate themes). `www/img/`: steampunk icons, `twig-gardener.png` and the site icons.
- `install.sh` (bash: Linux, macOS, Pi) and `build-zips.ps1` (Windows PowerShell 5.1+): build `www/zips.js` (`window.HF_ZIPS`: ZIP → zone) from the 2023 USDA PHZM ZIP CSVs (PRISM: the US listing plus the separate Hawaiʻi and Alaska listings). A CSV in `data/` wins over a download; `--offline` / `-Offline` never downloads. Both keep only `^[0-9]{5}$` ZIPs and `^[0-9]{1,2}[ab]$` zones, find columns by header name, and write the same bytes.
- `nginx/default.conf`: GET/HEAD only, strict CSP, nosniff, one-hour cache on js/css/png. `compose.yaml`: read_only, tmpfs /tmp, no-new-privileges.

## 4. How to…
### Ship
Bump `VERSION`, update `README.md` and this file. The repo is `kultrshok/haven-food` (private). Keep `www/` in step with the Project Haven unit.

### Gotchas
- `www/fsas.js` (window.HF_FSAS): Canadian postal area → [Canadian zone, place, province, lon, lat (BC only)], generated by `tools/build-fsas.py` from `tools/fsas-source.txt`. Edit the source and rerun; never hand-edit fsas.js. Region routing lives in `canadaRegionFor` in app.js (rules in its comment); every route lands on a written region. A route to a region that's missing from data.js would show the zone and ask for the region by hand.
- Canadian postal codes (2.0): `postalPattern` takes A1A or A1A1A1 after `cleanPostal` (uppercase, spaces out). Only the FSA (first 3) is kept, shown or saved. `hf.canada[first letter]` gives the region and Canada's zone (NRCan 1991-2020, NOT the USDA scale), held in `canadaZone` and shown as "7a (Canada)"; the USDA zone picker is left empty. Picking a USDA zone by hand clears `canadaZone` and, for a Canadian code, keeps the region. A Canadian code with no `canada` entry asks for the region by hand. Region fields new in 2.0, all optional: `places` [{ place, zone }] + `placesSrc` (zone-by-municipality table), `frostHead` and `frostNote` (the frost table's first column title and footnote; default "Zone" and the NMSU line), `country`.
- ZIP → region: HI → hawaii. AK (995-999) → alaska, whatever the zone (zoneList starts at 1a for it). OR/WA: zone ≥8 → pnw, else intermountain. ID/MT/WY → intermountain. ND/SD/NE → nplains. KS/OK/TX → splains, except El Paso ZIPs 798/799/885, which fall through to the Southwest zone rule. MN/WI/MI/IA → umidwest; OH/IN/IL/KY/MO → ohio; ME/NH/VT/MA/RI/CT/NY → northeast. PA/NJ/DE/MD/DC/VA/WV → midatlantic. FL → gulf; TX (not El Paso) zone ≥9 → gulf, else splains; LA/MS/AL/GA/SC zone ≥9 → gulf; NC/SC/GA/AL/MS/TN/AR/LA otherwise → southeast. Order matters in `regionFor`: the TX gulf check runs before the splains return. The territories (PR 006-009 etc.) are not covered. New England ZIP prefixes start with 0 (010-069): parseInt(zip.slice(0, 3), 10) handles that. CA: 922xx = low desert; zone ≤6 mountain; ZIP 936+ (north) zone ≥8 norcal, 7 high; south zone 7-8 high, ≥9 socal. AZ/NM/CO/UT/NV: zone number decides (≥9 low, 7-8 high, ≤6 mountain).
- `planner.flock.toxicPicks` must list every milkweed (and parsley) option id, region by region: 1.6 added `butterflymilkweed`, 1.7 `swampmilkweed`. Reusing an existing id (`showymilkweed`) picks up the warning automatically.
- A region with no sourced medicine plants (Hawaiʻi for now) shows a one-line note in the Medicine cabinet card instead of an empty list.
- Options copied from another region (norcal reuses socal's mid, flower and some ground picks) keep their original ids and sources; check those sources still apply before copying.
- The mulberry ban list matches by 3-digit ZIP prefix; ZIPs don't follow city lines, and the page says so.
- Don't add a plant because it "sounds right": find the Extension page first.

## 5. Testing
Serve `www/` with any static server, with a stub `zips.js` (for example `window.HF_ZIPS={"85001":"10a","87101":"7b","86001":"6a","92101":"10b","96813":"12a","97201":"8b","98101":"8b","99201":"6b","95814":"9b","96161":"7a","83702":"7b","58102":"4a","73102":"7b","79901":"8b","55401":"5a","43215":"6b","02108":"7a","10001":"7b"};`), then drive it in headless Chrome (Playwright). The 1.4 run checked (1.5 re-ran the ZIP → region and render checks for all 7 regions, plus pollination warnings on the recommended picks):
- ZIP → region, and every region renders with no "undefined", "NaN" or "[object".
- Every `sup.c` citation has a matching source entry.
- The bed planner math (2 people "season" = 7.4 m²; 6 hens = 68 g/day of greens).
- Custom bed width is clamped, junk input is rejected, and poisoned localStorage is ignored.
- The 1.3 save migrates, and a 390 px phone width doesn't scroll sideways.
Also run `node --check www/app.js`, and load data.js in node to check that every `src` id resolves.

Also test opening `www/index.html` straight from disk (file://): it must work with no server, since that's option A in the README. Run `bash -n install.sh`, and `./install.sh --offline` against small CSVs in `data/` (including a bad row such as `<script>,9a`, which must be dropped).

## 6. Backlog
- Theme beds (2.3): no sourced bed yet for Three Sisters in mountain, hawaii, splains, midatlantic, southeast, gulf, alaska and most of Canada (no corn in their bed recipes), Pickle patch wherever cucumber or dill is missing (mountain, hawaii, splains, midatlantic, southeast, gulf, alaska, most of Canada), Salsa in mountain, alaska, ontariocentral, ontarionorth, maritimes, newfoundland and north; salad in maritimes and north; pizza in newfoundland. Fill them with a sourced `themePlants` entry (see high and intermountain).
- Herb sources still missing for alaska and every Canadian region except prairies and north (the page shows a note there).
- Hawaiʻi has no sourced medicine plants yet (one-line note).
- US territories (PR and others) aren't covered.

## 7. Changelog
- **Dec 1 2026:** this handbook rewritten to the standalone standard (a duplicated code-rules section removed).
- **2.3.1 (Dec 22 2026):** a hidden content label (C2PA metadata) is out of `www/img/twig-gardener.png`. Same picture, no other change.
- **2.3 (Dec 4 2026):** theme beds (salsa garden, Three Sisters, pizza and pasta sauce, salad bowl, pickle patch, soup pot and root cellar), built for each region from the plants its own bed recipes and herb list already cite, on their dates, with an Add a bed button; a theme whose main crop the region's guides don't cover says "No sourced bed yet" instead of guessing. `index.html`'s two inline style attributes moved to `food.css` (`.row.row-gap`, `#plan`) so the page runs under a strict CSP (`style-src 'self'`), as on clownswilleatme.com.
- **2.2 (Dec 4 2026):** accordion cards for phones; garden styles, native food plants and exotic-but-possible cards (`regional.js`).
- **2.1 (Nov 30 2026):** herbs and spices tier (`herbs.js`), kitchen-herb beds, extra ground covers, the 1/8 acre layout card (`layout.js`).
- **2.0 (Nov 30 2026):** all of Canada: 11 regions, Canadian postal codes (FSA only), Canada's own hardiness zones (`fsas.js`).
- **1.5-1.9 (Nov 29-30 2026):** the rest of the US in waves: hawaii, pnw, norcal (1.5); intermountain, nplains, splains (1.6); umidwest, ohio, northeast (1.7); midatlantic, southeast, gulf (1.8); alaska (1.9).
- **1.1-1.4:** the Southwest regions (low, high, mountain, socal), the bed planner with any mix of bed sizes and keyholes, poultry, saved picks.
