// Haven Food herbs and spices (Haven Food 2.1) - Project Haven. Author: kultrshok × Twig
// Adds a "Herbs and spices" tier to each region, plus a one-row-per-herb kitchen bed recipe.
// app.js merges this into window.HF at load: sources join HF.sources, each region gets tiers.herbs,
// and a region with a bed entry gets a "Kitchen herbs" recipe on its bed A list.
// Editing rule: same as data.js. A fact goes in only if the listed source says it. No doses, ever.
// Data checked: November 2026.

window.HF_HERBS = {

	// ---------------------------------------------------------------- sources
	sources: {
		"ua-az2061": {
			cite: "Lesenne, A. Growing Herbs in Tucson (AZ2061). University of Arizona Cooperative Extension, August 2023.",
			url: "https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az2061-2023.pdf"
		},
		"csu-gilpin-herbs": {
			cite: "Fernalld, S. Growing Herbs at High Altitude (table adapted from Fact Sheet 9.335). Gilpin County Extension, Colorado State University, updated February 2026.",
			url: "https://extension.colostate.edu/gilpin/?p=605"
		},
		"ucmg-oc-herbs": {
			cite: "Herbs, Culinary Use and Culture (from the California Master Gardener Handbook). UC Cooperative Extension Master Gardeners of Orange County, UC ANR, revised October 2019.",
			url: "https://ucanr.edu/sites/default/files/2025-07/Use_and_%20Culture_of_%20Culinary_%20Herbs_2507_0.pdf"
		},
		"ctahr-basil": {
			cite: "Basil. Food: Just Grow It! project, CTAHR, University of Hawaiʻi at Mānoa (from Fresh Basil Production Guidelines for Hawaii, Research Extension Series 154, 1994).",
			url: "https://www.ctahr.hawaii.edu/new/FJGI/pdf/BasilNL.pdf"
		},
		"wsu-jefferson-herbs": {
			cite: "Tip Sheet #8: Herbs. WSU Extension Master Gardener Program, Jefferson County, Washington State University.",
			url: "https://extension.wsu.edu/jefferson/mg-home/tip-sheet-7-herbs/"
		},
		"wsu-king-herbs": {
			cite: "Growing Herbs (Tip Sheet #8). WSU Extension Master Gardener Program, King County, Washington State University.",
			url: "https://extension.wsu.edu/king/mg-home/gardening-resources/tip-sheets/tip-sheet-8"
		},
		"msu-mt200003": {
			cite: "Moore-Gough, C. Herbs for Montana Gardens (MontGuide MT200003AG). Montana State University Extension, revised October 2019.",
			url: "https://www.montana.edu/extension/powderriver/documents/vegetablegarden/MT200003AG.pdf"
		},
		"ndsu-h1267": {
			cite: "Smith, R. C. & Garden-Robinson, J. From Garden to Table: Harvesting Herbs for Healthy Eating (H1267). NDSU Extension, 2005, reviewed December 2021.",
			url: "https://www.ndsu.edu/agriculture/extension/publications/garden-table-harvesting-herbs-healthy-eating"
		},
		"okstate-herbs": {
			cite: "Culinary Herbs for Oklahoma Gardens: Culture, Use and Preservation. Oklahoma State University Extension.",
			url: "https://extension.okstate.edu/fact-sheets/culinary-herbs-for-oklahoma-gardens.html"
		},
		"umn-herbs": {
			cite: "A quick guide to herbs (Growing herbs in home gardens). University of Minnesota Extension, reviewed 2026.",
			url: "https://extension.umn.edu/vegetables/growing-herbs"
		},
		"mizzou-g6470": {
			cite: "Growing Herbs at Home (G6470). University of Missouri Extension, reviewed by D. Trinklein, May 2022.",
			url: "https://extension.missouri.edu/g6470"
		},
		"umass-herbs": {
			cite: "Growing Herbs. UMass Extension Home Lawn & Garden fact sheet, University of Massachusetts Amherst.",
			url: "https://www.umass.edu/agriculture-food-environment/home-lawn-garden/fact-sheets/growing-herbs"
		},
		"psu-herbs": {
			cite: "Kagan, C., Kapadia, S. & Marquesen, S. Growing Herbs in the Garden. Penn State Extension, updated April 2026.",
			url: "https://extension.psu.edu/growing-herbs-in-the-garden"
		},
		"umd-herbs": {
			cite: "Care of Herbs and Starting Herbs from Seed. University of Maryland Extension, updated February 2023.",
			url: "https://extension.umd.edu/resource/care-herbs-and-starting-herbs-seed"
		},
		"clemson-hgic1311": {
			cite: "Russ, K., Pertuit, A. & Smith, B. H., revised by Davenport, M. Herbs (HGIC 1311). Home & Garden Information Center, Clemson Cooperative Extension, updated November 2019.",
			url: "https://hgic.clemson.edu/factsheet/herbs/"
		},
		"uf-vh020": {
			cite: "Salinas, M., Park Brown, S. & Stephens, J. M. Herbs and Spices in the Florida Garden (CIR570 / VH020). UF/IFAS Extension, revised December 2021.",
			url: "https://edis.ifas.ufl.edu/publication/VH020"
		},
		"uaf-herbgarden": {
			cite: "An Alaska Herb Garden (FNH-00026). University of Alaska Fairbanks Cooperative Extension Service with the Georgeson Botanical Garden, 2014.",
			find: "uaf.edu/ces publications, search An Alaska Herb Garden (print book)"
		},
		"sk-herbs": {
			cite: "Herbs: an overview. Production. Government of Saskatchewan, Ministry of Agriculture.",
			url: "https://saskatchewan.ca/business/agriculture-natural-resources-and-industry/agribusiness-farmers-and-ranchers/crops-and-irrigation/field-crops/specialty-crops/herbs-and-spices/herbs-an-overview/production"
		}
	},

	// ---------------------------------------------------------------- per region
	// rec: the starred picks. options: { id, name, group, detail, src, caution?, cautionSrc? }.
	// Ids match data.js ids where the plant is the same (parsley keeps the poultry warning; garlic, sage,
	// lavender, chamomile, lemonbalm and peppermint link to the Medicine cabinet when the region lists them).
	// bed: the "Kitchen herbs" recipe for a 1.2 × 2.4 m bed: one 30 × 120 cm (1 × 4 ft) row per herb (Penn State).
	regions: {
		low: {
			note: "Nearly all herbs here like some afternoon shade in summer; 30 to 40% shade cloth works.",
			noteSrc: ["ua-az2061"],
			rec: ["basil", "rosemary", "oregano", "garlicchives", "garlic"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Warm-season annual and a true sun lover. Seed or transplants March 1 to May 15 in Maricopa County.", src: ["ua-az1005", "ua-az2061"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "Annual on the Tucson herb calendar. Its flowers draw green lacewings and other beneficial insects.", src: ["ua-az2061"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual. Its flowers draw beneficial insects.", src: ["ua-az2061"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Annual on the Tucson herb calendar; one of its beginner herbs.", src: ["ua-az2061"] },
				{ id: "savory", name: "Summer savory", group: "Annuals", detail: "Warm-season annual: plant in spring.", src: ["ua-az2061"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial on the Tucson herb calendar.", src: ["ua-az2061"] },
				{ id: "garlicchives", name: "Garlic chives", group: "Perennials", detail: "Perennial; grows great in a pot.", src: ["ua-az2061"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Cool-season perennial: start it in fall.", src: ["ua-az2061"] },
				{ id: "marjoram", name: "Marjoram", group: "Perennials", detail: "Cool-season perennial: start it in fall.", src: ["ua-az2061"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "Cool-season perennial: start it in fall.", src: ["ua-az2061"] },
				{ id: "tarragon", name: "French tarragon", group: "Perennials", detail: "Cool-season perennial: start it in fall.", src: ["ua-az2061"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Cool-season perennial. Keep it in a pot with a saucer under it so it can't spread.", src: ["ua-az2061"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Perennial and a true sun lover. The prostrate form creeps along the ground.", src: ["ua-az2061"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Perennial on the Tucson herb calendar; a beginner herb.", src: ["ua-az2061"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Creeping perennial: place its drip emitters with care.", src: ["ua-az2061"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Perennial; a beginner herb on the Tucson calendar.", src: ["ua-az2061"] },
				{ id: "lemongrass", name: "Lemongrass", group: "Perennials", detail: "Warm-season perennial: set it out in spring.", src: ["ua-az2061"] },
				{ id: "mextarragon", name: "Mexican tarragon", group: "Perennials", detail: "Warm-season perennial: set it out in spring.", src: ["ua-az2061"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Plant cloves October 1 to 15; harvest 5 to 7 months later.", src: ["ua-az1005"] }
			],
			bed: { when: "Cool-season herbs and perennials go in in fall (October to November); warm-season herbs such as basil go in in spring.", src: ["ua-az2061"], plants: ["basil", "chives", "oregano", "parsley", "cilantro", "thyme", "sage", "garlicchives"] }
		},

		high: {
			note: "Herbs in New Mexico do best in neutral or alkaline soils, with drip irrigation and mulch; pests and diseases are rarely serious.",
			noteSrc: ["nmsu-h221"],
			rec: ["basil", "chives", "sage", "oregano", "chile"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Annual to 0.6 m (2 ft). Rich, moist, well-drained soil in full sun; seed germinates best at 24 to 29 °C (75 to 85 °F).", src: ["nmsu-h221"] },
				{ id: "cilantro", name: "Coriander (cilantro)", group: "Annuals", detail: "Annual, 0.3 to 0.9 m (1 to 3 ft). Sandy loam with organic matter; full sun to part shade.", src: ["nmsu-h221"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "0.6 to 0.9 m (2 to 3 ft); full sun, well-drained moist soil. It self-seeds.", src: ["nmsu-h221"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial, 45 cm (1 1/2 ft). Soak the seed first; it germinates in about 25 days at 21 °C (70 °F). Full sun to part shade.", src: ["nmsu-h221"] },
				{ id: "marjoram", name: "Marjoram", group: "Annuals", detail: "Tender perennial usually grown as an annual, 30 cm (1 ft), from seed.", src: ["nmsu-h221"] },
				{ id: "chamomile", name: "German chamomile", group: "Annuals", detail: "Erect annual, 0.6 to 0.9 m (2 to 3 ft), from seed, in full sun.", src: ["nmsu-h221"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial, 30 to 45 cm (12 to 18 in), full sun. Divide clumps every so often; from seed it flowers the second year.", src: ["nmsu-h221"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Perennial with a woody base.", src: ["nmsu-h221"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Hardy perennial, 75 cm (2 1/2 ft), from seed.", src: ["nmsu-h221"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Perennial, 30 to 48 cm (12 to 19 in). Sow indoors and transplant; sandy loam, full sun to part shade.", src: ["nmsu-h221"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Evergreen perennial, 0.6 to 1.5 m (2 to 5 ft). Start it from cuttings or layering; seed is slow.", src: ["nmsu-h221"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Perennial, 0.6 m (2 ft). Fertile, well-drained sandy loam in full to part shade.", src: ["nmsu-h221"] },
				{ id: "lavender", name: "English lavender", group: "Perennials", detail: "Bushy perennial shrub to 0.9 m (3 ft), usually from cuttings. Well-drained sandy loam, full sun.", src: ["nmsu-h221"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "Perennial, 0.6 m (2 ft); full sun to shade.", src: ["nmsu-h221"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Perennial, 0.6 m (2 ft), usually from cuttings. Its roots spread.", src: ["nmsu-h221"] },
				{ id: "fennel", name: "Fennel", group: "Perennials", detail: "Perennial often grown as an annual, 0.9 to 1.2 m (3 to 4 ft); full sun.", src: ["nmsu-h221"] },
				{ id: "chile", name: "Chile", group: "Spices", detail: "Annual, 0.3 to 0.9 m (1 to 3 ft).", src: ["nmsu-h221"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Cool-season, to 0.6 m (2 ft). Rich, well-drained soil; full sun to part shade.", src: ["nmsu-h221"] }
			],
			bed: { when: "Herbs from the New Mexico guide, one row each; plant on the frost dates in the When card.", src: ["nmsu-h221", "nmsu-cr457b"], plants: ["basil", "chives", "parsley", "cilantro", "oregano", "thyme", "sage", "marjoram"] }
		},

		mountain: {
			note: "Above about 2,300 m (7,500 ft) the season is short and cool and water is scarce: most herbs want about six hours of sun after 10 a.m., supplemental water and mulch. Set perennials out as young plants in early summer; sow annuals in early summer, or in a cold frame in fall.",
			noteSrc: ["csu-gilpin-herbs"],
			rec: ["chives", "thyme", "tarragon", "parsley", "mint"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Tender annual for a sunny, sheltered spot, 30 cm (12 in) apart. Needs protection from drying wind; fine in containers.", src: ["csu-gilpin-herbs"] },
				{ id: "chervil", name: "Chervil", group: "Annuals", detail: "Annual for shade or part shade. Sow it where it will grow (it doesn't transplant well); thin to 23 cm (9 in).", src: ["csu-gilpin-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual, 0.6 to 0.9 m (2 to 3 ft), full sun; sow in place and stake at 45 cm (18 in). Needs wind protection and may not set seed at this altitude.", src: ["csu-gilpin-herbs"], caution: "Don't plant it near fennel: the two can cross-pollinate.", cautionSrc: ["csu-gilpin-herbs"] },
				{ id: "fennel", name: "Fennel", group: "Annuals", detail: "Grown as an annual for its leaves; thin to 60 cm (2 ft) in a sunny spot.", src: ["csu-gilpin-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Start seed in a cold frame or window box; sun or part shade, 15 to 20 cm (6 to 8 in) apart. Don't let it flower and it keeps making leaves.", src: ["csu-gilpin-herbs"] },
				{ id: "savory", name: "Summer savory", group: "Annuals", detail: "Annual in sun, thinned to 15 cm (6 in). Use only the young leaves.", src: ["csu-gilpin-herbs"] },
				{ id: "marjoram", name: "Sweet marjoram", group: "Annuals", detail: "Treated as an annual in zones 3 to 4. Shade it until it settles in, then full sun; 20 to 25 cm (8 to 10 in) apart. Bring pots indoors for winter.", src: ["csu-gilpin-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Annuals", detail: "Treated as an annual in zones 3 to 4. Light, well-drained soil in full sun, 30 cm (12 in) apart; shelter it from cold wind.", src: ["csu-gilpin-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Annuals", detail: "Treated as an annual in zones 3 to 4: one plant per pot, brought inside to a bright window for winter. Needs wind protection.", src: ["csu-gilpin-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Native perennial, zone 3. Sunny spot, 13 cm (5 in) apart; cut the flower stalks after bloom and divide clumps every third spring.", src: ["csu-gilpin-herbs"], caution: "Skip garlic chives: they can be invasive.", cautionSrc: ["csu-gilpin-herbs"] },
				{ id: "mint", name: "Mint (peppermint and kin)", group: "Perennials", detail: "Hardy to zone 3; deer avoid it. Plant seedlings in rich, moist soil.", src: ["csu-gilpin-herbs"], caution: "Invasive: cut it back hard as the flowers fade and don't let it set seed.", cautionSrc: ["csu-gilpin-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Perennial to zone 5, full sun; can winter indoors in a sunny window.", src: ["csu-gilpin-herbs"], caution: "Don't use the Western native 'sages' (Artemisia): they taste like turpentine.", cautionSrc: ["csu-gilpin-herbs"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Perennial to zone 4, full sun, 0.9 m (3 ft) apart, from root division. Divide every three years; it can't take wet feet.", src: ["csu-gilpin-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Perennial to zone 4: a small shrub for full sun, 25 cm (10 in) apart. Clip it back each spring.", src: ["csu-gilpin-herbs"] }
			],
			bed: { when: "Set perennials out as young plants in early summer; sow annuals in early summer.", src: ["csu-gilpin-herbs"], plants: ["chives", "thyme", "tarragon", "parsley", "chervil", "sage", "oregano", "basil"] }
		},

		socal: {
			note: "From the California Master Gardener Handbook table. Culinary herbs here want well-drained soil, sun and infrequent deep watering.",
			noteSrc: ["ucmg-oc-herbs"],
			rec: ["basil", "rosemary", "oregano", "chives", "thyme"],
			options: [
				{ id: "basil", name: "Sweet basil", group: "Annuals", detail: "Annual, 50 to 60 cm (20 to 24 in); plant in spring. Pinch the tips and flowers to keep it leafy.", src: ["ucmg-oc-herbs"] },
				{ id: "chervil", name: "Chervil", group: "Annuals", detail: "Annual, 25 cm (10 in). Sow in early spring or fall; partial shade is best.", src: ["ucmg-oc-herbs"] },
				{ id: "cilantro", name: "Coriander (cilantro)", group: "Annuals", detail: "Annual, 60 cm (24 in). Sow in early spring or fall.", src: ["ucmg-oc-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual, 60 to 90 cm (24 to 36 in). Sow in early spring.", src: ["ucmg-oc-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial. Slow to germinate (soak the seed) and wants some shade. Cool-season: plant December to May on the coast and in the interior valleys.", src: ["ucmg-oc-herbs", "ucmg-planting"] },
				{ id: "savory", name: "Summer savory", group: "Annuals", detail: "Annual, 45 cm (18 in). Sow in spring.", src: ["ucmg-oc-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial, 30 cm (12 in), from seed or division. Plant any time; spring is best.", src: ["ucmg-oc-herbs"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Perennial, 60 cm (24 in), for dry, rocky, sunny spots. Divide in spring; take cuttings in spring or late summer.", src: ["ucmg-oc-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Perennial, 60 cm (24 in). Cut back the flowers; good in containers.", src: ["ucmg-oc-herbs"] },
				{ id: "peppermint", name: "Peppermint", group: "Perennials", detail: "Perennial, 90 cm (36 in), from cuttings or division. Cut it before it goes to seed.", src: ["ucmg-oc-herbs"] },
				{ id: "spearmint", name: "Spearmint", group: "Perennials", detail: "Perennial, 45 cm (18 in), from cuttings or division.", src: ["ucmg-oc-herbs"], caution: "Invasive.", cautionSrc: ["ucmg-oc-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Perennial, 0.9 to 1.8 m (3 to 6 ft), from cuttings or seed.", src: ["ucmg-oc-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Perennial, 45 cm (18 in); grows slowly. Renew the planting every 3 to 4 years.", src: ["ucmg-oc-herbs"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Perennial, 60 cm (24 in), from division or root cuttings. Protect it in cold winters.", src: ["ucmg-oc-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Perennial, 20 to 30 cm (8 to 12 in). Restart it from rooted tips in spring every 3 to 4 years.", src: ["ucmg-oc-herbs"] },
				{ id: "saffron", name: "Saffron crocus", group: "Spices", detail: "Perennial, 25 cm (10 in). Plant the bulbs in early fall, 7.5 to 10 cm (3 to 4 in) deep; replant every few years.", src: ["ucmg-oc-herbs"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Cool-season: plant October to December on the coast and in the interior valleys.", src: ["ucmg-planting"] }
			],
			bed: { when: "Sow chervil and coriander in early spring or fall; basil, dill and savory in spring.", src: ["ucmg-oc-herbs"], plants: ["basil", "chives", "parsley", "cilantro", "oregano", "thyme", "sage", "chervil"] }
		},

		hawaii: {
			note: "Only basil has a Hawaiʻi growing source entered so far.",
			noteSrc: ["ctahr-basil"],
			rec: ["basil"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Grows year round in well-drained soil below about 213 m (700 ft); plant May to October higher up. Sow 6 mm (1/4 in) deep, or transplant at about 15 cm (6 in) tall.", src: ["ctahr-basil"] }
			]
		},

		pnw: {
			note: "Most herbs here want sun and fast-draining soil.",
			noteSrc: ["wsu-king-herbs"],
			rec: ["rosemary", "thyme", "chives", "parsley", "oregano"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Annual for a warm, sunny spot. Seedlings started indoors or bought wait until June to go out.", src: ["wsu-king-herbs"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "Annual: sow as soon as frost danger has passed, in sun and well-drained soil.", src: ["wsu-king-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual: sow several times in spring, starting when the ground warms. Full sun, well-drained soil.", src: ["wsu-king-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial usually grown as an annual. Set plants out in April or sow it directly; part shade or full sun.", src: ["wsu-king-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial for sun or light shade, from bulb divisions or seed.", src: ["wsu-king-herbs"] },
				{ id: "marjoram", name: "Marjoram", group: "Perennials", detail: "Oregano's cousin, grown the same way: full sun, good drainage.", src: ["wsu-king-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Perennial: full sun, good drainage.", src: ["wsu-king-herbs"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Perennial for part shade and moist soil.", src: ["wsu-king-herbs"], caution: "Invasive: grow it in a container.", cautionSrc: ["wsu-king-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Evergreen perennial; sun and good drainage are essential.", src: ["wsu-king-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Evergreen perennial for sunny, dry, well-drained soil.", src: ["wsu-king-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Perennial: full sun, good drainage.", src: ["wsu-king-herbs"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Perennial.", src: ["wsu-king-herbs"] }
			],
			bed: { when: "Parsley goes out in April, cilantro once frost danger has passed, basil in June.", src: ["wsu-king-herbs"], plants: ["parsley", "chives", "cilantro", "basil", "oregano", "thyme", "sage", "marjoram"] }
		},

		norcal: {
			note: "From the California Master Gardener Handbook table. Culinary herbs here want well-drained soil, sun and infrequent deep watering.",
			noteSrc: ["ucmg-oc-herbs"],
			rec: ["basil", "rosemary", "oregano", "chives", "thyme"],
			copyFrom: "socal"
		},

		intermountain: {
			note: "Herbs differ in hardiness across Montana; perennials marked marginal need a sheltered spot or winter protection.",
			noteSrc: ["msu-mt200003"],
			rec: ["chives", "parsley", "dill", "basil", "tarragon"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Grown as an annual: start seed in early spring and set plants about 30 cm (1 ft) apart after frost. Does poorly in cool, damp spots.", src: ["msu-mt200003"] },
				{ id: "cilantro", name: "Coriander (cilantro)", group: "Annuals", detail: "Annual. Sow it in place; where seasons are short, start it in pots and transplant in spring. Crowding or dry soil makes it bolt.", src: ["msu-mt200003"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual for full sun: sow in place in early spring (a late-fall sowing gives an earlier crop). It doesn't transplant well and self-seeds.", src: ["msu-mt200003"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial, not winter hardy in much of Montana. Sow outdoors in early spring and thin to 7.5 cm (3 in); full sun or part shade.", src: ["msu-mt200003"] },
				{ id: "caraway", name: "Caraway", group: "Annuals", detail: "Biennial: sow 2.5 cm (1 in) deep in early spring and thin to 30 cm (1 ft). Seeds ripen the second summer; it doesn't transplant well.", src: ["msu-mt200003"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial hardy to zone 3. Divide every 3 to 5 years in fall or early spring.", src: ["msu-mt200003"], caution: "Self-sows and can become invasive.", cautionSrc: ["msu-mt200003"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "Hardy perennial for full or part sun. Sow in fall or once the soil warms in spring, or divide in spring.", src: ["msu-mt200003"] },
				{ id: "lovage", name: "Lovage", group: "Perennials", detail: "Large perennial hardy to zone 3. Start seed indoors; set out after frost, 60 cm (2 ft) apart.", src: ["msu-mt200003"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Cut to the ground after fall frost and mulch; pull the mulch as spring growth starts. Buy certified pest-free plants.", src: ["msu-mt200003"], caution: "Every mint can become invasive.", cautionSrc: ["msu-mt200003"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Perennial: sow in fall, or in spring once the soil reaches 13 °C (55 °F). Give it winter protection, especially facing south or west.", src: ["msu-mt200003"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Perennial, marginally hardy in parts of Montana and hardy in others; full sun, 60 cm (2 ft) apart.", src: ["msu-mt200003"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Perennial from root or crown divisions; protect it over winter in colder spots.", src: ["msu-mt200003"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Perennial, marginally hardy in parts of Montana. Sow indoors and start new plants every 3 to 4 years.", src: ["msu-mt200003"] },
				{ id: "rosemary", name: "Rosemary (in a pot)", group: "Perennials", detail: "Not hardy in much of Montana: grow it in a pot and bring it indoors in fall.", src: ["msu-mt200003"] },
				{ id: "horseradish", name: "Horseradish", group: "Spices", detail: "Perennial from crown division or root cuttings.", src: ["msu-mt200003"], caution: "Grating it stings the eyes and nose: grate it outdoors.", cautionSrc: ["msu-mt200003"] }
			],
			bed: { when: "Sow dill, parsley and caraway in early spring; set basil out after frost.", src: ["msu-mt200003"], plants: ["chives", "parsley", "basil", "cilantro", "oregano", "thyme", "sage", "tarragon"] }
		},

		nplains: {
			note: "Many herbs here are bought as plants.",
			noteSrc: ["ndsu-h1267"],
			rec: ["chives", "basil", "dill", "garlic", "oregano"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Annual, very cold-sensitive: transplant once the soil reaches about 20 °C (68 °F). Planted too early it yields less or dies. Water at the roots, not overhead.", src: ["ndsu-h1267"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "Annual: sow it in place (don't transplant), in full sun with regular water.", src: ["ndsu-h1267"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual that likes cool weather: sow early in spring. It bolts in heat; 'Bouquet' and 'Dukat' are slow to bolt.", src: ["ndsu-h1267"] },
				{ id: "chamomile", name: "German chamomile", group: "Annuals", detail: "Annual that reseeds readily.", src: ["ndsu-h1267"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial grown as an annual.", src: ["ndsu-h1267"] },
				{ id: "anisehyssop", name: "Anise hyssop", group: "Perennials", detail: "Hardy to zone 4. Sow it in place or transplant, in sun; it wilts under hot, dry conditions, so water it.", src: ["ndsu-h1267"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Hardy perennial for full sun, from seed or divisions.", src: ["ndsu-h1267"], caution: "Self-seeds readily: cut the spent flowers.", cautionSrc: ["ndsu-h1267"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Several Greek and Italian types are hardy to zone 4 with winter protection. Transplant after frost to a warm, sunny, well-drained spot.", src: ["ndsu-h1267"] },
				{ id: "tarragon", name: "French tarragon", group: "Perennials", detail: "Hardy to zone 4 with winter protection, from transplants; full sun or part shade.", src: ["ndsu-h1267"], caution: "Russian tarragon is hardier but grows to 1.8 m (6 ft) and spreads by seed.", cautionSrc: ["ndsu-h1267"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Treat it as an annual and be pleasantly surprised if it lives: 'Hidcote' and 'Munstead' are hardiest, none reliably. Full sun, sharp drainage.", src: ["ndsu-h1267"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Perennial, grown here only as an annual.", src: ["ndsu-h1267"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Plant cloves pointed end up, 7.5 cm (3 in) deep, in fall after Columbus Day. Harvest when the leaves yellow, about late August to early September.", src: ["ndsu-h1267"] }
			],
			bed: { when: "Sow dill early in spring; set basil out once the soil is about 20 °C (68 °F); garlic goes in in fall.", src: ["ndsu-h1267"], plants: ["chives", "basil", "parsley", "cilantro", "oregano", "anisehyssop", "tarragon", "garlic"] }
		},

		splains: {
			note: "Dates count from your average last spring frost. Herbs want at least five hours of sun a day.",
			noteSrc: ["okstate-herbs"],
			rec: ["basil", "chives", "rosemary", "thyme", "garlic"],
			options: [
				{ id: "anise", name: "Anise", group: "Annuals", detail: "Seed after the last spring frost; it doesn't transplant well.", src: ["okstate-herbs"] },
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Seed a month after the last spring frost; pinch the tips after 4 to 5 weeks.", src: ["okstate-herbs"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "Seed 2 to 4 weeks before the last spring frost, or early to mid-August for fall; part shade. Bolts in summer heat.", src: ["okstate-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Seed 1 to 2 weeks before the last spring frost, in full sun. Feeds butterfly caterpillars.", src: ["okstate-herbs"] },
				{ id: "fennel", name: "Fennel", group: "Annuals", detail: "Seed after the last spring frost, in full sun. Feeds butterfly caterpillars.", src: ["okstate-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial: seed 3 to 4 weeks before the last spring frost, in part shade. Slow to come up; feeds butterfly caterpillars.", src: ["okstate-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Seed or bulbs 4 to 6 weeks before the last spring frost; divide every 2 to 3 years.", src: ["okstate-herbs"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "Seed or cuttings around the last spring frost, in part shade.", src: ["okstate-herbs"], caution: "Spreads rapidly.", cautionSrc: ["okstate-herbs"] },
				{ id: "mint", name: "Mints", group: "Perennials", detail: "Rhizomes, cuttings or division after the last spring frost, in part shade. Mints that cross can change flavor.", src: ["okstate-herbs"], caution: "Spread rapidly.", cautionSrc: ["okstate-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Cuttings or division after the last spring frost.", src: ["okstate-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "After the last spring frost, in full sun. It may not be winter hardy everywhere; 'Arp' is the most cold hardy.", src: ["okstate-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Seed or cuttings after the last spring frost, in full sun.", src: ["okstate-herbs"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Cuttings or division after the last spring frost, in full sun.", src: ["okstate-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Seed or cuttings after the last spring frost, in full sun.", src: ["okstate-herbs"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Tender perennial: grow it as an annual. Transplants or cuttings after the last spring frost; full sun, well-drained soil.", src: ["okstate-herbs"] },
				{ id: "lemongrass", name: "Lemongrass", group: "Perennials", detail: "Grown as an annual: seed or divisions 6 weeks before the last spring frost, in full sun.", src: ["okstate-herbs"], caution: "Keep it away from pets.", cautionSrc: ["okstate-herbs"] },
				{ id: "cumin", name: "Cumin", group: "Spices", detail: "Annual: seed 4 to 6 weeks before the last spring frost.", src: ["okstate-herbs"] },
				{ id: "ginger", name: "Ginger", group: "Spices", detail: "Tropical perennial: plant rhizomes after the last spring frost, in part shade. A high tunnel stretches the harvest.", src: ["okstate-herbs"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Cloves or bulbils early to mid-October, in full sun.", src: ["okstate-herbs"] }
			],
			bed: { when: "Chives 4 to 6 weeks and parsley 3 to 4 weeks before the last spring frost; cilantro 2 to 4 weeks before; basil a month after.", src: ["okstate-herbs"], plants: ["chives", "parsley", "cilantro", "basil", "oregano", "thyme", "sage", "tarragon"] }
		},

		umidwest: {
			note: "Start seed indoors under lights in late winter, 6 to 8 weeks ahead. Transplant after the last frost once the soil is at least 10 °C (50 °F); cool-season herbs take cooler soil, warm-season ones want about 16 °C (60 °F). Most herbs need six hours of direct sun.",
			noteSrc: ["umn-herbs"],
			rec: ["chives", "parsley", "basil", "thyme", "sage"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Warm-season: transplant once the soil is near 16 °C (60 °F).", src: ["umn-herbs"] },
				{ id: "cilantro", name: "Cilantro (coriander)", group: "Annuals", detail: "Cool-season: tolerates cooler soil at transplant.", src: ["umn-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Cool-season; grown for leaves and seed.", src: ["umn-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Cool-season: tolerates cooler soil at transplant.", src: ["umn-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Cool-season perennial; divide in early spring.", src: ["umn-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Cool-season; creeping thyme can be divided in early spring.", src: ["umn-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Cool-season: tolerates cooler soil at transplant.", src: ["umn-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Warm-season: transplant once the soil is near 16 °C (60 °F).", src: ["umn-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Warm-season: transplant once the soil is near 16 °C (60 °F).", src: ["umn-herbs"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Warm-season: transplant once the soil is near 16 °C (60 °F).", src: ["umn-herbs"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Hardy perennial.", src: ["umn-herbs"], caution: "Hardy mints can spread aggressively.", cautionSrc: ["umn-herbs"] }
			],
			bed: { when: "Transplant after the last frost once the soil is at least 10 °C (50 °F); basil and oregano once it's near 16 °C (60 °F).", src: ["umn-herbs"], plants: ["chives", "parsley", "cilantro", "thyme", "sage", "basil", "oregano", "dill"] }
		},

		ohio: {
			note: "Direct-seed outdoors in spring after all danger of frost. Sow anise, coriander, dill and fennel where they'll grow: they don't transplant well.",
			noteSrc: ["mizzou-g6470"],
			rec: ["chives", "basil", "parsley", "thyme", "sage"],
			options: [
				{ id: "anise", name: "Anise", group: "Annuals", detail: "Annual from seed in spring, in bright light.", src: ["mizzou-g6470"] },
				{ id: "basil", name: "Sweet basil", group: "Annuals", detail: "Annual from seed in spring, in bright light; excellent in pots.", src: ["mizzou-g6470"] },
				{ id: "cilantro", name: "Cilantro (coriander)", group: "Annuals", detail: "Annual from seed in spring, in bright light; space 20 cm (8 in) apart.", src: ["mizzou-g6470"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual from seed in spring, in bright light.", src: ["mizzou-g6470"], caution: "Don't plant it with fennel.", cautionSrc: ["mizzou-g6470"] },
				{ id: "marjoram", name: "Sweet marjoram", group: "Annuals", detail: "Perennial sown as an annual; bright to light shade.", src: ["mizzou-g6470"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial from seed in spring; bright to light shade. Often self-seeds.", src: ["mizzou-g6470"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial from seed in spring or division; shade to light shade. Can grow indoors.", src: ["mizzou-g6470"] },
				{ id: "fennel", name: "Sweet fennel", group: "Perennials", detail: "Perennial from seed in spring or division, in bright light; less vigor in clay.", src: ["mizzou-g6470"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Perennial from seed in fall or cuttings, in bright light. Evergreen; may winter-kill.", src: ["mizzou-g6470"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "Perennial from seed in spring, division or cuttings; bright to light shade. Weedy.", src: ["mizzou-g6470"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Perennial from seed in spring, division or cuttings; cut back in late fall.", src: ["mizzou-g6470"] },
				{ id: "peppermint", name: "Peppermint", group: "Perennials", detail: "Perennial from division or cuttings; bright to light shade.", src: ["mizzou-g6470"], caution: "Spreads easily: mints can be invasive.", cautionSrc: ["mizzou-g6470"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Woody perennial from cuttings, in bright light. Tender.", src: ["mizzou-g6470"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Woody perennial from seed in spring or cuttings, in bright light. Replace the plants every 5 years.", src: ["mizzou-g6470"] },
				{ id: "wintersavory", name: "Winter savory", group: "Perennials", detail: "Woody perennial from seed in fall, division or cuttings; likes alkaline soil.", src: ["mizzou-g6470"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Perennial from division or cuttings; needs winter protection.", src: ["mizzou-g6470"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Woody perennial from seed in spring, cuttings or division, in bright light. Evergreen.", src: ["mizzou-g6470"] }
			],
			bed: { when: "Direct-seed in spring after all danger of frost.", src: ["mizzou-g6470"], plants: ["chives", "basil", "parsley", "cilantro", "thyme", "sage", "oregano", "marjoram"] }
		},

		northeast: {
			note: "UMass's easy herb garden for a family of four, with its plant counts. Herbs want well-drained soil and plenty of sun, and taste best picked before they bloom.",
			noteSrc: ["umass-herbs"],
			rec: ["parsley", "chives", "basil", "dill", "thyme"],
			options: [
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Six plants for a family of four.", src: ["umass-herbs"] },
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Six plants for a family of four.", src: ["umass-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Six plants for a family of four.", src: ["umass-herbs"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "Matures quickly: replant a little every two weeks.", src: ["umass-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "One large clump or two small ones for a family of four.", src: ["umass-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] },
				{ id: "spearmint", name: "Spearmint", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] },
				{ id: "peppermint", name: "Peppermint", group: "Perennials", detail: "One plant for a family of four.", src: ["umass-herbs"] }
			],
			bed: { when: "Plant on the dates in the When card; replant cilantro every two weeks.", src: ["umass-herbs"], plants: ["parsley", "chives", "basil", "cilantro", "sage", "oregano", "thyme", "tarragon"] }
		},

		midatlantic: {
			note: "A 6.1 × 1.2 m (20 × 4 ft) kitchen garden is generally big enough for a variety of herbs, with a 30 × 120 cm (1 × 4 ft) row for most of them.",
			noteSrc: ["psu-herbs"],
			rec: ["basil", "chives", "parsley", "thyme", "rosemary"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Annual; pinching makes it fuller. Japanese beetles may go after it.", src: ["psu-herbs"] },
				{ id: "chervil", name: "Chervil", group: "Annuals", detail: "Annual that tolerates light shade.", src: ["umd-herbs"] },
				{ id: "cilantro", name: "Coriander (cilantro)", group: "Annuals", detail: "Annual: sow it where it will grow (it doesn't transplant well); tolerates light shade.", src: ["umd-herbs"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Annual that needs more than a 30 × 120 cm (1 × 4 ft) row; sow in place. Feeds black swallowtail caterpillars.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial and a colorful border plant. Feeds black swallowtail caterpillars.", src: ["psu-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial: about 6 plants fill a 30 × 120 cm (1 × 4 ft) row. Divide to multiply it.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "fennel", name: "Fennel", group: "Perennials", detail: "Perennial that needs more than a 30 × 120 cm (1 × 4 ft) row; sow in place. Feeds swallowtail caterpillars.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "marjoram", name: "Sweet marjoram", group: "Perennials", detail: "Perennial; start it indoors and set it out after frost.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "Perennial; start new plants by division.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "lavender", name: "Lavender", group: "Perennials", detail: "Woody Mediterranean herb for full sun and well-drained, dry, gravelly soil. Best started from cuttings in spring or early summer.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Woody Mediterranean herb for full sun and dry, well-drained soil; perennial only some winters.", src: ["psu-herbs", "umd-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Woody Mediterranean herb for full sun; it grows wide.", src: ["psu-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Mediterranean herb for full sun and well-drained soil.", src: ["psu-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Mediterranean perennial for full sun; also a good groundcover.", src: ["psu-herbs"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Perennial that tolerates light shade.", src: ["psu-herbs", "umd-herbs"], caution: "Mint takes over: sink it in an 11 to 19 L (3 to 5 gal) pot with drainage holes or no bottom, rim about 2.5 cm (1 in) above ground, and clip creeping stems.", cautionSrc: ["psu-herbs"] }
			],
			bed: { when: "Set indoor-started herbs out after frost danger has passed; sow coriander and dill in place.", src: ["umd-herbs"], plants: ["chives", "basil", "parsley", "cilantro", "thyme", "oregano", "sage", "marjoram"] }
		},

		southeast: {
			note: "Plant perennial herbs in fall or early spring when you can; sow annuals such as basil after the last frost. Almost all herbs want six hours of sun, though parsley and mint like part shade.",
			noteSrc: ["clemson-hgic1311"],
			rec: ["basil", "rosemary", "oregano", "chives", "parsley"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Tender annual: sow after the last frost, full sun. Harvest often; the first fall frost kills it.", src: ["clemson-hgic1311"] },
				{ id: "borage", name: "Borage", group: "Annuals", detail: "Self-sowing annual: sow in fall or early spring, sunny and dry.", src: ["clemson-hgic1311"] },
				{ id: "chamomile", name: "German chamomile", group: "Annuals", detail: "Cool-season annual: seed in early spring, sun or part shade. It reseeds.", src: ["clemson-hgic1311"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "Annual for full sun to part shade; bolts quickly in summer heat.", src: ["clemson-hgic1311"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Cool-weather annual: seed in fall or early spring. Goes to seed in hot weather and self-seeds.", src: ["clemson-hgic1311"], caution: "Don't plant it near fennel.", cautionSrc: ["clemson-hgic1311"] },
				{ id: "marjoram", name: "Marjoram", group: "Annuals", detail: "Annual: start seed indoors 6 to 8 weeks early, or set transplants out after the last killing frost; full sun.", src: ["clemson-hgic1311"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Biennial: sow in early spring (cold-hardy seed in fall); light shade. Slow to germinate.", src: ["clemson-hgic1311"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "Perennial for full sun, from seed or transplants.", src: ["clemson-hgic1311"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Hardy perennial for full sun.", src: ["clemson-hgic1311"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Evergreen shrub for dry, sunny spots. Hardiness varies: in the Upstate use 'Arp' or 'Hill Hardy'; prostrate types are less cold-hardy.", src: ["clemson-hgic1311"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "Small evergreen shrub for full sun; hard to grow near the coast.", src: ["clemson-hgic1311"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "Mostly evergreen; full sun and very well-drained soil.", src: ["clemson-hgic1311"] },
				{ id: "wintersavory", name: "Winter savory", group: "Perennials", detail: "Shrub-like perennial; grows better in the South than summer savory.", src: ["clemson-hgic1311"] },
				{ id: "mextarragon", name: "Mexican tarragon", group: "Perennials", detail: "Perennial for full sun.", src: ["clemson-hgic1311"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "Easy perennial for sun or part shade.", src: ["clemson-hgic1311"], caution: "Spreads and self-sows; it can become invasive.", cautionSrc: ["clemson-hgic1311"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Part shade; start from cuttings, roots or transplants (seed doesn't come true).", src: ["clemson-hgic1311"], caution: "Invasive unless confined.", cautionSrc: ["clemson-hgic1311"] },
				{ id: "lemongrass", name: "Lemongrass", group: "Perennials", detail: "Full sun to part shade; hardy mainly in coastal zones 9 to 10.", src: ["clemson-hgic1311"] }
			],
			bed: { when: "Perennials in fall or early spring; basil after the last frost; parsley in early spring.", src: ["clemson-hgic1311"], plants: ["chives", "parsley", "basil", "cilantro", "oregano", "thyme", "sage", "marjoram"] }
		},

		gulf: {
			note: "From the Florida herb and spice guide.",
			noteSrc: ["uf-vh020"],
			rec: ["basil", "cilantro", "chives", "rosemary", "ginger"],
			options: [
				{ id: "basil", name: "Basil", group: "Annuals", detail: "Warm-season annual: transplants or seed early spring through fall. Basil downy mildew is serious in Florida: choose resistant cultivars.", src: ["uf-vh020"] },
				{ id: "cilantro", name: "Cilantro (coriander)", group: "Annuals", detail: "Cool-season annual: sow in place in fall, winter or spring, every 2 to 3 weeks. Warm weather makes it bolt.", src: ["uf-vh020"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "Cool-season annual for early fall and spring, in sun. Black swallowtail caterpillars eat it: plant extra.", src: ["uf-vh020"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "Grown as a cool-season annual: plant in fall, full sun or part shade. It flowers and dies in late spring; light shade makes it last longer.", src: ["uf-vh020"] },
				{ id: "culantro", name: "Culantro", group: "Annuals", detail: "Biennial often grown as a summer annual, for shade; frost kills it. Cut the bloom stalks to hold off flowering.", src: ["uf-vh020"] },
				{ id: "chives", name: "Chives (onion and garlic)", group: "Perennials", detail: "Perennial: plant August through March, full to part sun. Divide clumps every few years.", src: ["uf-vh020"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "Tender perennial for full sun; frost kills it.", src: ["uf-vh020"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "Perennial shrub from cuttings or bought plants (hard from seed). Sunny, dry spot: it suffers in shade and wet soil.", src: ["uf-vh020"] },
				{ id: "mextarragon", name: "Mexican tarragon", group: "Perennials", detail: "Takes Florida's summer heat and humidity better than French tarragon.", src: ["uf-vh020"] },
				{ id: "lemongrass", name: "Lemongrass", group: "Perennials", detail: "Tender perennial from division, in full sun; doesn't tolerate drying out.", src: ["uf-vh020"] },
				{ id: "mint", name: "Mint", group: "Perennials", detail: "Perennial for shade or sun with plenty of moisture.", src: ["uf-vh020"], caution: "Aggressive spreader: contain it.", cautionSrc: ["uf-vh020"] },
				{ id: "bay", name: "Bay leaf", group: "Perennials", detail: "Evergreen shrub or tree, tender to cold: protect it in a hard freeze.", src: ["uf-vh020"], caution: "Several trees are called bay: check the botanical name before you buy. Take the leaves out before serving.", cautionSrc: ["uf-vh020"] },
				{ id: "ginger", name: "Ginger", group: "Spices", detail: "Perennial from rhizome divisions, in shade with some morning sun. Harvest 9 to 12 months after planting.", src: ["uf-vh020"] },
				{ id: "turmeric", name: "Turmeric", group: "Spices", detail: "Tropical perennial: plant rhizomes 2.5 cm (1 in) deep in shade. The leaves die back in winter; harvest in late fall or winter.", src: ["uf-vh020"] },
				{ id: "cumin", name: "Cumin", group: "Spices", detail: "Warm-season annual for full sun; let the soil dry between waterings.", src: ["uf-vh020"] },
				{ id: "cardamom", name: "Cardamom", group: "Spices", detail: "Tropical perennial for part shade, best in south Florida (zones 10 to 11). It dies back at 10 °C (50 °F) and then won't flower the next year.", src: ["uf-vh020"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Cool-season: plant softneck cloves in late fall or early winter, 5 cm (2 in) deep and 15 cm (6 in) apart, in sun. Soggy soil rots the bulbs.", src: ["uf-vh020"] }
			],
			bed: { when: "Cilantro, dill and parsley in fall; basil early spring through fall; chives August through March.", src: ["uf-vh020"], plants: ["chives", "cilantro", "parsley", "basil", "oregano", "culantro", "lemongrass", "mextarragon"] }
		},

		alaska: {
			note: "UAF's herb guide, An Alaska Herb Garden, is a print book; its herb list isn't entered here yet.",
			noteSrc: ["uaf-herbgarden"],
			rec: [],
			options: []
		},

		prairies: {
			note: "Saskatchewan's list of herbs grown there on a small scale or experimentally. It doesn't give growing details for each herb.",
			noteSrc: ["sk-herbs"],
			rec: ["chives", "parsley", "thyme", "oregano", "garlic"],
			options: [
				{ id: "basil", name: "Sweet basil", group: "Annuals", detail: "Grown historically in Saskatchewan.", src: ["sk-herbs"] },
				{ id: "chamomile", name: "Chamomile", group: "Annuals", detail: "Grown historically in Saskatchewan, including on a field scale.", src: ["sk-herbs"] },
				{ id: "cilantro", name: "Cilantro", group: "Annuals", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "savory", name: "Summer savory", group: "Annuals", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "marjoram", name: "Sweet marjoram", group: "Annuals", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "chives", name: "Chives", group: "Perennials", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "peppermint", name: "Peppermint", group: "Perennials", detail: "On Saskatchewan's small-scale herb list; mint can be grown on a field scale there.", src: ["sk-herbs"] },
				{ id: "lemonbalm", name: "Lemon balm", group: "Perennials", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "tarragon", name: "Tarragon", group: "Perennials", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "horseradish", name: "Horseradish", group: "Spices", detail: "On Saskatchewan's small-scale herb list.", src: ["sk-herbs"] },
				{ id: "garlic", name: "Garlic", group: "Spices", detail: "Grown historically in Saskatchewan.", src: ["sk-herbs"] }
			]
		},

		north: {
			note: "The NWT manual's list of herbs that have done well in the North. It doesn't give growing details for each herb.",
			noteSrc: ["nwt-northernlights"],
			rec: ["parsley", "dill", "thyme", "oregano", "sage"],
			options: [
				{ id: "anise", name: "Anise", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "basil", name: "Basil", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "cilantro", name: "Coriander", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "dill", name: "Dill", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "parsley", name: "Parsley", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "savory", name: "Savory", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "caraway", name: "Caraway", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "fennel", name: "Fennel", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "marjoram", name: "Marjoram", group: "Annuals", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "oregano", name: "Oregano", group: "Perennials", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "rosemary", name: "Rosemary", group: "Perennials", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "sage", name: "Sage", group: "Perennials", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] },
				{ id: "thyme", name: "Thyme", group: "Perennials", detail: "On the NWT manual's list of herbs that have done well in the North.", src: ["nwt-northernlights"] }
			]
		}
	},

	// ground covers the herb guides name as groundcovers, added to those regions' Ground cover lists
	groundAdd: {
		midatlantic: [
			{ id: "thyme-ma", name: "Thyme", detail: "Perennial Mediterranean herb and a good groundcover, for full sun and well-drained, dry soil.", src: ["psu-herbs"] }
		],
		ohio: [
			{ id: "woodruff-ov", name: "Sweet woodruff", detail: "Perennial groundcover for shade or light shade, from division or cuttings.", src: ["mizzou-g6470"] }
		],
		southeast: [
			{ id: "romanchamomile-se", name: "Roman chamomile", detail: "Low perennial ground cover for part shade.", src: ["clemson-hgic1311"] }
		],
		pnw: [
			{ id: "thyme-pnw", name: "Low-growing thyme", detail: "Perennial for full sun and good drainage. Some low thymes take light foot traffic and can go between stepping stones.", src: ["wsu-jefferson-herbs"] }
		]
	},

	// regions with no herb source entered yet show this note in the Herbs card
	missingNote: "No herb growing guide from this region's agriculture ministry or university is entered yet."
};
