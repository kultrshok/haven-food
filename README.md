# Haven Food

*kultrshok × Twig* · version 2.3.1 · MIT License

Haven Food is an offline food forest planner covering all 50 states, DC and Canada. From a ZIP code or Canadian postal code it determines the hardiness zone (the 2023 USDA map or Natural Resources Canada's scale) and one of 28 climate regions, then lays out a food forest: trees, shrubs, canes and vines, ground cover, herbs and spices, pollinator flowers, theme beds and planting beds sized to the household, with a to-scale sketch on a 1/8 acre lot. Each region also offers garden styles, native food plants and "exotic but possible" picks. Every pick can be changed.

It is a static web page with no logins, database or tracking. Once installed it makes no internet requests. It runs from a home server or directly on one computer.

## Contents

1. [Features](#features)
2. [Installation](#installation)
   - [Deployment options](#deployment-options)
   - [Zone table](#zone-table)
   - [Option A: local file](#option-a-local-file)
   - [Option B: Docker](#option-b-docker)
   - [Option C: existing web server](#option-c-existing-web-server)
3. [Requirements](#requirements)
4. [Kit contents](#kit-contents)
5. [Disclaimer](#disclaimer)
6. [License](#license)
7. [Index](#index)

## Features

- **Zone and region** from a ZIP or postal code, or selected manually. Manual selection overrides the lookup.
- **28 regions**: low desert, high desert, mountain and plateau, Southern California, Northern
  California, the Pacific Northwest, Hawaiʻi, Alaska, the Intermountain West, the Northern and
  Southern Plains, the Upper Midwest, the Ohio Valley, New England and New York, the Mid-Atlantic,
  the Southeast, Florida and the Gulf Coast, and in Canada (2.0): Southern Ontario, Central and Eastern Ontario, Northern Ontario, Southern Quebec, Northern Quebec, the Maritimes, Newfoundland, the Prairies, BC coast, BC interior and the North. Every
  Canadian postal code (all 1,643 postal areas) resolves to a zone and region.
- **Editable recommended forest:** 2 to 5 trees, 3 to 5 mid-cover and ground-cover plants,
  and 0 to 5 "pretty helpers" (flowers that feed pollinators and the insects that eat pests).
- **Pollination checks:** reports any pick that lacks a required pollination partner.
- **Bed sizing** by household: people, chickens, ducks and turkeys. Beds are standard,
  keyhole or custom size, each with a planting grid and a recipe for the season.
- **Pests and controls** by region.
- **Companion planting**, with each pairing labelled by strength of evidence.
- **Medicine cabinet:** research summary, cautions and when to consult a doctor. No doses.
- **Local planting rules**, including municipal restrictions.
- **Cited sources:** one source per fact, primary sources only (university Extension
  services, USDA, NIH, state agencies, the Xerces Society; in Canada, provincial agriculture
  ministries and guides, universities, Natural Resources Canada and Pollinator Partnership Canada).
  The bibliography lists all 217 sources.
- Three themes (dark workshop, parchment and slate), a print view, and selections saved per browser.

## Installation

### Deployment options

| Option | Use | Requirement |
|---|---|---|
| **A. Local file** | One computer, no server | A browser |
| **B. Docker** | All devices on the network | An always-on Linux host with Docker |
| **C. Existing web server** | nginx, Apache, Caddy, IIS or Synology Web Station | A copy of `www/` |

### Zone table

All options use a ZIP-to-zone table built from the 2023 USDA Plant Hardiness Zone Map ZIP listings (PRISM Climate Group, Oregon State University). The table is not shipped; build it once while connected to the internet. Without it, a ZIP code resolves to the state and the zone is selected manually. The script writes `www/zips.js` (about 40,000 ZIP codes, under 1 MB).

Linux, macOS or Raspberry Pi (shell):

```bash
./install.sh
```

Windows (PowerShell):

```powershell
powershell -ExecutionPolicy Bypass -File .\build-zips.ps1
```

For an offline build, download the three CSV files listed in `data/README.txt` on a connected computer and place them in `data/`.

Linux, macOS or Raspberry Pi (shell):

```bash
./install.sh --offline
```

Windows (PowerShell):

```powershell
.\build-zips.ps1 -Offline
```

### Option A: local file

Open `www/index.html` in Firefox, Chrome or Edge. Selections are saved in that browser.

### Option B: Docker

1. Optional: create `.env` and set `HAVEN_FOOD_PORT` (default 8096).

Shell:

```bash
cp .env.example .env
```

2. Build the zone table. This also creates `.env` if it is missing.

Shell:

```bash
./install.sh
```

3. Start the container. Prefix `sudo` if the user is not in the docker group.

Shell:

```bash
docker compose up -d
```

4. Open `http://<server-address>:8096` from any device on the network.

The container is a single unprivileged nginx with `no-new-privileges`, serving `www/` read-only from a read-only filesystem.

**Updating:** replace `www/` (keep the built `www/zips.js`) and the files beside it, then run the start command again.

> [!NOTE]
> Pages are cached for one hour. Hard-refresh (Ctrl+F5) to load an update.

> [!NOTE]
> Copying through Windows removes the scripts' execute permission. Run `bash install.sh`, or restore the permission:

Shell:

```bash
chmod +x install.sh
```

### Option C: existing web server

Copy `www/`, including the built `zips.js`, into any static site. If the server can set headers, use the `Content-Security-Policy` line from `nginx/default.conf`. The page needs no resources outside its own folder.

## Requirements

The application is about 1.5 MB of static files and all processing runs in the browser.

**Server (option B):**

| | Minimum | Notes |
|---|---|---|
| Computer | Anything that runs Docker: a Raspberry Pi (Zero 2 W, 3, 4 or 5), an old laptop or mini PC, or a NAS with Docker (e.g. Synology Container Manager) | The `nginx-unprivileged` Alpine image is built for 64-bit x86 and ARM, 32-bit ARM (v6 and v7) and 32-bit x86. |
| Memory | 512 MB for the whole machine | Estimate. |
| Storage | About 50 MB | The nginx image (roughly 30 MB to download) plus the site. |
| Network | Your home network; one port (8096 by default) | Internet only once, to build the zone table. Never needs to be reachable from outside. |

**Local file (option A):** any computer with a current Firefox, Chrome or Edge and about 2 MB of disk.

> [!NOTE]
> Phones and tablets require option B or C. Mobile browsers do not reliably open local files.

**Browsers:** current Firefox, Chrome and Edge. The layout fits a 390 px wide screen without horizontal scrolling.

## Kit contents

| File | Content |
|------|------------|
| `www/` | The page: `index.html`, `app.js` (logic), `data.js` (all content and sources), `herbs.js` (2.1: the Herbs and spices tier and Kitchen herbs bed), `layout.js` (2.1: the 1/8 acre layout card), `regional.js` (2.2: garden styles, native food plants and "exotic but possible" picks), `fsas.js` (Canadian postal areas → zone and place), `food.css`, art in `img/` |
| `tools/` | `build-fsas.py` rebuilds `www/fsas.js` from `fsas-source.txt` (Statistics Canada postal areas matched to Natural Resources Canada's zone by municipality; method in its header) |
| `install.sh` | Builds `www/zips.js` on Linux, macOS or a Pi; `--offline` uses `data/` |
| `build-zips.ps1` | The same for Windows PowerShell; `-Offline` uses `data\` |
| `data/` | Location for the USDA CSV files in an offline build |
| `compose.yaml`, `nginx/default.conf` | The Docker setup: one hardened nginx container |
| `.env.example` | The one setting: `HAVEN_FOOD_PORT` |
| `ai-readme.md` | Rules and context for an AI session changing the kit |
| `VERSION`, `LICENSE`, `NOTICE.md` | Version number, the MIT License, and who owns the art and the cited content |
| `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md` | Contribution rules, private security reporting and code of conduct |

## Disclaimer

Haven Food summarizes publications of university Extension services and government agencies. Confirm site conditions with the local Extension office and check local rules before planting. The medicine cabinet is not medical advice and contains no doses. Consult a doctor or pharmacist before using any plant medicinally, particularly during pregnancy or nursing, or while on medication.

## License

MIT, © 2026 kultrshok. Twig artwork © 2026 Emacartoon, also released under the MIT License. The
cited sources belong to their publishers; Haven Food links to them and quotes none at length. The
zone data you download is published by the PRISM Climate Group and USDA. See `LICENSE` and `NOTICE.md`.

## Index

| Term | Section |
|---|---|
| Canada | [Features](#features) |
| Content Security Policy | [Option C](#option-c-existing-web-server) |
| Docker | [Option B](#option-b-docker) |
| Medicine cabinet | [Disclaimer](#disclaimer) |
| Offline build | [Zone table](#zone-table) |
| Port | [Option B](#option-b-docker) |
| Sources | [Features](#features) |
| `zips.js` | [Zone table](#zone-table) |
