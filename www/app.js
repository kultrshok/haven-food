// Haven Food - picks a region from a ZIP code or a manual zone, then builds a small food forest:
// a recommended set of trees, mid cover, ground cover, herbs and spices and non-edible "pretty helpers", every slot a dropdown,
// plus a bed planner that sizes beds from who's eating (people and poultry) in any mix of sizes and keyholes.
// Data lives in data.js (window.HF). The ZIP table, zips.js (window.HF_ZIPS), is built by install.sh
// from the 2023 USDA PHZM listing; without it, ZIP lookup still guesses the state and asks for a zone.
// Canadian postal codes (2.0) are looked up by their first three characters in fsas.js (window.HF_FSAS),
// built from Statistics Canada postal areas and Natural Resources Canada zones, and show Canada's own zone.
// 2.1: herbs.js adds the Herbs and spices tier and layout.js the 1/8 acre layout sketch (both optional).
// 2.2: regional.js adds garden styles, native food plants and "exotic but possible" picks per region (optional),
// and every card is an accordion (tap the heading) so the page is short on a phone.
// 2.3: theme beds (salsa, Three Sisters, pizza, salad, pickles, soup) built per region from its own sourced plants.
// Author: kultrshok × Twig

(function () {
	"use strict";

	const hf = window.HF;
	const herbData = window.HF_HERBS || null;
	const layoutData = window.HF_LAYOUT || null;
	const regionalData = window.HF_REGIONAL || null;
	// 2.3: per region, which theme beds fit (filled by mergeThemes)
	const themeInfo = {};
	mergeAddons();
	const zipTable = window.HF_ZIPS || null;
	// Canadian postal area -> [Canadian zone, place, province code, longitude, latitude]
	const fsaTable = window.HF_FSAS || null;
	const iconPath = "img/";

	// 3-digit ZIP prefixes for the states this release covers
	const statePrefixes = [
		{ state: "AZ", from: 850, to: 865 },
		{ state: "NM", from: 870, to: 884 },
		{ state: "CO", from: 800, to: 816 },
		{ state: "UT", from: 840, to: 847 },
		{ state: "NV", from: 889, to: 898 },
		{ state: "CA", from: 900, to: 961 },
		{ state: "HI", from: 967, to: 968 },
		{ state: "AK", from: 995, to: 999 },
		{ state: "OR", from: 970, to: 979 },
		{ state: "WA", from: 980, to: 994 },
		{ state: "ID", from: 832, to: 838 },
		{ state: "MT", from: 590, to: 599 },
		{ state: "WY", from: 820, to: 831 },
		{ state: "ND", from: 580, to: 588 },
		{ state: "SD", from: 570, to: 577 },
		{ state: "NE", from: 680, to: 693 },
		{ state: "KS", from: 660, to: 679 },
		{ state: "OK", from: 730, to: 749 },
		{ state: "TX", from: 750, to: 799 },
		{ state: "TX", from: 885, to: 885 },
		{ state: "MN", from: 550, to: 567 },
		{ state: "WI", from: 530, to: 549 },
		{ state: "MI", from: 480, to: 499 },
		{ state: "IA", from: 500, to: 528 },
		{ state: "OH", from: 430, to: 459 },
		{ state: "IN", from: 460, to: 479 },
		{ state: "IL", from: 600, to: 629 },
		{ state: "KY", from: 400, to: 427 },
		{ state: "MO", from: 630, to: 658 },
		{ state: "MA", from: 10, to: 27 },
		{ state: "RI", from: 28, to: 29 },
		{ state: "NH", from: 30, to: 38 },
		{ state: "ME", from: 39, to: 49 },
		{ state: "VT", from: 50, to: 59 },
		{ state: "CT", from: 60, to: 69 },
		{ state: "NY", from: 100, to: 149 },
		{ state: "NJ", from: 70, to: 89 },
		{ state: "PA", from: 150, to: 196 },
		{ state: "DE", from: 197, to: 199 },
		{ state: "DC", from: 200, to: 200 },
		{ state: "VA", from: 201, to: 201 },
		{ state: "DC", from: 202, to: 205 },
		{ state: "MD", from: 206, to: 219 },
		{ state: "VA", from: 220, to: 246 },
		{ state: "WV", from: 247, to: 268 },
		{ state: "NC", from: 270, to: 289 },
		{ state: "SC", from: 290, to: 299 },
		{ state: "GA", from: 300, to: 319 },
		{ state: "GA", from: 398, to: 399 },
		{ state: "FL", from: 320, to: 349 },
		{ state: "AL", from: 350, to: 369 },
		{ state: "TN", from: 370, to: 385 },
		{ state: "MS", from: 386, to: 397 },
		{ state: "LA", from: 700, to: 714 },
		{ state: "AR", from: 716, to: 729 }
	];

	const zoneList = ["1a", "1b", "2a", "2b", "3a", "3b", "4a", "4b", "5a", "5b", "6a", "6b", "7a", "7b", "8a", "8b", "9a", "9b", "10a", "10b", "11a", "11b", "12a", "12b", "13a", "13b"];

	// Canadian postal code, spaces removed: A1A or A1A1A1. D, F, I, O, Q and U are never used; W and Z never start one
	const postalPattern = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z](\d[ABCEGHJ-NPRSTV-Z]\d)?$/;
	// Canada's zone from the last Canadian lookup; shown in place of a USDA zone, cleared when the zone picker changes
	let canadaZone = "";

	// how many slots each tier allows
	const tierInfo = {
		trees: { title: "Canopy: trees", icon: "airship", min: 2, max: 8, word: "Tree" },
		mid: { title: "Mid cover: shrubs, canes and vines", icon: "orrery", min: 3, max: 8, word: "Shrub" },
		ground: { title: "Ground cover", icon: "mech-heart", min: 3, max: 8, word: "Ground" },
		herbs: { title: "Herbs and spices", icon: "clock-gear", min: 0, max: 12, word: "Herb" },
		flowers: { title: "Pretty helpers: flowers and ornamentals (not for eating)", icon: "beetle", min: 0, max: 8, word: "Helper" }
	};
	const tierKeys = ["trees", "mid", "ground", "herbs", "flowers"];

	// what each Xerces / Extension code means, for the "how it helps" line
	const helpWords = {
		bi: "draws beneficial insects that help control pests",
		sb: "feeds specialist native bees",
		bb: "a bumble bee plant",
		lh: "hosts butterfly or moth caterpillars",
		pol: "feeds pollinators"
	};

	const planner = hf.planner;
	const maxBeds = 40;

	const elZip = document.getElementById("zip");
	const elZone = document.getElementById("zone");
	const elRegion = document.getElementById("region");
	const elFound = document.getElementById("found");
	const elPlan = document.getElementById("plan");
	const elBib = document.getElementById("bib");

	// picks per region: { trees, mid, ground, flowers: [ids], beds: [{ size, w, l, recipe }], bedsCustom: bool }
	// recipe ids: "a:<id>" or "b:<id>" (the region's two bed lists) or "flock"
	let picks = {};
	// who's eating, shared by every region
	let household = null;
	// 2.2 accordion: which cards are open, by card key (true/false); missing keys use the screen-size default
	let openCards = {};
	let printing = false;
	const wideScreen = window.matchMedia ? window.matchMedia("(min-width: 760px)").matches : true;

	// ------------------------------------------------------------ small helpers
	function esc(text) {
		return String(text).replace(/[&<>"']/g, function (ch) {
			return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch];
		});
	}

	function saveChoice(key, value) {
		try {
			localStorage.setItem("havenFood." + key, value);
		} catch (err) {
			// storage can be off; the page still works without remembering
		}
	}

	function loadChoice(key) {
		try {
			return localStorage.getItem("havenFood." + key);
		} catch (err) {
			return null;
		}
	}

	// localStorage is untrusted: rebuild a clean { key: boolean } map or start empty
	function loadOpenCards() {
		const clean = {};
		try {
			const saved = JSON.parse(loadChoice("openCards") || "{}");
			if (saved && typeof saved === "object" && !Array.isArray(saved)) {
				Object.keys(saved).slice(0, 200).forEach(function (key) {
					if (/^[a-z0-9-]{1,80}$/.test(key) && typeof saved[key] === "boolean") {
						clean[key] = saved[key];
					}
				});
			}
		} catch (err) {
			// bad JSON: start fresh
		}
		return clean;
	}

	function cleanPostal(text) {
		return String(text == null ? "" : text).toUpperCase().replace(/\s+/g, "");
	}

	// Canadian zones as numbers: "6b" -> 6.5, "0a" -> 0
	function zoneValue(zone) {
		const hit = /^(\d{1,2})([ab])$/.exec(String(zone || ""));
		return hit ? parseInt(hit[1], 10) + (hit[2] === "b" ? 0.5 : 0) : -1;
	}

	// Canadian region rules (2.0), by province, postal area and Canada's zone:
	// Ontario: P codes are northern Ontario (and Muskoka); elsewhere zone 6b and up is southern Ontario, the rest
	// central and eastern Ontario. Quebec: zone 4b and up is the south (St. Lawrence and southern Laurentians),
	// below zone 2 (James Bay, Nunavik) or with no zone listed goes north, the rest is northern Quebec.
	// NS, NB and PEI: Maritimes. Newfoundland: the island; Labrador (A0P, A0R) goes north. Prairie provinces
	// and BC below zone 2 go north, like the territories, and so does BC from 57° N (Fort Nelson, Atlin).
	// BC: west of about 121.3° W and south of 51° N (Lower Mainland, the Fraser Valley, Vancouver Island, the
	// Sunshine Coast), or west of 127° W and south of 56° N (the north coast), is the coast; the rest is the interior.
	function canadaRegionFor(fsa, prov, zone, lon, lat) {
		const num = zoneValue(zone);
		if (prov === "ON") {
			if (fsa.charAt(0) === "P") {
				return "ontarionorth";
			}
			return num >= 6.5 ? "goldenhorseshoe" : "ontariocentral";
		}
		if (prov === "QC") {
			if (num >= 4.5) {
				return "quebecsouth";
			}
			return num >= 2 ? "quebecnorth" : "north";
		}
		if (prov === "NS" || prov === "NB" || prov === "PE") {
			return "maritimes";
		}
		if (prov === "NL") {
			return fsa === "A0P" || fsa === "A0R" ? "north" : "newfoundland";
		}
		if (prov === "YT" || prov === "NT" || prov === "NU") {
			return "north";
		}
		if (num >= 0 && num < 2) {
			return "north";
		}
		if (prov === "BC") {
			if (lat >= 57) {
				return "north";
			}
			const coast = (lon < -121.3 && lat < 51) || (lon < -127 && lat < 56);
			return coast ? "bccoast" : "bcinterior";
		}
		return "prairies";
	}

	const provinceNames = { NL: "Newfoundland and Labrador", PE: "Prince Edward Island", NS: "Nova Scotia", NB: "New Brunswick", QC: "Quebec", ON: "Ontario", MB: "Manitoba", SK: "Saskatchewan", AB: "Alberta", BC: "British Columbia", YT: "Yukon", NT: "Northwest Territories", NU: "Nunavut" };

	// what a Canadian postal area maps to: { area, zone, region }, or null
	function canadaArea(fsa) {
		const row = fsaTable ? fsaTable[fsa] : null;
		if (Array.isArray(row) && row.length >= 3) {
			const region = canadaRegionFor(fsa, String(row[2]), String(row[0] || ""), Number(row[3]), Number(row[4]));
			// region is null where that part of Canada has no region written yet: the zone still shows
			return { area: (row[1] ? row[1] + ", " : "") + (provinceNames[row[2]] || String(row[2])), zone: String(row[0] || ""), region: hf.regions[region] ? region : null };
		}
		const info = hf.canada ? hf.canada[fsa.charAt(0)] : null;
		return info && hf.regions[info.region] ? info : null;
	}

	function stateForZip(zip) {
		const prefix = parseInt(zip.slice(0, 3), 10);
		const hit = statePrefixes.find(function (range) {
			return prefix >= range.from && prefix <= range.to;
		});
		return hit ? hit.state : null;
	}

	// Region rules: Hawaii is one region. Oregon and Washington: zone 8 and up is the wet west side,
	// colder ZIPs are the dry east side (intermountain), with Idaho, Montana and Wyoming.
	// Dakotas and Nebraska: northern plains. Kansas, Oklahoma and Texas: southern plains, except
	// El Paso (798xx, 799xx, 885xx), which is Chihuahuan desert and follows the zone like the Southwest.
	// Minnesota, Wisconsin, Michigan, Iowa: upper midwest. Ohio, Indiana, Illinois, Kentucky, Missouri:
	// Ohio Valley. New England and New York: northeast. PA, NJ, DE, MD, DC, VA, WV: midatlantic.
	// Florida, and zone 9 and up in TX (not El Paso), LA, MS, AL, GA and SC: gulf. The rest of the
	// South (NC, SC, GA, AL, MS, TN, AR, LA): southeast. California splits out its low desert (922xx), its cold
	// mountains and high desert by zone, and the north (936xx and up) from the south.
	// The Southwest states: the zone number decides.
	function regionFor(state, zip, zone) {
		const num = parseInt(zone, 10);
		if (state === "HI") {
			return "hawaii";
		}
		if (state === "AK") {
			return "alaska";
		}
		if (state === "OR" || state === "WA") {
			return num >= 8 ? "pnw" : "intermountain";
		}
		if (state === "ID" || state === "MT" || state === "WY") {
			return "intermountain";
		}
		if (state === "ND" || state === "SD" || state === "NE") {
			return "nplains";
		}
		if (["MN", "WI", "MI", "IA"].includes(state)) {
			return "umidwest";
		}
		if (["OH", "IN", "IL", "KY", "MO"].includes(state)) {
			return "ohio";
		}
		if (["ME", "NH", "VT", "MA", "RI", "CT", "NY"].includes(state)) {
			return "northeast";
		}
		const elPaso = zip ? /^(798|799|885)/.test(zip) : false;
		if (state === "FL") {
			return "gulf";
		}
		if (state === "TX" && !elPaso && num >= 9) {
			return "gulf";
		}
		if ((state === "KS" || state === "OK" || state === "TX") && !elPaso) {
			return "splains";
		}
		if (["PA", "NJ", "DE", "MD", "DC", "VA", "WV"].includes(state)) {
			return "midatlantic";
		}
		if (["LA", "MS", "AL", "GA", "SC"].includes(state) && num >= 9) {
			return "gulf";
		}
		if (["NC", "SC", "GA", "AL", "MS", "TN", "AR", "LA"].includes(state)) {
			return "southeast";
		}
		if (state === "CA") {
			if (zip && zip.startsWith("922")) {
				return "low";
			}
			if (num <= 6) {
				return "mountain";
			}
			const north = zip ? parseInt(zip.slice(0, 3), 10) >= 936 : false;
			if (north) {
				return num >= 8 ? "norcal" : "high";
			}
			if (num <= 8) {
				return "high";
			}
			return "socal";
		}
		if (num >= 9) {
			return "low";
		}
		if (num >= 7) {
			return "high";
		}
		return "mountain";
	}

	// ------------------------------------------------------------ numbers from the page (field hardening)
	// every typed or stored number goes through here: whole numbers only, clamped, with a fallback
	function wholeNumber(value, min, max, fallback) {
		const text = String(value == null ? "" : value).trim();
		if (!/^\d{1,4}$/.test(text)) {
			return fallback;
		}
		return Math.min(max, Math.max(min, parseInt(text, 10)));
	}

	// metres with one decimal, clamped
	function metres(value, min, max, fallback) {
		const text = String(value == null ? "" : value).trim();
		if (!/^\d{1,2}(\.\d{1,2})?$/.test(text)) {
			return fallback;
		}
		return Math.min(max, Math.max(min, Math.round(parseFloat(text) * 10) / 10));
	}

	// ------------------------------------------------------------ household
	function freshHousehold() {
		const h = { people: 2, goal: planner.defaultGoal, months: planner.flock.defaultMonths };
		planner.flock.birds.forEach(function (bird) { h[bird.id] = 0; });
		return h;
	}

	function cleanHousehold(saved) {
		const h = freshHousehold();
		if (!saved || typeof saved !== "object") {
			return h;
		}
		h.people = wholeNumber(saved.people, 0, 30, h.people);
		h.goal = planner.goals.some(function (goal) { return goal.id === saved.goal; }) ? saved.goal : h.goal;
		h.months = wholeNumber(saved.months, 1, 12, h.months);
		planner.flock.birds.forEach(function (bird) {
			h[bird.id] = wholeNumber(saved[bird.id], 0, bird.max, 0);
		});
		return h;
	}

	function getHousehold() {
		if (!household) {
			let saved = null;
			try {
				saved = JSON.parse(loadChoice("household") || "null");
			} catch (err) {
				saved = null;
			}
			household = cleanHousehold(saved);
		}
		return household;
	}

	function storeHousehold() {
		saveChoice("household", JSON.stringify(household));
	}

	// ------------------------------------------------------------ bed sizes and the recommendation
	function sizeById(id) {
		return planner.sizes.find(function (size) { return size.id === id; });
	}

	function bedDims(bed) {
		const size = sizeById(bed.size);
		if (size.shape === "keyhole") {
			return { shape: "keyhole", d: size.d };
		}
		if (size.id === "custom") {
			return { shape: "rect", w: bed.w, l: bed.l };
		}
		return { shape: "rect", w: size.w, l: size.l };
	}

	// planted area: a keyhole loses its compost basket and the notch path
	function bedArea(bed) {
		const dims = bedDims(bed);
		if (dims.shape === "keyhole") {
			const r = dims.d / 2;
			const basket = planner.keyhole.basket / 2;
			return Math.PI * r * r - Math.PI * basket * basket - planner.keyhole.notch * r;
		}
		return dims.w * dims.l;
	}

	function bedLabel(bed) {
		const size = sizeById(bed.size);
		if (size.id === "custom") {
			return bed.w.toFixed(1) + " × " + bed.l.toFixed(1) + " m (" + feet(bed.w) + " × " + feet(bed.l) + " ft)";
		}
		return size.name;
	}

	function feet(m) {
		return String(Math.round(m * 3.281 * 10) / 10);
	}

	function areaText(m2) {
		return (Math.round(m2 * 10) / 10) + " m² (" + Math.round(m2 * 10.764) + " ft²)";
	}

	function goalById(id) {
		return planner.goals.find(function (goal) { return goal.id === id; });
	}

	// how much bed the household needs, with the working shown on the page
	function bedNeeds() {
		const h = getHousehold();
		const goal = goalById(h.goal);
		const peopleM2 = h.people * goal.m2;
		let feedG = 0;
		planner.flock.birds.forEach(function (bird) {
			feedG += h[bird.id] * bird.feedG;
		});
		const greensG = feedG * planner.flock.treatShare;
		const greensKg = greensG * h.months * 30 / 1000;
		const flockM2 = greensKg / planner.flock.yieldKgM2;
		return { goal: goal, peopleM2: peopleM2, greensG: greensG, greensKg: greensKg, flockM2: flockM2 };
	}

	function recommendBeds(regionKey) {
		const region = hf.regions[regionKey];
		const needs = bedNeeds();
		const beds = [];
		const seasonRecipe = ["a:" + region.beds.a.rec, "b:" + region.beds.b.rec];
		let remaining = needs.peopleM2;
		// dry regions start with a keyhole: it was built for hot, dry places
		if (remaining >= 1.5 && planner.keyhole.dryRegions.includes(regionKey)) {
			beds.push({ size: "k18", recipe: seasonRecipe[0] });
			remaining -= bedArea({ size: "k18" });
		}
		const peopleSize = needs.peopleM2 < 2.2 ? "r1212" : "r1224";
		while (remaining > 0.05 && beds.length < maxBeds) {
			beds.push({ size: peopleSize, recipe: seasonRecipe[beds.length % 2] });
			remaining -= bedArea({ size: peopleSize });
		}
		let flockLeft = needs.flockM2;
		const flockSize = needs.flockM2 < 2.2 ? "r1212" : "r1224";
		while (flockLeft > 0.05 && beds.length < maxBeds) {
			beds.push({ size: flockSize, recipe: "flock" });
			flockLeft -= bedArea({ size: flockSize });
		}
		return beds;
	}

	// ------------------------------------------------------------ add-ons (2.1)
	// herbs.js: sources, a Herbs and spices tier per region, a "Kitchen herbs" bed recipe and a few
	// groundcovers. layout.js: sources for the 1/8 acre card. Ids already in data.js always win.
	function mergeAddons() {
		[herbData, layoutData, regionalData].forEach(function (addon) {
			if (addon && addon.sources) {
				Object.keys(addon.sources).forEach(function (id) {
					if (!hf.sources[id]) {
						hf.sources[id] = addon.sources[id];
					}
				});
			}
		});
		Object.keys(hf.regions).forEach(function (key) {
			const region = hf.regions[key];
			let entry = herbData && herbData.regions[key] ? herbData.regions[key] : null;
			if (entry && entry.copyFrom && herbData.regions[entry.copyFrom]) {
				const base = herbData.regions[entry.copyFrom];
				entry = { note: entry.note || base.note, noteSrc: entry.noteSrc || base.noteSrc, rec: entry.rec || base.rec, options: base.options, bed: entry.bed || base.bed };
			}
			if (entry && Array.isArray(entry.options) && entry.options.length) {
				const medIds = region.medicine.map(function (item) { return item.id; });
				const options = entry.options.map(function (opt) {
					const copy = Object.assign({}, opt);
					// link to the Medicine cabinet only where the region lists that plant
					if (medIds.includes(opt.id)) {
						copy.med = opt.id;
					}
					return copy;
				});
				const ids = options.map(function (opt) { return opt.id; });
				region.tiers.herbs = {
					rec: (entry.rec || []).filter(function (id) { return ids.includes(id); }),
					options: options,
					note: entry.note,
					noteSrc: entry.noteSrc
				};
				if (entry.bed && !region.beds.a.recipes.some(function (recipe) { return recipe.id === "kitchenherbs"; })) {
					const plants = entry.bed.plants.map(function (id) {
						return options.find(function (opt) { return opt.id === id; });
					}).filter(Boolean).map(function (opt) {
						const item = { plant: opt.name, count: "1 row" };
						if (opt.med) {
							item.med = opt.med;
						}
						return item;
					});
					region.beds.a.recipes.push({
						id: "kitchenherbs",
						name: "Kitchen herbs: one row each",
						when: entry.bed.when + " One 30 × 120 cm (1 × 4 ft) row is enough for most herbs.",
						plants: plants,
						src: entry.bed.src.concat(["psu-herbs"])
					});
				}
			} else {
				region.tiers.herbs = {
					rec: [],
					options: [],
					note: entry && entry.note ? entry.note : (herbData ? herbData.missingNote : "Herbs and spices aren't loaded (herbs.js is missing)."),
					noteSrc: entry && entry.noteSrc ? entry.noteSrc : null
				};
			}
			const extra = herbData && herbData.groundAdd ? herbData.groundAdd[key] : null;
			if (Array.isArray(extra)) {
				extra.forEach(function (opt) {
					if (!region.tiers.ground.options.some(function (have) { return have.id === opt.id; })) {
						region.tiers.ground.options.push(Object.assign({}, opt));
					}
				});
			}
			mergeRegional(key, region);
			mergeThemes(key, region);
		});
	}

	// 2.3: theme beds (regional.js themes). Every role is filled from a plant this region's own bed
	// recipes or herb tier already list, so spacing, dates and sources all come from there.
	function mergeThemes(key, region) {
		themeInfo[key] = [];
		if (!regionalData || !Array.isArray(regionalData.themes)) {
			return;
		}
		const own = [];
		["a", "b"].forEach(function (side) {
			region.beds[side].recipes.forEach(function (recipe) {
				if (recipe.id !== "kitchenherbs") {
					own.push({ side: side, recipe: recipe });
				}
			});
		});
		const extra = regionalData.regions && regionalData.regions[key] ? regionalData.regions[key] : {};
		(extra.themePlants || []).forEach(function (item) {
			if (region.beds[item.side]) {
				own.push({ side: item.side, extra: item, recipe: { name: item.plant, src: item.src, plants: [item] } });
			}
		});
		const herbs = region.tiers.herbs ? region.tiers.herbs.options : [];
		const cover = new RegExp(regionalData.themeCover || "cover", "i");
		regionalData.themes.forEach(function (theme) {
			const info = { theme: theme, status: "missing", missing: [], plants: [], from: [], herbSrc: [] };
			const ready = theme.existing ? own.find(function (item) {
				return !item.extra && (item.recipe.name.toLowerCase().includes(theme.existing) || item.recipe.id.split("-")[0] === theme.existing);
			}) : null;
			if (ready) {
				info.status = "ready";
				info.side = ready.side;
				info.recipe = ready.recipe;
				themeInfo[key].push(info);
				return;
			}
			theme.roles.forEach(function (role) {
				const no = role.not ? new RegExp(role.not, "i") : null;
				// the main crop's bed first, so the theme's dates hang together
				const order = info.side ? own.filter(function (item) { return item.side === info.side; }).concat(own.filter(function (item) { return item.side !== info.side; })) : own;
				let hit = null;
				[role.prefer, role.match].filter(Boolean).some(function (source) {
					const yes = new RegExp(source, "i");
					order.some(function (item) {
						const plant = item.recipe.plants.find(function (have) {
							return yes.test(have.plant) && !(no && no.test(have.plant));
						});
						if (plant) {
							hit = { plant: plant, from: item };
						}
						return Boolean(plant);
					});
					return Boolean(hit);
				});
				const herb = role.herb ? herbs.find(function (opt) { return opt.id === role.herb; }) : null;
				if (herb && (!hit || hit.from.side !== info.side)) {
					const item = { plant: herb.name, count: role.count };
					if (herb.med) {
						item.med = herb.med;
					}
					if (role.note) {
						item.note = role.note;
					}
					info.plants.push(item);
					info.herbSrc = info.herbSrc.concat(herb.src || []);
					return;
				}
				if (!hit) {
					if (role.req) {
						info.missing.push(role.herb || (role.prefer || role.match).split("|")[0]);
					}
					return;
				}
				if (!info.side) {
					info.side = hit.from.side;
				}
				if (!info.from.includes(hit.from)) {
					info.from.push(hit.from);
				}
				const item = { plant: hit.plant.plant, count: role.count };
				["spacing", "med"].forEach(function (field) {
					if (hit.plant[field]) {
						item[field] = hit.plant[field];
					}
				});
				if (role.note) {
					item.note = role.note;
				}
				info.plants.push(item);
			});
			if (!info.missing.length && info.side) {
				info.status = cover.test(region.beds[info.side].label) ? "cover" : "good";
				const dates = info.from.filter(function (item) { return !item.extra; }).map(function (item) {
					return "\u201c" + item.recipe.name + "\u201d (" + region.beds[item.side].label + ")";
				});
				const ownDates = info.from.filter(function (item) { return item.extra; }).map(function (item) {
					return " " + item.extra.plant + ": " + item.extra.when + ".";
				});
				const note = extra.themeNote && extra.themeNote.themes.includes(theme.id) ? extra.themeNote : null;
				if (note) {
					info.note = note;
				}
				info.recipe = {
					id: "t-" + theme.id,
					name: theme.name + " (theme bed)",
					when: (dates.length ? "Plant on the same dates as " + dates.join(" and ") + "." : "") + ownDates.join("") + (info.herbSrc.length ? " Herb timing: see Herbs and spices." : ""),
					plants: info.plants,
					src: Array.from(new Set([].concat.apply([], info.from.map(function (item) { return item.recipe.src || []; })).concat(info.herbSrc).concat(note ? note.src : [])))
				};
				if (note) {
					info.recipe.warn = note.note;
				}
				const warn = info.from.map(function (item) { return item.recipe.warn; }).filter(Boolean).concat(note ? [note.note] : []);
				if (warn.length) {
					info.recipe.warn = warn.join(" ");
				}
				if (!region.beds[info.side].recipes.some(function (recipe) { return recipe.id === info.recipe.id; })) {
					region.beds[info.side].recipes.push(info.recipe);
				}
			}
			themeInfo[key].push(info);
		});
	}

	// 2.2: new native and exotic plants join their tier's dropdown; `ref` entries already live in a tier
	function mergeRegional(key, region) {
		const entry = regionalData && regionalData.regions ? regionalData.regions[key] : null;
		if (!entry) {
			return;
		}
		["natives", "exotics"].forEach(function (list) {
			(entry[list] || []).forEach(function (item) {
				if (item.ref || !item.tier || !region.tiers[item.tier] || item.tier === "herbs") {
					return;
				}
				if (region.tiers[item.tier].options.some(function (have) { return have.id === item.id; })) {
					return;
				}
				const opt = {
					id: item.id,
					name: item.name,
					group: list === "natives" ? "Native food plants" : "Exotic but possible",
					latin: item.latin,
					detail: item.detail + (item.trick ? " Stretch pick: " + item.trick : ""),
					src: item.src
				};
				if (item.caution) {
					opt.caution = item.caution;
					opt.cautionSrc = item.cautionSrc;
				}
				// link to the Medicine cabinet only where the region lists that plant
				if (item.med && region.medicine.some(function (med) { return med.id === item.med; })) {
					opt.med = item.med;
				}
				region.tiers[item.tier].options.push(opt);
			});
		});
	}

	// a tier can't offer more slots than it has options
	function tierMax(region, tier) {
		return Math.min(tierInfo[tier].max, region.tiers[tier].options.length);
	}

	// ------------------------------------------------------------ picks
	function freshTiers(region) {
		const fresh = {};
		tierKeys.forEach(function (tier) {
			fresh[tier] = region.tiers[tier].rec.slice();
		});
		return fresh;
	}

	function freshPicks(regionKey) {
		const fresh = freshTiers(hf.regions[regionKey]);
		fresh.beds = recommendBeds(regionKey);
		fresh.bedsCustom = false;
		return fresh;
	}

	function picksFor(regionKey) {
		if (!picks[regionKey]) {
			let saved = null;
			try {
				saved = JSON.parse(loadChoice("picks." + regionKey) || "null");
			} catch (err) {
				saved = null;
			}
			picks[regionKey] = validPicks(regionKey, saved) || freshPicks(regionKey);
		}
		return picks[regionKey];
	}

	function recipeValid(region, id) {
		if (id === "flock") {
			return true;
		}
		const parts = String(id || "").split(":");
		if (parts.length !== 2 || !region.beds[parts[0]]) {
			return false;
		}
		return region.beds[parts[0]].recipes.some(function (recipe) { return recipe.id === parts[1]; });
	}

	// one bed from storage or the page: known size, known recipe, custom sizes clamped
	function cleanBed(region, bed) {
		if (!bed || typeof bed !== "object" || !sizeById(bed.size) || !recipeValid(region, bed.recipe)) {
			return null;
		}
		const clean = { size: bed.size, recipe: bed.recipe };
		if (bed.size === "custom") {
			clean.w = metres(bed.w, 0.3, planner.customMaxWidth, 1.2);
			clean.l = metres(bed.l, 0.3, 6, 2.4);
		}
		return clean;
	}

	// a saved pick list is only used if every id still exists in the data; 1.1-1.3 saves (two fixed beds) are carried over
	function validPicks(regionKey, saved) {
		const region = hf.regions[regionKey];
		if (!saved || typeof saved !== "object") {
			return null;
		}
		if (!Array.isArray(saved.flowers)) {
			saved.flowers = region.tiers.flowers.rec.slice();
		}
		// saves from before 2.1 have no herbs list
		if (!Array.isArray(saved.herbs)) {
			saved.herbs = region.tiers.herbs.rec.slice();
		}
		if (!Array.isArray(saved.beds) && typeof saved.a === "string" && typeof saved.b === "string") {
			saved.beds = [{ size: "r1224", recipe: "a:" + saved.a }, { size: "r1224", recipe: "b:" + saved.b }];
			saved.bedsCustom = true;
		}
		const tiersOk = tierKeys.every(function (tier) {
			const ids = region.tiers[tier].options.map(function (opt) { return opt.id; });
			const list = saved[tier];
			return Array.isArray(list) && list.length >= tierInfo[tier].min && list.length <= tierInfo[tier].max
				&& list.every(function (id) { return ids.includes(id); });
		});
		if (!tiersOk || !Array.isArray(saved.beds) || saved.beds.length > maxBeds) {
			return null;
		}
		const beds = saved.beds.map(function (bed) { return cleanBed(region, bed); });
		if (beds.includes(null)) {
			return null;
		}
		const clean = {};
		tierKeys.forEach(function (tier) { clean[tier] = saved[tier].slice(); });
		clean.beds = beds;
		clean.bedsCustom = saved.bedsCustom === true;
		return clean;
	}

	function storePicks(regionKey) {
		saveChoice("picks." + regionKey, JSON.stringify(picks[regionKey]));
	}

	function optionById(region, tier, id) {
		return region.tiers[tier].options.find(function (opt) { return opt.id === id; });
	}

	// "a:<id>", "b:<id>" or "flock"
	function recipeById(region, id) {
		if (id === "flock") {
			return planner.flockBed;
		}
		const parts = id.split(":");
		return region.beds[parts[0]].recipes.find(function (recipe) { return recipe.id === parts[1]; });
	}

	// next option to fill a new slot: unused recommended first, then unused anything
	function nextOption(region, tier, current) {
		const tierData = region.tiers[tier];
		const pool = tierData.rec.concat(tierData.options.map(function (opt) { return opt.id; }));
		return pool.find(function (id) { return !current.includes(id); }) || tierData.options[0].id;
	}

	// ------------------------------------------------------------ citations
	// Each plan numbers its own sources in the order they first appear, so the list follows the picks.
	let citeOrder = [];

	function cite(ids) {
		if (!ids || !ids.length) {
			return "";
		}
		const marks = ids.map(function (id) {
			let n = citeOrder.indexOf(id);
			if (n === -1) {
				citeOrder.push(id);
				n = citeOrder.length - 1;
			}
			return "<a href=\"#ref-" + (n + 1) + "\" title=\"" + esc(hf.sources[id].cite) + "\">" + (n + 1) + "</a>";
		});
		return " <sup class=\"c\">[" + marks.join(", ") + "]</sup>";
	}

	function sourceLine(id) {
		const src = hf.sources[id];
		let line = esc(src.cite);
		if (src.url) {
			line += " <a href=\"" + esc(src.url) + "\">" + esc(src.url) + "</a>";
		} else if (src.find) {
			line += " <span class=\"muted\">Find it: " + esc(src.find) + ".</span>";
		}
		return line;
	}

	function icon(name) {
		return "<img src=\"" + iconPath + name + ".png\" alt=\"\">";
	}

	function evidenceTag(level) {
		const kind = { "Some": "good", "Research-backed": "good", "Limited": "mid", "Extension advice": "mid", "Trade-off": "mid", "Only as a cover crop": "mid", "Little": "no", "Not supported": "no" }[level] || "";
		return "<span class=\"tag " + kind + "\">" + esc(level) + "</span>";
	}

	// ------------------------------------------------------------ bed diagram
	// Rough layout, north edge on top, drawn as SVG so any bed size or keyhole fits. Not to scale per plant.
	function plantRuns(recipe) {
		return recipe.plants.map(function (item) {
			let size;
			if (typeof item.count === "number") {
				const spacingText = item.spacing || "";
				const big = /120 cm/.test(spacingText);
				const mid = /60 cm/.test(spacingText);
				size = item.count * (big ? 4 : (mid ? 2 : 1));
			} else if (/2 rows/.test(item.count)) {
				size = 16;
			} else if (/row/.test(item.count)) {
				size = 8;
			} else {
				size = 2;
			}
			return { name: item.plant, size: size };
		});
	}

	// share out `cells` squares between the plants in the recipe, every plant keeping at least one
	function fillCells(recipe, cells) {
		const runs = plantRuns(recipe);
		const total = runs.reduce(function (sum, run) { return sum + run.size; }, 0) || 1;
		const list = [];
		runs.forEach(function (run) {
			const share = Math.max(1, Math.round(run.size * Math.min(cells, total) / total));
			for (let i = 0; i < share; i++) {
				list.push(run.name);
			}
		});
		while (list.length > cells) {
			const counts = {};
			list.forEach(function (name) { counts[name] = (counts[name] || 0) + 1; });
			const biggest = Object.keys(counts).sort(function (x, y) { return counts[y] - counts[x]; })[0];
			if (counts[biggest] <= 1) {
				break;
			}
			list.splice(list.lastIndexOf(biggest), 1);
		}
		while (list.length < cells) {
			list.push("open");
		}
		return list.slice(0, cells);
	}

	function bedDiagram(recipe, bed) {
		const dims = bedDims(bed);
		if (dims.shape === "keyhole") {
			return keyholeDiagram(recipe, dims.d, bed);
		}
		const cell = 30;
		const cols = Math.min(20, Math.max(1, Math.round(dims.l * 100 / cell)));
		const rows = Math.min(4, Math.max(1, Math.round(dims.w * 100 / cell)));
		const names = fillCells(recipe, cols * rows);
		const width = cols * cell;
		const height = rows * cell;
		let svg = "<svg class=\"bedsvg\" viewBox=\"-4 -4 " + (width + 8) + " " + (height + 8) + "\" role=\"img\" aria-label=\"Rough layout of a " + esc(bedLabel(bed)) + " bed\">"
			+ "<rect class=\"frame\" x=\"-3\" y=\"-3\" width=\"" + (width + 6) + "\" height=\"" + (height + 6) + "\" rx=\"3\"></rect>";
		let previous = "";
		names.forEach(function (name, i) {
			const x = (i % cols) * cell;
			const y = Math.floor(i / cols) * cell;
			svg += "<rect class=\"" + (name === "open" ? "cell open" : "cell") + "\" x=\"" + (x + 1) + "\" y=\"" + (y + 1) + "\" width=\"" + (cell - 2) + "\" height=\"" + (cell - 2) + "\" rx=\"2\"></rect>";
			if (name !== previous) {
				// long names get the small type so they stay inside their square
				const short = name.length > 12 ? name.slice(0, 11) + "…" : name;
				svg += "<text" + (short.length > 7 ? " class=\"long\"" : "") + " x=\"" + (x + cell / 2) + "\" y=\"" + (y + cell / 2 + 2) + "\">" + esc(short) + "</text>";
			}
			previous = name;
		});
		svg += "</svg>";
		return svg + "<div class=\"bed-cap\"><span>North edge</span><span>" + esc(bedLabel(bed)) + "; each square about 30 cm (1 ft)</span></div>";
	}

	// keyhole: ring of soil, compost basket in the middle, notch path on the south side
	function keyholeDiagram(recipe, d, bed) {
		const r = d * 50;
		const pad = 8;
		const size = r * 2 + pad * 2;
		const c = r + pad;
		const basket = planner.keyhole.basket * 50;
		const notch = planner.keyhole.notch * 50;
		const runs = plantRuns(recipe);
		let svg = "<svg class=\"bedsvg\" viewBox=\"0 0 " + size + " " + size + "\" role=\"img\" aria-label=\"Rough layout of a keyhole bed " + esc(d.toFixed(1)) + " m across\">"
			+ "<circle class=\"frame\" cx=\"" + c + "\" cy=\"" + c + "\" r=\"" + (r + 3) + "\"></circle>"
			+ "<circle class=\"cell\" cx=\"" + c + "\" cy=\"" + c + "\" r=\"" + r + "\"></circle>"
			+ "<rect class=\"path\" x=\"" + (c - notch / 2) + "\" y=\"" + c + "\" width=\"" + notch + "\" height=\"" + (r + 6) + "\"></rect>"
			+ "<circle class=\"basket\" cx=\"" + c + "\" cy=\"" + c + "\" r=\"" + (basket + 4) + "\"></circle>"
			+ "<text class=\"small\" x=\"" + c + "\" y=\"" + (c + 2) + "\">compost</text>"
			+ "<text class=\"small\" x=\"" + c + "\" y=\"" + (c + r - 6) + "\">step in</text>";
		// plant names around the ring, leaving the notch (south) clear
		const ringR = (r + basket + 4) / 2 + 4;
		const usable = 360 - 60;
		runs.forEach(function (run, i) {
			const angle = (120 + (i + 0.5) * usable / runs.length) * Math.PI / 180;
			const x = c + ringR * Math.cos(angle);
			const y = c + ringR * Math.sin(angle);
			svg += "<text x=\"" + x.toFixed(1) + "\" y=\"" + (y + 2).toFixed(1) + "\">" + esc(run.name.length > 14 ? run.name.slice(0, 13) + "…" : run.name) + "</text>";
		});
		svg += "</svg>";
		return svg + "<div class=\"bed-cap\"><span>North edge</span><span>" + esc(bedLabel(bed)) + "; notch on the south side</span></div>";
	}

	// ------------------------------------------------------------ cards
	// 2.2: every card is a <details> accordion. Open or closed is remembered per card; on a narrow screen
	// only the summary starts open, on a wide one everything does. Printing opens them all.
	function cardKey(title) {
		return String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "card";
	}

	function cardOpen(key) {
		if (printing) {
			return true;
		}
		if (Object.prototype.hasOwnProperty.call(openCards, key)) {
			return openCards[key];
		}
		return wideScreen || key === "summary";
	}

	function card(title, iconName, body, extraClass, key) {
		const k = key ? cardKey(key) : cardKey(title);
		return "<details class=\"card " + (extraClass || "") + "\" data-card=\"" + esc(k) + "\"" + (cardOpen(k) ? " open" : "") + ">"
			+ "<summary><h2>" + (iconName ? icon(iconName) : "") + "<span>" + esc(title) + "</span></h2></summary>"
			+ "<div class=\"card-body\">" + body + "</div></details>";
	}

	function optionList(region, tier, selected) {
		const groups = {};
		const order = [];
		region.tiers[tier].options.forEach(function (opt) {
			const group = opt.group || "Options";
			if (!groups[group]) {
				groups[group] = [];
				order.push(group);
			}
			groups[group].push(opt);
		});
		const recIds = region.tiers[tier].rec;
		return order.map(function (group) {
			return "<optgroup label=\"" + esc(group) + "\">" + groups[group].map(function (opt) {
				const star = recIds.includes(opt.id) ? " ★" : "";
				return "<option value=\"" + esc(opt.id) + "\"" + (opt.id === selected ? " selected" : "") + ">" + esc(opt.name) + star + "</option>";
			}).join("") + "</optgroup>";
		}).join("");
	}

	function pollinationWarning(region, tier, list, index) {
		const opt = optionById(region, tier, list[index]);
		if (!opt || !opt.needs) {
			return "";
		}
		const partner = list.some(function (id, i) {
			if (i === index || id === opt.id) {
				return false;
			}
			const other = optionById(region, tier, id);
			return other && other.kind === opt.needs;
		});
		return partner ? "" : "<p class=\"warn small\">⚠ Nothing in your picks can pollinate this one: " + esc(opt.pollination || "it needs a partner.") + "</p>";
	}

	// local planting rules (mulberry pollen bans); the place matching the entered ZIP is marked
	function legalNote(regionKey, key) {
		const rules = hf.rules[key];
		const zip = (elZip.value || "").trim();
		const prefix = /^\d{5}$/.test(zip) ? zip.slice(0, 3) : "";
		const places = rules.places.filter(function (place) { return place.region === regionKey; });
		let html = "<div class=\"warn small\"><b>⚠ Check local law before buying.</b> " + esc(rules.intro) + cite(rules.introSrc);
		if (places.length) {
			html += "<ul class=\"do\">" + places.map(function (place) {
				const here = prefix && place.prefixes.includes(prefix);
				return "<li>" + (here ? "<b>Your ZIP looks like it's in " + esc(place.place) + ":</b> " : "<b>" + esc(place.place) + ":</b> ") + esc(place.rule) + cite(place.src) + "</li>";
			}).join("") + "</ul><span class=\"muted\">ZIP codes don't follow city lines exactly, and other cities keep their own lists. Check yours.</span>";
		} else {
			html += " " + esc(rules.fallback);
		}
		return html + "</div>";
	}

	function tierCard(regionKey, tier) {
		const region = hf.regions[regionKey];
		const info = tierInfo[tier];
		const list = picksFor(regionKey)[tier];
		// a tier with no sourced options yet (some northern regions): say so instead of offering empty slots
		if (!region.tiers[tier].options.length) {
			return card(info.title, info.icon, "<p class=\"small muted\">" + esc(region.tiers[tier].note || "Nothing sourced for this region yet.") + cite(region.tiers[tier].noteSrc) + "</p>");
		}
		let countOptions = "";
		for (let n = info.min; n <= tierMax(region, tier); n++) {
			countOptions += "<option value=\"" + n + "\"" + (n === list.length ? " selected" : "") + ">" + n + "</option>";
		}
		let body = "<div class=\"row noprint\"><label class=\"f\">How many<select id=\"count-" + tier + "\" data-count=\"" + tier + "\">" + countOptions + "</select></label>"
			+ "<span class=\"small muted\">★ marks the recommended picks.</span></div>";
		const note = region.tiers[tier].note;
		if (tier === "herbs") {
			body += "<p class=\"small muted\">Some herbs are in the Ground cover list too: count each plant once.</p>";
		}
		if (note && tier === "flowers") {
			body += "<p class=\"small\">" + esc(note) + cite(region.tiers[tier].noteSrc) + "</p>";
		}
		if (!list.length) {
			body += "<p class=\"small muted\">None picked. Set How many above to add some.</p>";
		}
		body += "<ol class=\"slots\">";
		list.forEach(function (id, index) {
			const opt = optionById(region, tier, id);
			body += "<li><label class=\"f\">" + esc(info.word) + " " + (index + 1)
				+ "<select id=\"pick-" + tier + "-" + index + "\" data-tier=\"" + tier + "\" data-slot=\"" + index + "\">" + optionList(region, tier, id) + "</select></label>"
				+ (opt.latin ? "<p class=\"small muted\"><i>" + esc(opt.latin) + "</i></p>" : "")
				+ "<p class=\"small\">" + esc(opt.detail) + cite(opt.src) + "</p>";
			if (opt.helps && opt.helps.length) {
				const words = opt.helps.map(function (code) { return helpWords[code]; }).filter(Boolean);
				body += "<p class=\"small\"><span class=\"tag good\">Helps</span> " + esc(words.join("; ")) + "." + cite(opt.src) + "</p>";
			}
			if (opt.caution) {
				body += "<p class=\"warn small\">⚠ " + esc(opt.caution) + cite(opt.cautionSrc) + "</p>";
			}
			if (opt.pollination) {
				body += "<p class=\"small muted\">Pollination: " + esc(opt.pollination) + "</p>";
			}
			body += pollinationWarning(region, tier, list, index);
			if (opt.legal) {
				body += legalNote(regionKey, opt.legal);
			}
			body += "</li>";
		});
		body += "</ol>";
		if (note && tier !== "flowers") {
			body += "<p class=\"small muted\">" + esc(note) + cite(region.tiers[tier].noteSrc) + "</p>";
		}
		return card(info.title, info.icon, body);
	}

	function numberField(id, label, value, max, data) {
		return "<label class=\"f num\">" + esc(label) + "<input id=\"" + id + "\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"" + max + "\" step=\"1\" value=\"" + value + "\" " + data + "></label>";
	}

	function recipeOptions(region, selected) {
		let html = "";
		["a", "b"].forEach(function (side) {
			const bedData = region.beds[side];
			html += "<optgroup label=\"" + esc(bedData.label) + "\">" + bedData.recipes.map(function (recipe) {
				const id = side + ":" + recipe.id;
				const star = recipe.id === bedData.rec ? " ★" : "";
				return "<option value=\"" + esc(id) + "\"" + (id === selected ? " selected" : "") + ">" + esc(recipe.name) + star + "</option>";
			}).join("") + "</optgroup>";
		});
		html += "<optgroup label=\"For the flock\"><option value=\"flock\"" + (selected === "flock" ? " selected" : "") + ">" + esc(planner.flockBed.name) + "</option></optgroup>";
		return html;
	}

	function sizeOptions(selected) {
		return planner.sizes.map(function (size) {
			return "<option value=\"" + esc(size.id) + "\"" + (size.id === selected ? " selected" : "") + ">" + esc(size.name) + "</option>";
		}).join("");
	}

	// who's eating, what that needs, and the bed list to tweak
	function plannerCard(regionKey) {
		const region = hf.regions[regionKey];
		const h = getHousehold();
		const p = picksFor(regionKey);
		const needs = bedNeeds();
		let body = "<p class=\"small\">Tell Twig who's eating and he'll size the beds. Then mix sizes and keyholes, add or drop beds, and pick each bed's recipe.</p>"
			+ "<div class=\"row noprint\">" + numberField("house-people", "People", h.people, 30, "data-house=\"people\"")
			+ "<label class=\"f\">How much from the garden<select id=\"house-goal\" data-house=\"goal\">"
			+ planner.goals.map(function (goal) {
				return "<option value=\"" + esc(goal.id) + "\"" + (goal.id === h.goal ? " selected" : "") + ">" + esc(goal.name) + "</option>";
			}).join("") + "</select></label></div>"
			+ "<p class=\"small muted\">" + esc(needs.goal.note) + cite(needs.goal.src) + "</p>"
			+ "<div class=\"row noprint\">";
		planner.flock.birds.forEach(function (bird) {
			body += numberField("house-" + bird.id, bird.name, h[bird.id], bird.max, "data-house=\"" + bird.id + "\"");
		});
		body += numberField("house-months", "Months of flock greens", h.months, 12, "data-house=\"months\"") + "</div>";

		// the working, so nobody has to trust a black box
		body += "<h3>What that needs</h3><ul class=\"do small\">"
			+ "<li>People: " + h.people + " × " + areaText(needs.goal.m2) + " = <b>" + areaText(needs.peopleM2) + "</b>" + cite(needs.goal.src) + "</li>";
		const flockBirds = planner.flock.birds.filter(function (bird) { return h[bird.id] > 0; });
		if (flockBirds.length) {
			flockBirds.forEach(function (bird) {
				body += "<li>" + esc(bird.name) + " (" + h[bird.id] + "): " + esc(bird.feedNote) + cite(bird.feedSrc);
				if (bird.warn) {
					body += " " + esc(bird.warn) + cite(bird.warnSrc);
				}
				body += "</li>";
			});
			body += "<li>" + esc(planner.flock.treatNote) + cite(planner.flock.treatSrc) + "</li>"
				+ "<li>" + esc(planner.flock.yieldNote) + cite(planner.flock.yieldSrc) + "</li>"
				+ "<li>Flock greens: " + Math.round(needs.greensG) + " g a day × " + h.months + " months ≈ " + (Math.round(needs.greensKg * 10) / 10) + " kg ÷ "
				+ planner.flock.yieldKgM2 + " kg/m² = <b>" + areaText(needs.flockM2) + "</b></li>";
		}
		const total = needs.peopleM2 + needs.flockM2;
		const built = p.beds.reduce(function (sum, bed) { return sum + bedArea(bed); }, 0);
		body += "</ul><p><span class=\"tag\">Recommended " + esc(areaText(total)) + "</span><span class=\"tag " + (built >= total * 0.95 ? "good" : "mid") + "\">Your beds " + esc(areaText(built)) + "</span></p>";
		if (flockBirds.length) {
			let toxic = esc(planner.flock.toxic);
			const hits = [];
			tierKeys.forEach(function (tier) {
				p[tier].forEach(function (id) {
					const what = planner.flock.toxicPicks[id];
					if (what && !hits.includes(what)) {
						hits.push(what);
					}
				});
			});
			if (hits.length) {
				toxic += " <b>Your picks include " + esc(hits.join(" and ")) + ".</b>";
			}
			body += "<p class=\"warn small\">⚠ " + toxic + cite(planner.flock.toxicSrc) + "</p>";
		}

		// the bed list
		body += "<h3>Your beds</h3><ol class=\"slots beds\">";
		p.beds.forEach(function (bed, i) {
			body += "<li><div class=\"row\"><label class=\"f\">Bed " + (i + 1) + " size<select id=\"bed-size-" + i + "\" data-bedsize=\"" + i + "\">" + sizeOptions(bed.size) + "</select></label>"
				+ "<label class=\"f\">Recipe<select id=\"bed-recipe-" + i + "\" data-bedrecipe=\"" + i + "\">" + recipeOptions(region, bed.recipe) + "</select></label>";
			if (bed.size === "custom") {
				body += "<label class=\"f num\">Width (m)<input id=\"bed-w-" + i + "\" type=\"number\" inputmode=\"decimal\" min=\"0.3\" max=\"" + planner.customMaxWidth + "\" step=\"0.1\" value=\"" + bed.w + "\" data-bedw=\"" + i + "\"></label>"
					+ "<label class=\"f num\">Length (m)<input id=\"bed-l-" + i + "\" type=\"number\" inputmode=\"decimal\" min=\"0.3\" max=\"6\" step=\"0.1\" value=\"" + bed.l + "\" data-bedl=\"" + i + "\"></label>";
			}
			body += "<button type=\"button\" class=\"noprint\" data-removebed=\"" + i + "\" aria-label=\"Remove bed " + (i + 1) + "\">Remove</button></div>"
				+ "<p class=\"small muted\">" + esc(areaText(bedArea(bed))) + " planted</p></li>";
		});
		body += "</ol>";
		if (!p.beds.length) {
			body += "<p class=\"small muted\">No beds yet.</p>";
		}
		body += "<div class=\"row noprint\"><button type=\"button\" id=\"btnAddBed\">Add a bed</button>"
			+ "<button type=\"button\" id=\"btnRecBeds\"><img src=\"img/clock-gear.png\" alt=\"\">Use the recommended beds</button></div>";
		if (p.bedsCustom) {
			body += "<p class=\"small muted\">You've changed the beds by hand, so changing who's eating won't redo them. Use the recommended beds to start over.</p>";
		}
		body += "<p class=\"small muted\">Each recipe is for one season. When a bed's season ends, replant it with a recipe from the other season.</p>"
			+ "<p class=\"small muted\">" + esc(planner.rectRule) + cite(planner.rectRuleSrc) + "</p>";
		if (p.beds.some(function (bed) { return bedDims(bed).shape === "keyhole"; })) {
			body += "<p class=\"small muted\">" + esc(planner.keyhole.about) + cite(planner.keyhole.src) + "</p>";
		}
		return card("Beds: who's eating?", "clock-gear", body, "wide");
	}

	// plant counts are written for a 1.2 × 2.4 m bed; other sizes scale by area
	function scaledCount(item, factor) {
		if (typeof item.count !== "number") {
			return esc(item.count) + (Math.abs(factor - 1) > 0.05 ? " <span class=\"muted small\">(for a 1.2 × 2.4 m bed; about ×" + (Math.round(factor * 10) / 10) + " for this one)</span>" : "");
		}
		return String(Math.max(1, Math.round(item.count * factor)));
	}

	// one card per distinct bed (same size and recipe beds share a card)
	function bedCards(regionKey) {
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		const groups = [];
		p.beds.forEach(function (bed, i) {
			const key = bed.size + "|" + (bed.size === "custom" ? bed.w + "x" + bed.l : "") + "|" + bed.recipe;
			const hit = groups.find(function (group) { return group.key === key; });
			if (hit) {
				hit.numbers.push(i + 1);
			} else {
				groups.push({ key: key, bed: bed, numbers: [i + 1] });
			}
		});
		const recipeArea = planner.recipeBed.w * planner.recipeBed.l;
		return groups.map(function (group) {
			const recipe = recipeById(region, group.bed.recipe);
			const factor = bedArea(group.bed) / recipeArea;
			const title = (group.numbers.length > 1 ? "Beds " + group.numbers.join(", ") : "Bed " + group.numbers[0]) + ": " + recipe.name;
			let body = "<p class=\"small muted\">" + esc(bedLabel(group.bed)) + (group.numbers.length > 1 ? " × " + group.numbers.length : "") + "</p>"
				+ "<p>" + esc(recipe.when) + cite(recipe.src) + "</p>" + bedDiagram(recipe, group.bed) + "<ul class=\"plants\">"
				+ recipe.plants.map(function (item) {
					let line = "<li><b>" + esc(item.plant) + "</b> × " + scaledCount(item, factor);
					if (item.spacing) {
						line += " <span class=\"muted small\">spacing in the row " + esc(item.spacing) + "</span>";
					}
					if (item.note) {
						line += "<br><span class=\"small\">" + esc(item.note) + "</span>";
					}
					return line + "</li>";
				}).join("") + "</ul>";
			if (Math.abs(factor - 1) > 0.05) {
				body += "<p class=\"small muted\">Counts scaled from the 1.2 × 2.4 m (4 × 8 ft) recipe by planted area (×" + (Math.round(factor * 100) / 100) + "). Keep each plant's spacing; drop one if it's crowded.</p>";
			}
			if (recipe.warn) {
				body += "<p class=\"warn small\">" + esc(recipe.warn) + "</p>";
			}
			if (region.bedBuild && group.bed.recipe !== "flock") {
				body += "<p class=\"small muted\">" + esc(region.bedBuild) + cite(region.bedBuildSrc) + "</p>";
			}
			return card(title, "clock-gear", body);
		}).join("");
	}

	// which medicine plants are in the current picks
	function medicineInPlan(regionKey) {
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		const found = new Set();
		tierKeys.forEach(function (tier) {
			p[tier].forEach(function (id) {
				const opt = optionById(region, tier, id);
				if (opt && opt.med) {
					found.add(opt.med);
				}
				region.medicine.forEach(function (entry) {
					if (entry.from && entry.from.includes(id)) {
						found.add(entry.id);
					}
				});
			});
		});
		p.beds.forEach(function (bed) {
			recipeById(region, bed.recipe).plants.forEach(function (item) {
				if (item.med) {
					found.add(item.med);
				}
			});
		});
		return found;
	}

	function summaryCard(regionKey, zone) {
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		const names = function (tier) {
			return p[tier].length ? p[tier].map(function (id) { return esc(optionById(region, tier, id).name); }).join(", ") : "none";
		};
		const bedCount = p.beds.length;
		const bedTotal = p.beds.reduce(function (sum, bed) { return sum + bedArea(bed); }, 0);
		const meds = medicineInPlan(regionKey);
		let body = "<p>" + esc(region.summary) + cite(region.src) + "</p>"
			+ "<p><span class=\"tag\">Zones " + esc(region.zones) + "</span>" + (zone ? "<span class=\"tag good\">Your zone " + esc(zone) + "</span>" : "") + "</p>"
			+ "<p class=\"muted small\">" + esc(region.where) + "</p>"
			+ "<h3>Your small food forest</h3><div class=\"tbl\"><table>"
			+ "<tr><th>Trees (" + p.trees.length + ")</th><td>" + names("trees") + "</td></tr>"
			+ "<tr><th>Mid cover (" + p.mid.length + ")</th><td>" + names("mid") + "</td></tr>"
			+ "<tr><th>Ground cover (" + p.ground.length + ")</th><td>" + names("ground") + "</td></tr>"
			+ "<tr><th>Herbs and spices (" + p.herbs.length + ")</th><td>" + names("herbs") + "</td></tr>"
			+ "<tr><th>Pretty helpers (" + p.flowers.length + ")</th><td>" + names("flowers") + "</td></tr>"
			+ "<tr><th>Beds (" + bedCount + ")</th><td>" + esc(areaText(bedTotal)) + (bedCount ? ": " + p.beds.map(function (bed) { return esc(recipeById(region, bed.recipe).name); }).join(", ") : "") + "</td></tr>"
			+ "<tr><th>Medicine plants</th><td>" + (meds.size ? Array.from(meds).map(function (id) { return esc(hf.medicine[id].name); }).join(", ") : "none in these picks") + "</td></tr>"
			+ "</table></div>"
			+ "<p class=\"small\">Trees on the north side, shrubs under and between them, ground cover filling the gaps, the pretty helpers along the edges, and the beds on the sunny south side. Check each tree's mature width on the nursery tag before you dig. The 1/8 acre card below sketches one way to lay it out.</p>"
			+ "<div class=\"row noprint\"><button type=\"button\" id=\"btnRec\"><img src=\"img/airship.png\" alt=\"\">Use the recommended forest</button></div>"
			+ (region.places ? "<div class=\"tbl\"><table><tr><th>Where</th><th>Canadian zone</th></tr>"
				+ region.places.map(function (row) {
					return "<tr><td>" + esc(row.place) + "</td><td>" + esc(row.zone) + "</td></tr>";
				}).join("") + "</table></div><p class=\"small muted\">Natural Resources Canada, 1991–2020 map" + cite(region.placesSrc) + "</p>" : "")
			+ "<h3>When</h3><p>" + esc(region.timing) + cite(region.timingSrc) + "</p>";
		if (region.frost) {
			body += "<div class=\"tbl\"><table><tr><th>" + esc(region.frostHead || "Zone") + "</th><th>Average last frost</th><th>Frost-free days</th></tr>"
				+ region.frost.map(function (row) {
					return "<tr><td>" + esc(row.zone) + "</td><td>" + esc(row.last) + "</td><td>" + esc(row.days) + "</td></tr>";
				}).join("") + "</table></div><p class=\"small muted\">" + esc(region.frostNote || "From NMSU Circular 457-B") + cite(region.frostSrc) + "</p>";
		}
		return card(region.name, "spyglass", body, "garden wide", "summary");
	}

	// ------------------------------------------------------------ 1/8 acre layout (2.1)
	// A to-scale sketch of the current picks on layout.js's lot: the forest band in the north, a path,
	// the beds to the south, an herb strip on the south edge and helper strips on the east and west edges.
	// 1 SVG unit = 0.1 m. The lot shape and band depths are drawing choices, and the card says so.
	function svgRect(x, y, w, h, cls) {
		return "<rect class=\"" + cls + "\" x=\"" + x.toFixed(1) + "\" y=\"" + y.toFixed(1) + "\" width=\"" + w.toFixed(1) + "\" height=\"" + h.toFixed(1) + "\"/>";
	}

	function svgText(x, y, text, cls) {
		return "<text class=\"" + (cls || "") + "\" x=\"" + x.toFixed(1) + "\" y=\"" + y.toFixed(1) + "\">" + esc(text) + "</text>";
	}

	function shortName(name, max) {
		return name.length > max ? name.slice(0, max - 1) + "…" : name;
	}

	// spread picked plants along a band: one or two staggered rows
	function svgSpots(region, tier, ids, top, depth, width, radius, cls) {
		const plants = ids.map(function (id) { return optionById(region, tier, id); }).filter(Boolean);
		if (!plants.length) {
			return { svg: "", count: 0 };
		}
		const rowCount = plants.length > 4 ? 2 : 1;
		const perRow = Math.ceil(plants.length / rowCount);
		let svg = "";
		plants.forEach(function (plant, i) {
			const row = Math.floor(i / perRow);
			const inRow = row === rowCount - 1 ? plants.length - perRow * row : perRow;
			const col = i - perRow * row;
			const x = (col + 0.5) * width / inRow + (rowCount > 1 && row === 1 ? width / inRow / 4 : 0);
			const y = top + depth * (rowCount > 1 ? (row === 0 ? 0.28 : 0.72) : 0.5);
			svg += "<circle class=\"" + cls + "\" cx=\"" + x.toFixed(1) + "\" cy=\"" + y.toFixed(1) + "\" r=\"" + radius + "\"/>"
				+ svgText(x, y, shortName(plant.name, 16), "lbl");
		});
		return { svg: svg, count: plants.length };
	}

	function layoutCard(regionKey) {
		if (!layoutData) {
			return "";
		}
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		const lot = layoutData.lot;
		const band = layoutData.bands;
		const unit = 10;
		const width = lot.w * unit;
		const length = lot.l * unit;
		const forest = band.forest * unit;
		const edge = band.edge * unit;
		const path = band.path * unit;
		const bedTop = forest + band.buffer * unit;
		const herbTop = length - band.herbD * unit - path;
		const basins = layoutData.basinRegions.includes(regionKey);

		let svg = "<svg class=\"lotsvg\" viewBox=\"-14 -26 " + (width + 28) + " " + (length + 40) + "\" role=\"img\" aria-label=\"Sketch of the food forest on a 1/8 acre lot, north at the top\">"
			+ svgText(-6, -14, "N ↑", "compass")
			+ svgText(width / 2, -6, "North: " + lot.wName + " wide", "dim")
			+ svgRect(0, 0, width, length, "lot")
			+ svgRect(0, 0, width, forest, "forest");

		// canopy in the north of the band, mid cover south of it; ground cover fills under both
		const treeSpots = svgSpots(region, "trees", p.trees, 0, forest * 0.62, width, 17, "tree");
		if (basins && treeSpots.count) {
			svg += treeSpots.svg.replace(/<circle class="tree" cx="([\d.]+)" cy="([\d.]+)" r="17"\/>/g, function (match, cx, cy) {
				return "<circle class=\"basin\" cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"24\"/>" + match;
			});
		} else {
			svg += treeSpots.svg;
		}
		svg += svgSpots(region, "mid", p.mid, forest * 0.62, forest * 0.38, width, 8, "shrub").svg
			+ svgText(width - 4, forest - 4, "Ground cover under and between: " + p.ground.length + " picked", "note end");

		// the gap and path between the forest and the beds
		svg += svgRect(0, forest, width, bedTop - forest, "walk") + svgText(width / 2, forest + (bedTop - forest) / 2, "Path", "lbl");

		// helper strips on the east and west edges of the bed area
		svg += svgRect(0, bedTop, edge, length - bedTop, "helpers") + svgRect(width - edge, bedTop, edge, length - bedTop, "helpers");
		if (p.flowers.length) {
			const mid = (bedTop + length) / 2;
			svg += "<text class=\"lbl side\" transform=\"translate(" + (edge / 2).toFixed(1) + " " + mid.toFixed(1) + ") rotate(-90)\">Pretty helpers</text>"
				+ "<text class=\"lbl side\" transform=\"translate(" + (width - edge / 2).toFixed(1) + " " + mid.toFixed(1) + ") rotate(90)\">Pretty helpers</text>";
		}

		// herb strip on the south edge
		const herbW = band.herbW * unit;
		const herbD = band.herbD * unit;
		const herbX = (width - herbW) / 2;
		svg += svgRect(herbX, herbTop + path / 2, herbW, herbD, "herbstrip")
			+ svgText(width / 2, herbTop + path / 2 + herbD / 2, "Herb strip" + (p.herbs && p.herbs.length ? ": " + p.herbs.length + " herbs" : ""), "lbl");

		// beds, long side east to west, packed in rows with paths between
		const left = edge + path;
		const right = width - edge - path;
		let x = left;
		let y = bedTop + path;
		let rowDepth = 0;
		let placed = 0;
		let footprint = 0;
		p.beds.forEach(function (bed) {
			const dims = bedDims(bed);
			const across = (dims.shape === "keyhole" ? dims.d : Math.max(dims.w, dims.l)) * unit;
			const deep = (dims.shape === "keyhole" ? dims.d : Math.min(dims.w, dims.l)) * unit;
			if (x + across > right && x > left) {
				x = left;
				y += rowDepth + path;
				rowDepth = 0;
			}
			if (y + deep > herbTop || x + across > right) {
				return;
			}
			const name = recipeById(region, bed.recipe).name;
			if (dims.shape === "keyhole") {
				svg += "<circle class=\"bed\" cx=\"" + (x + across / 2).toFixed(1) + "\" cy=\"" + (y + deep / 2).toFixed(1) + "\" r=\"" + (across / 2).toFixed(1) + "\"/>";
			} else {
				svg += svgRect(x, y, across, deep, "bed");
			}
			svg += svgText(x + across / 2, y + deep / 2, shortName(name, Math.max(4, Math.floor(across / 3.2))), "lbl small");
			x += across + path;
			rowDepth = Math.max(rowDepth, deep);
			placed += 1;
			footprint += across * deep / (unit * unit);
		});
		svg += svgText(width / 2, length + 9, "South", "dim") + "</svg>";

		const lotArea = lot.w * lot.l;
		const forestArea = lot.w * band.forest;
		const helperArea = 2 * band.edge * (lot.l - band.forest - band.buffer);
		const herbArea = band.herbW * band.herbD;
		const pathArea = Math.max(0, lotArea - forestArea - helperArea - herbArea - footprint);
		let body = "<p>One way to fit your picks on an average 1/8 acre (" + esc(areaText(lotArea)) + "), drawn " + esc(lot.name) + " with north at the top. "
			+ "Circles mark where each plant goes, not how wide it gets.</p>"
			+ svg
			+ "<div class=\"tbl\"><table>"
			+ "<tr><th>Forest band: trees, mid cover, ground cover</th><td>" + esc(areaText(forestArea)) + "</td></tr>"
			+ "<tr><th>Pretty helper strips, east and west</th><td>" + esc(areaText(helperArea)) + "</td></tr>"
			+ "<tr><th>Herb strip</th><td>" + esc(areaText(herbArea)) + "</td></tr>"
			+ "<tr><th>Your beds (" + placed + " of " + p.beds.length + " drawn)</th><td>" + esc(areaText(footprint)) + "</td></tr>"
			+ "<tr><th>Paths and open ground</th><td>" + esc(areaText(pathArea)) + "</td></tr>"
			+ "</table></div>";
		if (placed < p.beds.length) {
			body += "<p class=\"warn small\">⚠ " + (p.beds.length - placed) + " of your beds don't fit in the sketch's bed area. Fewer or smaller beds, or a deeper lot, will fit them.</p>";
		}
		body += "<p class=\"small muted\">The lot shape, the 13 m (43 ft) forest band, the 1 m (3 ft) edge strips and the 0.9 m (3 ft) paths are drawing choices, not rules: move things to fit your yard.</p>"
			+ "<h3>Why it's laid out this way</h3><ul class=\"do\">"
			+ layoutData.rules.map(function (rule) { return "<li>" + esc(rule.text) + cite(rule.src) + "</li>"; }).join("")
			+ "</ul>";
		const water = basins ? layoutData.water.basin : layoutData.water.other;
		body += "<h3>Water</h3><p class=\"small\">" + esc(water.text) + cite(water.src) + (basins ? " The dashed rings in the sketch are those basins." : "") + "</p>"
			+ "<h3>How far apart</h3><p class=\"small\">Oklahoma State's home fruit table, as a guide for laying out the trees and berries" + cite(layoutData.spacing.src) + ":</p>"
			+ "<div class=\"tbl\"><table><tr><th>Fruit</th><th>Spacing</th></tr>"
			+ layoutData.spacing.rows.map(function (row) { return "<tr><td>" + esc(row[0]) + "</td><td>" + esc(row[1]) + "</td></tr>"; }).join("")
			+ "</table></div>";
		return card("Lay it out: 1/8 acre", "sky-ship", body, "wide");
	}

	// ------------------------------------------------------------ regional gardens (2.2)
	const tierShort = { trees: "Canopy", mid: "Mid cover", ground: "Ground cover", herbs: "Herbs and spices", flowers: "Pretty helpers" };

	// a native or exotic entry, resolved to the tier option it lives in (null if the data doesn't match)
	function regionalPlant(region, item) {
		if (item.ref) {
			const parts = String(item.ref).split(":");
			if (parts.length !== 2 || !tierInfo[parts[0]] || !region.tiers[parts[0]]) {
				return null;
			}
			const opt = optionById(region, parts[0], parts[1]);
			return opt ? { tier: parts[0], opt: opt, detail: opt.detail, src: opt.src, note: item.note, noteSrc: item.noteSrc, trick: item.trick, trickSrc: item.trickSrc } : null;
		}
		if (!tierInfo[item.tier] || !region.tiers[item.tier]) {
			return null;
		}
		const opt = optionById(region, item.tier, item.id);
		return opt ? { tier: item.tier, opt: opt, detail: item.detail, src: item.src, trick: item.trick, trickSrc: item.src } : null;
	}

	function regionalList(regionKey, items) {
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		return "<ul class=\"plants\">" + items.map(function (item) {
			const hit = regionalPlant(region, item);
			if (!hit) {
				return "";
			}
			const picked = p[hit.tier].includes(hit.opt.id);
			let line = "<li><b>" + esc(hit.opt.name) + "</b>" + (hit.opt.latin ? " <i class=\"muted small\">" + esc(hit.opt.latin) + "</i>" : "") + cite(hit.src)
				+ "<br>" + (picked ? "<span class=\"tag good\">In your plan</span>" : "<span class=\"tag\">" + esc(tierShort[hit.tier]) + " list</span>")
				+ "<br><span class=\"small\">" + esc(hit.detail) + "</span>";
			if (hit.note) {
				line += "<br><span class=\"small\">" + esc(hit.note) + cite(hit.noteSrc) + "</span>";
			}
			if (hit.trick) {
				line += "<p class=\"small\"><span class=\"tag mid\">The trick</span> " + esc(hit.trick) + cite(hit.trickSrc) + "</p>";
			}
			if (hit.opt.caution) {
				line += "<p class=\"warn small\">⚠ " + esc(hit.opt.caution) + cite(hit.opt.cautionSrc) + "</p>";
			}
			if (!picked) {
				if (p[hit.tier].length < tierMax(region, hit.tier)) {
					line += "<div class=\"noprint\"><button type=\"button\" class=\"small\" data-addpick=\"" + esc(hit.tier + ":" + hit.opt.id) + "\">Add to my " + esc(tierShort[hit.tier].toLowerCase()) + "</button></div>";
				} else {
					line += "<p class=\"small muted noprint\">That list is full: swap it into a slot in the " + esc(tierShort[hit.tier]) + " card.</p>";
				}
			}
			return line + "</li>";
		}).join("") + "</ul>";
	}

	function regionalCards(regionKey) {
		const region = hf.regions[regionKey];
		const entry = regionalData && regionalData.regions ? regionalData.regions[regionKey] : null;
		if (!entry) {
			return "";
		}
		let styles = "<p class=\"small muted\">Ways to build the garden itself that fit this region's weather. Mix and match.</p><ul class=\"plants\">";
		if (region.bedBuild) {
			styles += "<li><span class=\"tag good\">Made for here</span><br><span class=\"small\">" + esc(region.bedBuild) + cite(region.bedBuildSrc) + "</span></li>";
		}
		styles += (entry.styles || []).filter(function (id) { return regionalData.styles[id]; }).map(function (id) {
			const style = regionalData.styles[id];
			return "<li><b>" + esc(style.name) + "</b>" + cite(style.src) + "<br><span class=\"small\">" + esc(style.detail) + "</span></li>";
		}).join("") + "</ul>";
		let html = card("Garden styles for this region", "orrery", styles);

		const natives = (entry.natives || []).filter(function (item) { return regionalPlant(region, item); });
		html += card("Native food plants", "mech-heart", natives.length
			? "<p class=\"small muted\">Food plants that grow wild here. They're in the dropdowns above too.</p>" + regionalList(regionKey, natives)
			: "<p class=\"small muted\">" + esc(regionalData.missingNatives) + "</p>");

		const exotics = (entry.exotics || []).filter(function (item) { return regionalPlant(region, item); });
		html += card("Exotic but possible", "airship", exotics.length
			? "<p class=\"small muted\">Stretch picks: plants at the edge of what this region can do, and the trick that gets them there. Expect some losses.</p>" + regionalList(regionKey, exotics)
			: "<p class=\"small muted\">" + esc(regionalData.missingExotics) + "</p>");
		html += themeCard(regionKey);
		return html;
	}

	// 2.3: which theme beds work here, and a button to add one to the bed list
	function themeCard(regionKey) {
		const region = hf.regions[regionKey];
		const list = themeInfo[regionKey] || [];
		if (!list.length) {
			return "";
		}
		const p = picksFor(regionKey);
		const tags = {
			ready: "<span class=\"tag good\">Grows here: already a bed</span>",
			good: "<span class=\"tag good\">Grows here</span>",
			cover: "<span class=\"tag mid\">Needs a head start</span>",
			missing: "<span class=\"tag\">No sourced bed yet</span>"
		};
		let body = "<p class=\"small muted\">Beds built around a dish. Each one is made from plants this region's own guides list, planted on their dates; where those guides don't cover a theme's main crop, it says so instead of guessing.</p><ul class=\"plants themes\">";
		list.forEach(function (info) {
			const theme = info.theme;
			body += "<li><b>" + esc(theme.name) + "</b> " + tags[info.status] + "<br><span class=\"small\">" + esc(theme.blurb) + (theme.blurbSrc ? cite(theme.blurbSrc) : "") + "</span>";
			if (info.status === "missing") {
				body += "<br><span class=\"small muted\">The guides behind this region's beds don't cover " + esc(info.missing.join(" or ")) + " yet, so there's no ready-made " + esc(theme.name) + " bed here. Better a blank than a guess.</span></li>";
				return;
			}
			const recipe = info.recipe;
			const label = region.beds[info.side].label;
			if (info.status === "ready") {
				body += "<br><span class=\"small\">This region's " + esc(label) + " list already has one: <b>" + esc(recipe.name) + "</b>.</span>";
			} else if (info.status === "cover") {
				body += "<br><span class=\"small\">Doable with the same head start as this region's " + esc(label.replace(/^Bed [AB]: /, "")) + " bed. It joins the " + esc(label) + " list.</span>";
			} else {
				body += "<br><span class=\"small\">It joins the " + esc(label) + " list.</span>";
			}
			if (info.note) {
				body += "<br><span class=\"small\"><span class=\"tag mid\">Check first</span> " + esc(info.note.note) + cite(info.note.src) + "</span>";
			}
			body += "<br><span class=\"small\">In the bed: " + esc(recipe.plants.map(function (item) { return item.plant; }).join(", ")) + "." + cite(recipe.src) + "</span>";
			const value = info.side + ":" + recipe.id;
			const used = p.beds.some(function (bed) { return bed.recipe === value; });
			body += "<div class=\"noprint\"><button type=\"button\" class=\"small\" data-addbed=\"" + esc(value) + "\"" + (p.beds.length >= maxBeds ? " disabled" : "") + ">" + (used ? "Add another bed of this" : "Add a bed of this") + "</button></div></li>";
		});
		body += "</ul>";
		return card("Theme beds: salsa, Three Sisters and more", "clock-gear", body, "", "Theme beds");
	}

	function drawPlan(regionKey, zone) {
		const region = hf.regions[regionKey];
		citeOrder = [];
		let html = "<div class=\"accbar noprint wide\"><button type=\"button\" id=\"btnOpenAll\">Open all</button><button type=\"button\" id=\"btnCloseAll\">Close all</button><span class=\"small muted\">Tap a heading to open or close its card.</span></div>";
		html += summaryCard(regionKey, zone);
		html += tierCard(regionKey, "trees");
		html += tierCard(regionKey, "mid");
		html += tierCard(regionKey, "ground");
		html += tierCard(regionKey, "herbs");
		html += tierCard(regionKey, "flowers");
		html += plannerCard(regionKey);
		html += bedCards(regionKey);
		html += layoutCard(regionKey);
		html += regionalCards(regionKey);

		// pests and companions
		let pests = "";
		region.pests.forEach(function (pest) {
			pests += "<h3>" + esc(pest.pest) + cite(pest.src) + "</h3><p class=\"small\">" + esc(pest.what) + "</p><ul class=\"do\">"
				+ pest.do.map(function (step) { return "<li>" + esc(step) + "</li>"; }).join("") + "</ul>";
		});
		html += card("Pests in this region", "beetle", pests);

		let companions = "<ul class=\"plants\">" + region.companions.map(function (pair) {
			return "<li>" + evidenceTag(pair.evidence) + " <b>" + esc(pair.pair) + "</b>" + cite(pair.src) + "<br><span class=\"small\">" + esc(pair.effect) + "</span></li>";
		}).join("") + "</ul>";
		html += card("Companion planting that holds up", "goggles", companions);

		// medicine: plants in the picks first, then the rest that grow here
		const inPlan = medicineInPlan(regionKey);
		const entries = region.medicine.slice().sort(function (x, y) {
			return (inPlan.has(y.id) ? 1 : 0) - (inPlan.has(x.id) ? 1 : 0);
		});
		let medicine = "<div class=\"warn\">⚠ This is what the research says, not medical advice, and there are no doses here on purpose. Pregnant, nursing, on any medicine, or heading into surgery: ask a doctor or pharmacist first. Be sure of the plant's identity before using any of it.</div>";
		if (!entries.length) {
			medicine += "<p class=\"small\">No medicine plant here has a growing source for this region yet.</p>";
		}
		entries.forEach(function (entry) {
			const plant = hf.medicine[entry.id];
			const status = inPlan.has(entry.id) ? "<span class=\"tag good\">In your plan</span>" : "<span class=\"tag\">Grows here, not in your picks</span>";
			medicine += "<h3>" + esc(plant.name) + " <span class=\"muted small\"><i>" + esc(plant.latin) + "</i>, " + esc(plant.part) + "</span>" + cite(plant.src) + "</h3>"
				+ "<p>" + status + "</p><p class=\"small\">Growing: " + esc(entry.grow) + cite(entry.src) + "</p><ul class=\"do\">"
				+ plant.uses.map(function (use) {
					return "<li>" + evidenceTag(use.evidence) + " " + esc(use.use) + ". <span class=\"muted\">" + esc(use.note) + "</span></li>";
				}).join("") + "</ul><p class=\"small\"><b>Cautions:</b> " + plant.cautions.map(esc).join(" ") + "</p>";
			if (plant.note) {
				medicine += "<p class=\"small muted\">" + esc(plant.note) + "</p>";
			}
		});
		medicine += "<p class=\"small muted\">Evidence tags: <b>Some</b> means a few decent human trials; <b>Limited</b> means small or mixed studies; <b>Little</b> means traditional use with little or no research support, or research that found no effect.</p>";
		html += card("Medicine cabinet", "syringe", medicine, "wide");

		// sources for this plan: only what the current picks cite
		let refs = "<p class=\"small muted\">" + citeOrder.length + " sources back this plan as picked. Change a pick and this list follows.</p><ol class=\"bib\">"
			+ citeOrder.map(function (id, i) {
				return "<li id=\"ref-" + (i + 1) + "\">" + sourceLine(id) + "</li>";
			}).join("") + "</ol>";
		html += card("Sources for this plan", "pocket-watch", refs, "wide");

		// keep focus on the control the reader just changed
		const focusId = document.activeElement && document.activeElement.id;
		elPlan.innerHTML = html;
		elPlan.hidden = false;
		if (focusId && document.getElementById(focusId)) {
			document.getElementById(focusId).focus();
		}
	}

	function drawBibliography() {
		const ids = Object.keys(hf.sources).sort(function (a, b) {
			return hf.sources[a].cite.localeCompare(hf.sources[b].cite);
		});
		elBib.querySelector("ol").innerHTML = ids.map(function (id) {
			return "<li>" + sourceLine(id) + "</li>";
		}).join("");
	}

	// ------------------------------------------------------------ plan controls
	function planChanged(event) {
		const target = event.target;
		const regionKey = elRegion.value;
		if (!regionKey || !hf.regions[regionKey]) {
			return;
		}
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		const d = target.dataset;
		if (d.tier) {
			const tier = d.tier;
			const slot = wholeNumber(d.slot, 0, tierInfo[tier] ? tierInfo[tier].max - 1 : 0, -1);
			if (!tierInfo[tier] || slot < 0 || slot >= p[tier].length || !optionById(region, tier, target.value)) {
				return;
			}
			p[tier][slot] = target.value;
		} else if (d.count) {
			const tier = d.count;
			if (!tierInfo[tier]) {
				return;
			}
			const want = wholeNumber(target.value, tierInfo[tier].min, tierMax(region, tier), p[tier].length);
			while (p[tier].length < want) {
				p[tier].push(nextOption(region, tier, p[tier]));
			}
			p[tier].length = want;
		} else if (d.house) {
			const h = getHousehold();
			if (d.house === "goal") {
				if (!goalById(target.value)) {
					return;
				}
				h.goal = target.value;
			} else if (d.house === "people") {
				h.people = wholeNumber(target.value, 0, 30, h.people);
			} else if (d.house === "months") {
				h.months = wholeNumber(target.value, 1, 12, h.months);
			} else {
				const bird = planner.flock.birds.find(function (item) { return item.id === d.house; });
				if (!bird) {
					return;
				}
				h[bird.id] = wholeNumber(target.value, 0, bird.max, h[bird.id]);
			}
			storeHousehold();
			// redo every region's beds that haven't been tweaked by hand
			Object.keys(picks).forEach(function (key) {
				if (!picks[key].bedsCustom) {
					picks[key].beds = recommendBeds(key);
					storePicks(key);
				}
			});
		} else if (d.bedsize || d.bedrecipe || d.bedw || d.bedl) {
			const index = wholeNumber(d.bedsize || d.bedrecipe || d.bedw || d.bedl, 0, maxBeds - 1, -1);
			const bed = p.beds[index];
			if (!bed) {
				return;
			}
			const next = { size: bed.size, recipe: bed.recipe, w: bed.w, l: bed.l };
			if (d.bedsize) {
				next.size = target.value;
				if (next.size === "custom" && bed.size !== "custom") {
					const dims = bedDims(bed);
					next.w = dims.shape === "rect" ? dims.w : 1.2;
					next.l = dims.shape === "rect" ? dims.l : 2.4;
				}
			} else if (d.bedrecipe) {
				next.recipe = target.value;
			} else if (d.bedw) {
				next.w = target.value;
			} else {
				next.l = target.value;
			}
			const clean = cleanBed(region, next);
			if (!clean) {
				return;
			}
			p.beds[index] = clean;
			p.bedsCustom = true;
		} else {
			return;
		}
		storePicks(regionKey);
		drawPlan(regionKey, elZone.value);
	}

	function planClicked(event) {
		const regionKey = elRegion.value;
		if (!regionKey || !hf.regions[regionKey]) {
			return;
		}
		const region = hf.regions[regionKey];
		const p = picksFor(regionKey);
		if (event.target.closest("#btnOpenAll") || event.target.closest("#btnCloseAll")) {
			const open = Boolean(event.target.closest("#btnOpenAll"));
			elPlan.querySelectorAll("details.card").forEach(function (box) {
				box.open = open;
			});
			return;
		}
		const add = event.target.closest("[data-addpick]");
		if (add) {
			const parts = String(add.dataset.addpick).split(":");
			const tier = parts[0];
			if (parts.length !== 2 || !tierInfo[tier] || !optionById(region, tier, parts[1]) || p[tier].includes(parts[1]) || p[tier].length >= tierMax(region, tier)) {
				return;
			}
			p[tier].push(parts[1]);
		} else if (event.target.closest("[data-addbed]")) {
			const value = String(event.target.closest("[data-addbed]").dataset.addbed);
			if (p.beds.length >= maxBeds || !recipeValid(region, value)) {
				return;
			}
			const last = p.beds[p.beds.length - 1];
			p.beds.push(last && last.recipe !== "flock" ? { size: last.size, recipe: value, w: last.w, l: last.l } : { size: "r1224", recipe: value });
			p.bedsCustom = true;
		} else if (event.target.closest("#btnRec")) {
			Object.assign(p, freshTiers(region));
		} else if (event.target.closest("#btnRecBeds")) {
			p.beds = recommendBeds(regionKey);
			p.bedsCustom = false;
		} else if (event.target.closest("#btnAddBed")) {
			if (p.beds.length >= maxBeds) {
				return;
			}
			const last = p.beds[p.beds.length - 1];
			p.beds.push(last ? { size: last.size, recipe: last.recipe, w: last.w, l: last.l } : { size: "r1224", recipe: "a:" + region.beds.a.rec });
			p.bedsCustom = true;
		} else {
			const remove = event.target.closest("[data-removebed]");
			if (!remove) {
				return;
			}
			const index = wholeNumber(remove.dataset.removebed, 0, maxBeds - 1, -1);
			if (index < 0 || index >= p.beds.length) {
				return;
			}
			p.beds.splice(index, 1);
			p.bedsCustom = true;
		}
		storePicks(regionKey);
		drawPlan(regionKey, elZone.value);
	}

	// ------------------------------------------------------------ finder
	function setFound(text) {
		elFound.textContent = text;
	}

	function lookUpPostal(code) {
		const fsa = code.slice(0, 3);
		// only the first three characters are kept or shown
		elZip.value = fsa;
		saveChoice("zip", fsa);
		const info = canadaArea(fsa);
		if (!info) {
			canadaZone = "";
			setFound("Canadian postal code " + fsa + ". That postal area isn't in the table" + (fsaTable ? "" : " (fsas.js isn't installed)") + ": pick the region by hand. Natural Resources Canada's Plant Hardiness Zone by Municipality lists your zone on Canada's scale.");
			elRegion.focus();
			return;
		}
		canadaZone = info.zone || "";
		elZone.value = "";
		if (!info.region) {
			setFound(fsa + ": " + info.area + ", Canadian zone " + (info.zone || "not listed") + " (Natural Resources Canada, 1991–2020; Canada's scale, not USDA). Haven Food has no region for this part of Canada yet: pick the closest one by hand.");
			elRegion.focus();
			show();
			return;
		}
		elRegion.value = info.region;
		setFound(fsa + ": " + info.area + ", Canadian zone " + (info.zone || "not listed") + " (Natural Resources Canada, 1991–2020; Canada's scale, not USDA). Region: " + hf.regions[info.region].name + ". Change the region picker if that's off.");
		show();
	}

	function lookUpZip() {
		const postal = cleanPostal(elZip.value);
		if (postalPattern.test(postal)) {
			lookUpPostal(postal);
			return;
		}
		const zip = (elZip.value || "").trim();
		if (!/^\d{5}$/.test(zip)) {
			setFound("A ZIP code is 5 digits. A Canadian postal code looks like M5V 2T6 (the first three are enough).");
			return;
		}
		canadaZone = "";
		const state = stateForZip(zip);
		if (!state) {
			setFound("That ZIP isn't in the 50 states or DC; the territories aren't covered yet. Pick the closest zone and region by hand.");
			return;
		}
		saveChoice("zip", zip);
		const zone = zipTable ? zipTable[zip] : null;
		if (!zone) {
			const why = zipTable ? "That ZIP isn't in the zone table." : "The ZIP zone table isn't installed on this server.";
			setFound(state + ". " + why + " Pick your zone below and the region follows.");
			elZone.focus();
			return;
		}
		elZone.value = zone;
		const region = regionFor(state, zip, zone);
		elRegion.value = region;
		setFound(state + ", zone " + zone + " (2023 USDA map). Region: " + hf.regions[region].name + ". Change either picker if that's off.");
		show();
	}

	function zoneChanged() {
		const zone = elZone.value;
		if (!zone) {
			return;
		}
		// a USDA zone picked by hand replaces the Canadian one
		canadaZone = "";
		if (postalPattern.test(cleanPostal(elZip.value))) {
			// Canadian code: the region stays as found or picked
			show();
			return;
		}
		const zip = (elZip.value || "").trim();
		const state = /^\d{5}$/.test(zip) ? stateForZip(zip) : null;
		elRegion.value = regionFor(state, zip, zone);
		show();
	}

	function show() {
		const region = elRegion.value;
		if (!region) {
			return;
		}
		saveChoice("region", region);
		saveChoice("zone", elZone.value || "");
		drawPlan(region, canadaZone ? canadaZone + " (Canada)" : elZone.value);
	}

	// ------------------------------------------------------------ views and theme
	function view(name) {
		document.getElementById("viewPlan").hidden = name !== "plan";
		elBib.hidden = name !== "bib";
		document.getElementById("btnPlan").classList.toggle("on", name === "plan");
		document.getElementById("btnBib").classList.toggle("on", name === "bib");
	}

	function cycleTheme() {
		const themes = ["", "parchment", "slate"];
		const now = themes.indexOf(document.body.className);
		const next = themes[(now + 1) % themes.length];
		document.body.className = next;
		saveChoice("theme", next);
	}

	// ------------------------------------------------------------ start
	zoneList.forEach(function (zone) {
		const opt = document.createElement("option");
		opt.value = zone;
		opt.textContent = zone;
		elZone.appendChild(opt);
	});
	Object.keys(hf.regions).forEach(function (key) {
		const opt = document.createElement("option");
		opt.value = key;
		opt.textContent = hf.regions[key].name + " (" + hf.regions[key].zones + ")";
		elRegion.appendChild(opt);
	});

	document.getElementById("btnZip").addEventListener("click", lookUpZip);
	elZip.addEventListener("keydown", function (event) {
		if (event.key === "Enter") {
			lookUpZip();
		}
	});
	elZone.addEventListener("change", zoneChanged);
	elRegion.addEventListener("change", show);
	elPlan.addEventListener("change", planChanged);
	elPlan.addEventListener("click", planClicked);
	openCards = loadOpenCards();
	// toggle doesn't bubble, so listen in the capture phase
	elPlan.addEventListener("toggle", function (event) {
		const box = event.target;
		if (printing || !box.dataset || !box.dataset.card || !/^[a-z0-9-]{1,80}$/.test(box.dataset.card)) {
			return;
		}
		openCards[box.dataset.card] = box.open;
		const keys = Object.keys(openCards);
		if (keys.length > 200) {
			delete openCards[keys[0]];
		}
		saveChoice("openCards", JSON.stringify(openCards));
	}, true);
	window.addEventListener("beforeprint", function () {
		printing = true;
		elPlan.querySelectorAll("details.card").forEach(function (box) {
			box.open = true;
		});
	});
	window.addEventListener("afterprint", function () {
		printing = false;
		if (elRegion.value && hf.regions[elRegion.value]) {
			show();
		}
	});
	document.getElementById("btnPlan").addEventListener("click", function () { view("plan"); });
	document.getElementById("btnBib").addEventListener("click", function () { view("bib"); });
	document.getElementById("btnTheme").addEventListener("click", cycleTheme);
	document.getElementById("btnPrint").addEventListener("click", function () { window.print(); });

	document.getElementById("zipStatus").textContent = zipTable
		? "ZIP table loaded (" + Object.keys(zipTable).length.toLocaleString() + " ZIP codes)." + (fsaTable ? " Canadian postal table loaded (" + Object.keys(fsaTable).length.toLocaleString() + " postal areas)." : "")
		: "ZIP table not installed: ZIP finds the state, then pick a zone." + (fsaTable ? " Canadian postal table loaded (" + Object.keys(fsaTable).length.toLocaleString() + " postal areas)." : "");
	document.getElementById("checked").textContent = hf.checked;

	drawBibliography();
	const savedTheme = loadChoice("theme");
	if (savedTheme) {
		document.body.className = savedTheme;
	}
	const savedZip = loadChoice("zip");
	if (savedZip) {
		elZip.value = savedZip;
		const savedPostal = cleanPostal(savedZip);
		if (postalPattern.test(savedPostal)) {
			const info = canadaArea(savedPostal.slice(0, 3));
			canadaZone = info ? info.zone || "" : "";
		}
	}
	const savedZone = loadChoice("zone");
	if (savedZone) {
		elZone.value = savedZone;
	}
	const savedRegion = loadChoice("region");
	if (savedRegion && hf.regions[savedRegion]) {
		elRegion.value = savedRegion;
		show();
	}
})();
