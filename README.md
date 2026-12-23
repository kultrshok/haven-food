# Haven Food

*kultrshok × Twig* · version 2.3.1 · MIT License

**An offline food forest planner for all 50 states, DC and (new in 2.0) all of Canada.** Put in a
ZIP code or a Canadian postal code and Haven Food finds your hardiness zone (the 2023 USDA map, or
Natural Resources Canada's own scale), works out which of 28 climate regions you're in, and lays
out a small food forest: trees, shrubs, canes and vines, ground cover, herbs and spices (new in 2.1), garden styles, native food plants and "exotic but possible" picks for each region (new in 2.2, with every card a tap-to-open accordion for phones), theme beds like a salsa garden or the Three Sisters fitted to each region (new in 2.3), flowers that feed the
pollinators, and planting beds sized for who's eating, plus a to-scale sketch of it all on a 1/8 acre lot. Every pick is a dropdown, so the plan is a
starting point, not a verdict.

It's a static web page. No logins, no database, no tracking, and no calls to the internet once it's
installed. Run it on a small home server so every phone in the house can use it, or just open it on
one computer.

## What it does

- **Zone and region from a ZIP code**, or pick both by hand. The pickers always win.
- **28 regions**: low desert, high desert, mountain and plateau, Southern California, Northern
  California, the Pacific Northwest, Hawaiʻi, Alaska, the Intermountain West, the Northern and
  Southern Plains, the Upper Midwest, the Ohio Valley, New England and New York, the Mid-Atlantic,
  the Southeast, Florida and the Gulf Coast, and in Canada (2.0): Southern Ontario, Central and Eastern Ontario, Northern Ontario, Southern Quebec, Northern Quebec, the Maritimes, Newfoundland, the Prairies, BC coast, BC interior and the North. Every
  Canadian postal code (all 1,643 postal areas) finds its zone and region on its own.
- **A recommended forest you can change**: 2 to 5 trees, 3 to 5 mid-cover and ground-cover plants,
  and 0 to 5 "pretty helpers" (flowers that feed pollinators and the insects that eat pests).
- **Pollination checks**: if a pick needs a partner and doesn't have one, it says so.
- **Beds sized from who's eating**: people, chickens, ducks and turkeys. Beds come in standard
  sizes, keyholes or your own size, each with a planting grid and a recipe for the season.
- **Pests and what to do about them**, by region.
- **Companion planting that holds up**, each pairing labelled with how good the evidence is.
- **A medicine cabinet with no doses, ever**: what the research says, what to watch for, and when
  to ask a doctor.
- **Local planting rules**, such as mulberry restrictions in some Southwest cities.
- **Every fact cites its source.** One fact, one source, primary sources only (university Extension
  services, USDA, NIH, state agencies, the Xerces Society; in Canada, provincial agriculture
  ministries and guides, universities, Natural Resources Canada and Pollinator Partnership Canada).
  The bibliography lists all 217.
- Three themes (dark workshop, parchment and slate), a print view, and it remembers your picks per browser.

## Three ways to run it

| | Best for | What you need |
|---|---|---|
| **A. Open the file** | One computer, no server | A browser. Build the zone table once, then open `www/index.html`. |
| **B. Docker** | The whole household, phones included | A small always-on Linux box with Docker. |
| **C. Your own web server** | You already run nginx, Apache, Caddy, IIS or Synology Web Station | Copy `www/` to it. |

### Step 1 (all three): build the zone table

The ZIP-to-zone table comes from the 2023 USDA Plant Hardiness Zone Map ZIP listings (PRISM Climate
Group, Oregon State University). It isn't shipped in the kit; you build it once while the internet is
up. Skip it and the page still works: a ZIP finds your state and you pick the zone.

- **Linux, macOS or a Raspberry Pi:** `./install.sh`
- **Windows:** `powershell -ExecutionPolicy Bypass -File .\build-zips.ps1`

Both write `www/zips.js` (about 40,000 ZIP codes, under 1 MB).

**No internet where it's going?** Download the three CSV files listed in `data/README.txt` on any
connected computer, put them in `data/`, and run `./install.sh --offline` or
`.\build-zips.ps1 -Offline`.

### A. Open the file

Open `www/index.html` in Firefox, Chrome or Edge. That's it. Your picks are saved in that browser.

### B. Docker

```bash
cp .env.example .env          # optional: change HAVEN_FOOD_PORT (default 8096)
./install.sh                  # builds the zone table, creates .env if missing
docker compose up -d          # add sudo if your user isn't in the docker group
```

Then open `http://<server-address>:8096` on any device in the house. The container is one
read-only, unprivileged nginx with no new privileges, serving `www/` read-only.

**Updating:** replace `www/` (keep your `www/zips.js`) and the files beside it, then
`docker compose up -d`. Pages are cached for an hour, so hard-refresh (Ctrl+F5) to see a change.
If the scripts lost their run permission on the way (copying through Windows does that), run
`chmod +x install.sh` or use `bash install.sh`.

### C. Your own web server

Copy `www/` (with your built `zips.js`) into any static site. If you can set headers, use the
`Content-Security-Policy` line from `nginx/default.conf`: the page needs nothing from outside its own
folder.

## Hardware requirements

Haven Food is about 1.5 MB of static files, and the browser does all the work. Almost anything will
run it.

**To serve it (option B):**

| | Minimum | Notes |
|---|---|---|
| Computer | Anything that runs Docker: a Raspberry Pi (Zero 2 W, 3, 4 or 5), an old laptop or mini PC, or a NAS with Docker (e.g. Synology Container Manager) | The `nginx-unprivileged` Alpine image is built for 64-bit x86 and ARM, 32-bit ARM (v6 and v7) and 32-bit x86. |
| Memory | 512 MB for the whole machine | Our estimate; a static nginx uses very little. |
| Storage | About 50 MB | The nginx image (roughly 30 MB to download) plus the site. |
| Network | Your home network; one port (8096 by default) | Internet only once, to build the zone table. Never needs to be reachable from outside. |
| Power | Whatever the box draws | A Pi on a small UPS keeps it up through a power cut. |

**To open it directly (option A):** any computer with a current Firefox, Chrome or Edge, and about
2 MB of disk. Phones and tablets need option B or C: mobile browsers don't open local files well.

**For option C:** whatever already runs your web server.

**Browsers:** built for current Firefox and Chrome (Edge is Chrome underneath). The layout fits a
phone screen at 390 px wide without scrolling sideways.

## What's in the kit

| File | What it is |
|------|------------|
| `www/` | The page: `index.html`, `app.js` (logic), `data.js` (all content and sources), `herbs.js` (2.1: the Herbs and spices tier and Kitchen herbs bed), `layout.js` (2.1: the 1/8 acre layout card), `regional.js` (2.2: garden styles, native food plants and "exotic but possible" picks), `fsas.js` (Canadian postal areas → zone and place), `food.css`, art in `img/` |
| `tools/` | `build-fsas.py` rebuilds `www/fsas.js` from `fsas-source.txt` (Statistics Canada postal areas matched to Natural Resources Canada's zone by municipality; method in its header) |
| `install.sh` | Builds `www/zips.js` on Linux, macOS or a Pi; `--offline` uses `data/` |
| `build-zips.ps1` | The same for Windows PowerShell; `-Offline` uses `data\` |
| `data/` | Where to put the USDA CSV files for an offline build |
| `compose.yaml`, `nginx/default.conf` | The Docker setup: one hardened nginx container |
| `.env.example` | The one setting: `HAVEN_FOOD_PORT` |
| `ai-readme.md` | Rules and context for an AI session changing the kit |
| `VERSION`, `LICENSE`, `NOTICE.md` | Version number, the MIT License, and who owns the art and the cited content |
| `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md` | How to help, how to report a security problem privately, and the house rules |

## Not advice

Haven Food summarises what university Extension services and government agencies publish. Check your
local Extension office for your exact site, and check local rules before you plant. The medicine
cabinet is not medical advice and deliberately has no doses: ask a doctor or pharmacist before using
any plant medicinally, especially if pregnant, nursing or on medication.

## License

MIT, © 2026 kultrshok. Twig artwork © 2026 Emacartoon, also released under the MIT License. The
cited sources belong to their publishers; Haven Food links to them and quotes none at length. The
zone data you download is published by the PRISM Climate Group and USDA. See `LICENSE` and `NOTICE.md`.
