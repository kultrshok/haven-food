// Haven Food regional gardens (Haven Food 2.2; theme beds 2.3) - Project Haven. Author: kultrshok × Twig
// TWIG: Every patch of dirt has its own personality, sparky. Some want a sunken bed, some want a hat. Heh.
// Adds cards to each region: garden styles that suit it, native food plants, "exotic but possible" picks,
// and (2.3) theme beds such as a salsa garden, built from that region's own sourced plants.
// app.js merges this into window.HF at load: sources join HF.sources (data.js ids win); new native and
// exotic plants with a `tier` join that tier's dropdown; `ref` entries point at a plant already in a tier.
// Editing rule: same as data.js. A fact goes in only if the listed source says it. No doses, ever.
// Data checked: December 2026.

window.HF_REGIONAL = {

	// ---------------------------------------------------------------- sources
	sources: {
		"wy-b1115r": {
			cite: "Panter, K. Gardening: Vegetables in Wyoming (B-1115R). University of Wyoming Extension.",
			url: "https://wyoextension.org/publications/html/B1115R"
		},
		"wy-b1148r": {
			cite: "Panter, K. Extending the Vegetable Growing Season (B-1148R). University of Wyoming Extension, revised March 2021.",
			url: "https://wyoextension.org/publications/html/B1148R"
		},
		"cornell-3sisters": {
			cite: "Eames-Sheavly, M. The Three Sisters: Exploring an Iroquois Garden. Cornell Cooperative Extension, February 2000.",
			url: "https://hdl.handle.net/1813/3621"
		},
		"nal-3sisters": {
			cite: "The Three Sisters of Indigenous American Agriculture. National Agricultural Library, USDA.",
			url: "https://www.nal.usda.gov/collections/stories/three-sisters"
		},
		"wvu-3sisters": {
			cite: "Three Sisters Gardening Method. West Virginia University Extension, August 2022.",
			url: "https://extension.wvu.edu/lawn-gardening-pests/news/2022/08/01/three-sisters-gardening-method"
		},
		"ua-3sisters": {
			cite: "Swanson, M. & Arias, J. Three Sisters and Companion Planting (lesson). University of Arizona Cooperative Extension, 2023.",
			url: "https://sbar.arizona.edu/sites/default/files/2023-04/Three%20Sisters%20and%20Companion%20Planting%20Lesson.pdf"
		},
		"nmsu-cr457": {
			cite: "Walker, S. & Joukhadar, I. (rev.) Home Vegetable Gardening in New Mexico (Circular 457). New Mexico State University Cooperative Extension.",
			url: "https://pubs.nmsu.edu/_circulars/CR457/"
		},
		"ua-az1435": {
			cite: "Ten Steps to a Successful Vegetable Garden (AZ1435). University of Arizona Cooperative Extension, revised February 2015.",
			url: "https://extension.arizona.edu/pubs/ten-steps-successful-vegetable-garden"
		},
		"cu-waffle": {
			cite: "Waffle Garden Take & Make Kit (lesson). CEEE, University of Colorado Boulder.",
			url: "https://ceee.colorado.edu/lesson/waffle-garden-take-make-kit"
		},
		"tamu-keyhole-ep": {
			cite: "Clark, B. Keyhole Gardening: The Composting Method. El Paso County Master Gardeners Association, Texas A&M AgriLife Extension Service, August 2017.",
			url: "https://mgnv.org/wp-content/uploads/2026/05/Keyhole-Garden-Brochure_Aug2017.pdf"
		},
		"clemson-strawbale": {
			cite: "Straw Bale Gardening (fact sheet). Home & Garden Information Center, Clemson Cooperative Extension.",
			url: "https://hgic.clemson.edu/factsheet/straw-bale-gardening"
		},
		"usu-hightunnel": {
			cite: "What is a High Tunnel? USU Extension Answers. Utah State University Extension, September 2026.",
			url: "https://extension.usu.edu/answers/articles/what-is-a-high-tunnel.php"
		},
		"ncsu-ag831e": {
			cite: "Gunter, C. Appendix E. Season Extenders and Greenhouses. North Carolina Extension Gardener Handbook (AG-831). NC State Extension, February 2022.",
			url: "https://content.ces.ncsu.edu/appendix-e-season-extenders-and-greenhouses"
		},
		"udel-shade": {
			cite: "Johnson, G. Shadecloth for Hot Season Vegetable and Fruit Production. Weekly Crop Update, University of Delaware Cooperative Extension.",
			url: "https://sites.udel.edu/weeklycropupdate/?p=5562"
		},
		"ua-az1644": {
			cite: "Mesquite: It's Food (AZ1644). University of Arizona Cooperative Extension, 2014.",
			url: "https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1644-2014.pdf"
		},
		"ua-az1800": {
			cite: "Prickly Pear Cactus: Food of the Desert (AZ1800). University of Arizona Cooperative Extension, 2019.",
			url: "https://www.extension.arizona.edu/sites/default/files/2024-08/az1800-2019.pdf"
		},
		"ua-nopal": {
			cite: "Prickly Pear Cactus / Nopal de Castilla (handout). University of Arizona Cooperative Extension.",
			url: "https://extension.arizona.edu/sites/extension.arizona.edu/files/attachment/nopal_final_English.pdf"
		},
		"unr-sp0212": {
			cite: "Robinson, M. L., Brown, B. & Williams, C. F. The Date Palm in Southern Nevada (SP-02-12). University of Nevada, Reno Extension, 2002.",
			url: "https://extension.unr.edu/publication.aspx?PubID=3222"
		},
		"asu-datepalm": {
			cite: "ASU Date Palm Stewardship: Date Gardening. Arizona State University Arboretum.",
			url: "https://www.asu.edu/fm/documents/arboretum/DatePalm_DateGardening.pdf"
		},
		"nmsu-h339": {
			cite: "DeVos-Cole, S. Chokecherry (aka Capulin): Identifying Plants, Harvesting Fruit, and Making Jelly (Guide H-339). New Mexico State University Cooperative Extension.",
			url: "https://pubs.nmsu.edu/_h/H339/"
		},
		"nmsu-algerita": {
			cite: "Algerita. Selected Plants of Navajo Rangelands. New Mexico State University College of ACES.",
			url: "https://navajorange.nmsu.edu/detail.php?id=14"
		},
		"nmsu-waxcurrant": {
			cite: "Wax currant. Selected Plants of Navajo Rangelands. New Mexico State University College of ACES.",
			url: "https://navajorange.nmsu.edu/detail.php?id=109"
		},
		"csu-sanmiguel": {
			cite: "Henson, Y. Native Fruits of the San Miguel Basin. Colorado State University Extension, 2023.",
			url: "https://extension.colostate.edu/resource/native-fruits-of-the-san-miguel-basin/"
		},
		"ucanr-cherimoya": {
			cite: "Cherimoya. Topics in Subtropics (blog), UC Agriculture and Natural Resources.",
			url: "https://ucanr.edu/blog/topics-subtropics/article/cherimoya"
		},
		"ucmg-sd-passion": {
			cite: "Passion in Your Garden: Growing Passion Fruit in California. UC Master Gardeners of San Diego County, UC ANR, 2026.",
			url: "https://ucanr.edu/node/170884"
		},
		"ucanr-srec-pitahaya": {
			cite: "Tree Crops (Project 64: Pitahaya). South Coast Research and Extension Center, UC Agriculture and Natural Resources.",
			url: "https://www.ucanr.edu/rec/south-coast-research-and-extension-center/tree-crops"
		},
		"ucmg-sc-natives": {
			cite: "Fall Garden Fair Native Plants. UC Master Gardeners of Santa Clara County, UC ANR.",
			url: "https://www.ucanr.edu/node/137191"
		},
		"ucanr-evergreenhuck": {
			cite: "Evergreen Huckleberry: A beautiful native garden shrub with delicious fruits. The Coastal Gardener, UC Cooperative Extension Humboldt and Del Norte Counties, UC ANR.",
			url: "https://ucanr.edu/node/166917"
		},
		"osu-sp50536": {
			cite: "Preserving Fruits: Wild Berries and Fruits (SP 50-536). Oregon State University Extension Service.",
			url: "https://extension.oregonstate.edu/es/catalog/sp-50-536-preserving-fruits-wild-berries-fruits"
		},
		"osu-natives-west": {
			cite: "Recommended Native Plants for Western Oregon. Oregon State University Extension Service.",
			url: "https://extension.oregonstate.edu/sites/default/files/documents/57976/recommended-native-plants-western-oregon.pdf"
		},
		"ctahr-ohelo": {
			cite: "Vaccinium reticulatum ('Ōhelo). Hawaiian Native Plant Propagation Database, CTAHR, University of Hawaiʻi at Mānoa.",
			url: "https://www.ctahr.hawaii.edu/hawnprop/plants/vac-reti.htm"
		},
		"ui-bul821": {
			cite: "Barney, D. L. Growing Western Huckleberries (BUL 821). University of Idaho Extension, 1999.",
			url: "https://www.uidaho.edu/extension/publications/publication-detail?id=bul0821"
		},
		"ui-berries": {
			cite: "Berries and Grapes (publications list, including Strik, B. Growing Kiwifruit). University of Idaho Extension.",
			url: "https://uidaho.edu/extension/publications/crop/berries-grapes"
		},
		"ndgf-foraging": {
			cite: "Foraging. Backyards and Beyond, North Dakota Game and Fish Department.",
			url: "https://gf.nd.gov/backyards-and-beyond/foraging"
		},
		"ndsu-f2187": {
			cite: "American Plum (F2187). North Dakota Tree Selector, NDSU Extension, 2024.",
			url: "https://ndsu.edu/agriculture/sites/default/files/2024-09/F2187%20American%20Plum.pdf"
		},
		"umn-kiwiberry": {
			cite: "Growing kiwiberry in the home garden. University of Minnesota Extension.",
			url: "https://extension.umn.edu/gardening-minnesota/kiwiberry"
		},
		"umn-kiwicrop": {
			cite: "Kiwiberries: Minnesota's next fruit crop? University of Minnesota Fruit Research.",
			url: "https://fruit.umn.edu/kiwiberries-mn-fruit-crop"
		},
		"umn-agroforestry": {
			cite: "Growing edible fruits and nuts (agroforestry). University of Minnesota Extension, reviewed 2021.",
			url: "https://extension.umn.edu/agroforestry/growing-edible-fruits-and-nuts"
		},
		"tamu-mexplum": {
			cite: "Mexican Plum. Texas Tree Planting Guide, Texas A&M Forest Service.",
			url: "https://texastreeplanting.tamu.edu/Display_Onetree.aspx?tid=71"
		},
		"tamu-travis-fruit": {
			cite: "Backyard fruit and nut production tips. Texas A&M AgriLife Extension, Travis County.",
			url: "https://travis-tx.tamu.edu/about-2/horticulture/edible-gardens-for-austin/fruits-and-nuts-for-austin/backyard-fruit-and-nut-production-tips"
		},
		"cornell-pawpaw": {
			cite: "Paw Paw (forest farming). Cornell Small Farms Program, Cornell University.",
			url: "https://smallfarms.cornell.edu/projects/agroforestry/forest-farming/paw-paw"
		},
		"cornell-pawpaw-temp": {
			cite: "Pawpaw: A \"Tropical\" Fruit for Temperate Climates. Cornell Small Farms Program, Cornell University.",
			url: "https://smallfarms.cornell.edu/?p=15589"
		},
		"umd-beachplum": {
			cite: "The Beach Plum. University of Maryland Extension, updated March 2021.",
			url: "https://www.extension.umd.edu/resource/beach-plum"
		},
		"capecod-beachplum": {
			cite: "Clark, R., Simser, D., Uva, R. et al. The Beach Plum: A History and Grower's Guide. Cape Cod Cooperative Extension, UMass Extension.",
			url: "https://bpb-us-e1.wpmucdn.com/blogs.cornell.edu/dist/6/7309/files/2018/01/bpguide-z1w1nn.pdf"
		},
		"unh-figs": {
			cite: "Growing Figs in Cold New England Climates. College of Life Sciences and Agriculture, University of New Hampshire.",
			url: "https://colsa.unh.edu/resource/growing-figs-cold-new-england-climates"
		},
		"umd-figs": {
			cite: "Growing Figs in Maryland. University of Maryland Extension, updated August 2024.",
			url: "https://extension.umd.edu/resource/growing-figs-maryland"
		},
		"psu-figwinter": {
			cite: "Winterizing Your Fig Tree. Penn State Extension.",
			url: "https://extension.psu.edu/winterizing-your-fig-tree"
		},
		"ncsu-muscadine": {
			cite: "Muscadine Grapes in the Home Garden. NC State Extension.",
			url: "https://content.ces.ncsu.edu/muscadine-grapes-in-the-home-garden"
		},
		"uga-b804": {
			cite: "Price, J. (rev.) Citrus Fruits for Southern and Coastal Georgia (Bulletin 804). University of Georgia Cooperative Extension.",
			url: "https://fieldreport.caes.uga.edu/publications/B804/citrus-fruit-for-southern-and-coastal-georgia/"
		},
		"uga-evans-citrus": {
			cite: "Citrus in southeast Georgia (blog post). UGA Cooperative Extension, Evans County.",
			url: "https://site.extension.uga.edu/evansag/?p=257"
		},
		"uf-hs1068": {
			cite: "Crane, J. H. & Balerdi, C. F. Pitaya (Dragonfruit) Growing in the Florida Home Landscape (HS1068). UF/IFAS, revised December 2019.",
			url: "https://ask.ifas.ufl.edu/publication/HS303"
		},
		"uf-chickasaw": {
			cite: "Chickasaw Plum. Gardening Solutions, UF/IFAS.",
			url: "https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/chickasaw-plum/"
		},
		"uf-ediblenatives": {
			cite: "Florida's Edible Native Plants. Gardening Solutions, UF/IFAS.",
			url: "https://gardeningsolutions.ifas.ufl.edu/plants/edibles/floridas-edible-native-plants/"
		},
		"uaf-fnh112": {
			cite: "Highbush Cranberries (FNH-00112). University of Alaska Fairbanks Cooperative Extension Service.",
			url: "https://uaf.edu/ces/publications/database/food/highbush-cranberries.php"
		},
		"uaf-fnh110": {
			cite: "Lingonberries (FNH-00110). University of Alaska Fairbanks Cooperative Extension Service.",
			url: "https://uaf.edu/ces/publications/database/food/files/pdfs/FNH-00110_Lingonberries.pdf"
		}
	},

	// ---------------------------------------------------------------- garden styles
	// one library; each region lists the ids that suit it. A region's own bedBuild (data.js) shows first.
	styles: {
		raised: {
			name: "Raised beds",
			detail: "Raised beds warm up sooner in spring than level ground, and they're the fix when drainage can't be solved. Mound them up with a shovel or frame them with lumber or bricks; run the bed east to west and plant on its south side for the most warmth.",
			src: ["nmsu-cr457"]
		},
		sunken: {
			name: "Sunken beds",
			detail: "The opposite of a raised bed: the soil sits below the path. In windy areas, sunken beds protect young plants and collect water.",
			src: ["ua-az1435"]
		},
		waffle: {
			name: "Waffle garden",
			detail: "A grid of small sunken cells with earth walls, used for generations by the Diné (Navajo), A:shiwi (Zuni), Zia Pueblo and Laguna Pueblo in the semi-arid Southwest. In CU Boulder's side-by-side test the waffle tray held moisture the longest.",
			src: ["cu-waffle"]
		},
		keyhole: {
			name: "Keyhole bed",
			detail: "A round raised bed at most 1.8 m (6 ft) across with a wedge cut out for reach and a compost basket in the middle that waters and feeds the bed. It needs less water than a conventional garden; put the tallest sun lovers on the high west side. The bed planner draws keyholes too.",
			src: ["tamu-keyhole-ep"]
		},
		strawbale: {
			name: "Straw bale garden",
			detail: "Plant straight into a conditioned bale (about two to three weeks of watering and nitrogen first; plant once the inside is 37 °C (99 °F) or cooler). Good for tomatoes, peppers, squash, cucumbers, beans, lettuce and strawberries; not for corn or okra. A bale lasts one, maybe two, seasons, then goes in the compost, and it needs checking for water every day.",
			src: ["clemson-strawbale"]
		},
		hightunnel: {
			name: "High tunnel (hoop house)",
			detail: "A plastic-covered hoop structure: plant about a month earlier in spring and pick about a month longer in fall. Open the vents as it warms, and swap the plastic for shade cloth in real heat.",
			src: ["usu-hightunnel"]
		},
		rowcover: {
			name: "Row covers, low tunnels and cold frames",
			detail: "Row cover or a low tunnel on wire hoops gives 2 to 3 °C (4 to 5 °F) of frost protection and screens out some insects; vent it when it'll top 32 °C (90 °F) for hours. A cold frame runs on sun alone; keep it 1.2 to 1.5 m (4 to 5 ft) deep so you can reach across.",
			src: ["ncsu-ag831e"]
		},
		shadecloth: {
			name: "Shade cloth",
			detail: "For vegetables, 20 to 40% shade, about 30% being the usual pick. It can stretch summer lettuce and day-neutral strawberries and help tomatoes and peppers through hot spells.",
			src: ["udel-shade"]
		},
		windbreak: {
			name: "Windbreaks",
			detail: "Trees, fences or walls on the side the spring winds come from protect young seedlings: NMSU puts them to the southwest of New Mexico gardens, a safe distance away. The NWT guide says at least 6 m (20 ft) from the garden edge.",
			src: ["nmsu-cr457", "nwt-northernlights"]
		}
	},

	// ---------------------------------------------------------------- regions
	// natives / exotics: { ref: "tier:id", trick?, trickSrc? } points at a plant already in a tier;
	// a full entry { id, tier, name, latin?, detail, src, caution?, cautionSrc?, med?, trick? } adds a new option.
	regions: {
		low: {
			styles: ["sunken", "waffle", "shadecloth", "keyhole"],
			natives: [
				{ id: "mesquite-low", tier: "trees", name: "Velvet or honey mesquite", latin: "Prosopis velutina, P. glandulosa", detail: "Arizona has three native mesquites (honey, screwbean and velvet), 6 to 9 m (20 to 30 ft) tall. The pods ripen June to late July and are milled into a sweet flour.", src: ["ua-az1644"] },
				{ id: "pricklypear-low", tier: "mid", name: "Engelmann prickly pear", latin: "Opuntia engelmannii", detail: "Native across most of Arizona, Maricopa and Pima counties included. Both the young pads (nopales) and the ripe fruit are edible.", src: ["ua-az1800", "ua-nopal"], caution: "Dense spines on pads and fruit: handle with tongs and gloves.", cautionSrc: ["ua-nopal"] }
			],
			exotics: [
				{ id: "datepalm-low", tier: "trees", name: "Date palm", latin: "Phoenix dactylifera", detail: "The Salt River Valley is one of the few places in the United States where dates can be grown for fruit; UNR has a growing guide for southern Nevada.", trick: "Low desert only: the Salt River Valley and southern Nevada are where these sources grow it for fruit.", src: ["asu-datepalm", "unr-sp0212"] }
			]
		},
		high: {
			styles: ["sunken", "waffle", "raised", "windbreak", "rowcover", "keyhole"],
			// 2.3: crops the theme beds need that the bed recipes don't list (NMSU timing and spacing)
			themePlants: [
				{ side: "a", plant: "Sweet corn", when: "after all danger of frost", spacing: "20 to 30 cm (8 to 12\") in the row, rows 76 to 102 cm (30 to 40\") apart", src: ["nmsu-cr457", "nmsu-cr457b"] },
				{ side: "a", plant: "Pole beans", when: "in spring after all danger of frost; they can grow up a tepee of stakes", spacing: "10 to 20 cm (4 to 8\") in the row", src: ["nmsu-cr457", "nmsu-cr457b"] },
				{ side: "a", plant: "Pickling cucumber", when: "after all danger of frost, once it stays warm", spacing: "20 to 30 cm (8 to 12\") in the row", src: ["nmsu-cr457", "nmsu-cr457b"] },
				{ side: "a", plant: "Winter squash", when: "after all danger of frost, once it stays warm", spacing: "0.9 to 2.4 m (36 to 96\") in the row", src: ["nmsu-cr457", "nmsu-cr457b"] },
				{ side: "b", plant: "Onions", when: "as soon as the ground can be worked in spring (central and northern New Mexico: spring only)", spacing: "5 to 10 cm (2 to 4\")", src: ["nmsu-cr457", "nmsu-cr457b"] }
			],
			natives: [
				{ id: "capulin-high", tier: "mid", name: "Chokecherry (capulin)", latin: "Prunus virginiana", detail: "Found throughout New Mexico. Used for juice, jelly, syrup, wine and pies.", src: ["nmsu-h339"] },
				{ id: "algerita-high", tier: "mid", name: "Algerita (agarita)", latin: "Berberis trifoliolata", detail: "A Southwest native barberry with spine-tipped leaves; people and wildlife eat the fruit.", src: ["nmsu-algerita"] },
				{ id: "waxcurrant-high", tier: "mid", name: "Wax currant", latin: "Ribes cereum", detail: "0.5 to 1.5 m (1.5 to 5 ft). The fruit goes into jam, jelly and pie.", src: ["nmsu-waxcurrant"] }
			],
			exotics: [
				{ ref: "trees:celeste", trick: "Plant it in a protected spot and mulch it; if a hard winter kills the top, figs often regrow from the roots.", trickSrc: ["nmsu-h310"] },
				{ ref: "trees:kerman", trick: "Southern New Mexico only, with a male Peters nearby; dormant trees take about −18 to −12 °C (0 to 10 °F).", trickSrc: ["nmsu-h310"] },
				{ ref: "trees:sunglo", trick: "Hardier flower buds than most apricots; in the north, give it a protected spot.", trickSrc: ["nmsu-h310"] }
			]
		},
		mountain: {
			styles: ["raised", "hightunnel", "rowcover", "windbreak"],
			natives: [
				{ ref: "trees:serviceberry" },
				{ ref: "trees:chokecherry" },
				{ ref: "ground:wildstrawberry" },
				{ id: "buffaloberry-mtn", tier: "mid", name: "Silver buffaloberry", latin: "Shepherdia argentea", detail: "Tart-sweet fruit that gets sweeter dried; one of the native fruits on CSU's San Miguel Basin fruit walk.", src: ["csu-sanmiguel"] },
				{ id: "creepinggrape-mtn", tier: "ground", name: "Creeping Oregon grape", latin: "Berberis repens", detail: "A low native on CSU's San Miguel Basin fruit walk; the fruit makes an excellent jelly.", src: ["csu-sanmiguel"] }
			],
			exotics: []
		},
		socal: {
			styles: ["raised", "shadecloth", "keyhole"],
			natives: [
				{ id: "blueelder-socal", tier: "mid", name: "Blue elderberry", latin: "Sambucus mexicana", detail: "California native shrub or small tree, 3 to 7.6 m (10 to 25 ft), low water, full or part sun; white flower clusters, then edible blue berries.", src: ["ucmg-sc-natives"], caution: "Only ripe berries, only cooked: raw or unripe berries, leaves and stems can make you sick.", cautionSrc: ["nccih-elder"], med: "elder" }
			],
			exotics: [
				{ id: "cherimoya-socal", tier: "trees", name: "Cherimoya", latin: "Annona cherimola", detail: "Among the best-regarded tropical fruits, and fussy about where it lives.", trick: "In the United States only the southern California coastal climates suit it: coast, not inland.", src: ["ucanr-cherimoya"] },
				{ id: "passion-socal", tier: "mid", name: "Purple passion fruit", latin: "Passiflora edulis", detail: "Wants mild winters and a long season. Purple sets fruit on its own; yellow needs pollen from another plant.", trick: "Pick purple for cooler coastal gardens, and give it a sheltered spot.", src: ["ucmg-sd-passion"] },
				{ id: "pitahaya-socal", tier: "mid", name: "Pitahaya (dragon fruit)", latin: "Hylocereus spp.", detail: "A vining cactus from tropical America, already grown as a backyard plant in San Diego and other California counties.", trick: "Already a backyard plant in San Diego; UC's South Coast station is studying it.", src: ["ucanr-srec-pitahaya"] }
			]
		},
		hawaii: {
			styles: ["raised", "strawbale"],
			natives: [
				{ id: "ohelo-hi", tier: "mid", name: "ʻŌhelo", latin: "Vaccinium reticulatum", detail: "Endemic shrub, most common on Maui and Hawaiʻi Island from about 610 to 3,660 m (2,000 to 12,000 ft); traditionally a food plant. Flowers are self-fertile, but cross-pollinated flowers set more seed.", src: ["ctahr-ohelo"] }
			],
			exotics: []
		},
		pnw: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [
				{ id: "salal-pnw", tier: "mid", name: "Salal", latin: "Gaultheria shallon", detail: "Ripens late July or early August; pies, jams, jellies and syrup, often mixed with Oregon grape. A forest-shade plant.", src: ["osu-sp50536"] },
				{ id: "redhuck-pnw", tier: "mid", name: "Red huckleberry", latin: "Vaccinium parvifolium", detail: "0.9 to 3.7 m (3 to 12 ft); salmon-egg to bright red edible berries in early summer. Plant in soil rich in organic matter such as composted fir bark.", src: ["osu-natives-west"] },
				{ id: "oregongrape-pnw", tier: "mid", name: "Tall Oregon grape", latin: "Berberis aquifolium", detail: "Evergreen, 2.4 to 3 m (8 to 10 ft) or more, with edible blue fruit; dwarf forms exist.", src: ["osu-natives-west"] }
			],
			exotics: [
				{ ref: "trees:desertking", trick: "Pick Desert King: most figs' fall crops never ripen west of the Cascades.", trickSrc: ["wsu-eb0937"] },
				{ ref: "mid:hardykiwi", trick: "Hardy kiwi, not the fuzzy kind: it's the vine on WSU's list.", trickSrc: ["wsu-eb0937"] }
			]
		},
		norcal: {
			styles: ["raised", "shadecloth", "keyhole"],
			natives: [
				{ id: "evergreenhuck-nc", tier: "mid", name: "Evergreen huckleberry", latin: "Vaccinium ovatum", detail: "A native understory shrub of north-coast redwood and mixed evergreen forests with delicious berries; natives like it need less water and fertilizer once settled.", src: ["ucanr-evergreenhuck"] },
				{ id: "blueelder-nc", tier: "mid", name: "Blue elderberry", latin: "Sambucus mexicana", detail: "California native, 3 to 7.6 m (10 to 25 ft), low water; edible blue berries after white flowers.", src: ["ucmg-sc-natives"], caution: "Only ripe berries, only cooked: raw or unripe berries, leaves and stems can make you sick.", cautionSrc: ["nccih-elder"], med: "elder" }
			],
			exotics: [
				{ ref: "trees:citrus-nc", trick: "Flying Dragon rootstock keeps it 1.2 to 2.4 m (4 to 8 ft); plant after the last frost. Check the citrus psyllid quarantine before moving plants.", trickSrc: ["ucmg-sc-fruit"] },
				{ ref: "mid:feijoa", trick: "Takes about −12 to −9 °C (10 to 15 °F); give it some summer water for fruit.", trickSrc: ["ucanr-feijoa"] }
			]
		},
		intermountain: {
			themePlants: [
				{ side: "b", plant: "Sweet corn", when: "after frost danger (frost damages it); handle any transplants gently, since it recovers poorly if the roots get damaged", src: ["wy-b1115r"] },
				{ side: "b", plant: "Cucumber", when: "after frost danger (frost damages it); handle any transplants gently, since it recovers poorly if the roots get damaged", src: ["wy-b1115r"] }
			],
			themeNote: {
				themes: ["salsa", "pizza", "threesisters", "pickle"],
				note: "Wyoming's growing seasons run 20 to 130 days. Where yours is under about 100 days and cool, UW Extension calls tomatoes, peppers, sweet corn, beans and cucumbers not practical, so check your frost-free days first; plastic mulch, hotcaps, cloches and tunnels stretch the season.",
				src: ["wy-b1148r"]
			},
			styles: ["raised", "hightunnel", "rowcover", "windbreak"],
			natives: [
				{ ref: "mid:blueelder" },
				{ ref: "ground:woollysun-im" },
				{ id: "huckleberry-im", tier: "mid", name: "Western huckleberry", latin: "Vaccinium membranaceum", detail: "A \"stubbornly wild\" mountain berry: UI's guide is for home attempts, and most attempts to grow it in fields have failed. Plant it for the challenge, not a sure crop.", src: ["ui-bul821"] }
			],
			exotics: [
				{ ref: "trees:apricot-im", trick: "Spring frost often kills the blossoms: plant it near the house for shelter.", trickSrc: ["ui-bul867"] },
				{ id: "kiwi-im", tier: "mid", name: "Hardy kiwi", latin: "Actinidia arguta", detail: "UI says gardeners \"with curiosity and diligence\" may want to try it, and points to its kiwifruit guide.", trick: "UI frames it as a project for the curious and diligent, not a sure crop.", src: ["ui-berries"] }
			]
		},
		nplains: {
			styles: ["windbreak", "hightunnel", "rowcover", "strawbale"],
			natives: [
				{ ref: "mid:juneberry" },
				{ id: "buffaloberry-np", tier: "mid", name: "Silver buffaloberry", latin: "Shepherdia argentea", detail: "Native to central and western North America, up to about 4.6 m (15 ft). Ripe late August and September; jelly, syrup and wine.", src: ["ndgf-foraging"] },
				{ id: "wildplum-np", tier: "trees", name: "American (wild) plum", latin: "Prunus americana", detail: "Native, thorny, winter-hardy and thicket-forming. Usually grown for looks rather than fruit; cultivars and hybrids were picked for better fruit.", src: ["ndsu-f2187"], caution: "Suckers heavily, which may not suit a small yard.", cautionSrc: ["ndsu-f2187"] }
			],
			exotics: [
				{ id: "kolomikta-np", tier: "mid", name: "Kiwiberry (Arctic kiwi)", latin: "Actinidia kolomikta", detail: "A hardy kiwi from eastern Asia with thin, smooth skin you don't peel. UMN grows two kiwiberry species in Minnesota and similar regions.", trick: "Choose A. kolomikta: it takes about −37 °C (−35 °F); A. arguta only −29 to −34 °C (−20 to −30 °F).", src: ["umn-kiwiberry", "umn-kiwicrop"] }
			]
		},
		splains: {
			styles: ["keyhole", "strawbale", "shadecloth", "windbreak"],
			natives: [
				{ id: "mexplum-sp", tier: "trees", name: "Mexican plum", latin: "Prunus mexicana", detail: "Texas native small tree; drought and alkaline-soil tolerant, white spring flowers and edible fruit. Native Mexican and American plums can cross-pollinate garden plums.", src: ["tamu-mexplum", "tamu-travis-fruit"] }
			],
			exotics: [
				{ ref: "trees:fig-sp", trick: "Best in the milder southern counties, but it has grown in sheltered spots in Tulsa and Oklahoma City.", trickSrc: ["okstate-hla6222"] }
			]
		},
		umidwest: {
			styles: ["strawbale", "rowcover", "hightunnel"],
			natives: [
				{ ref: "ground:geranium-um" },
				{ id: "hazelnut-um", tier: "mid", name: "American hazelnut", latin: "Corylus americana", detail: "A wild species on UMN's fruit and nut list, zones 3 to 9; bush-type, 1.2 to 3.7 m (4 to 12 ft), so it fits a small yard.", src: ["umn-agroforestry"] },
				{ id: "nannyberry-um", tier: "mid", name: "Nannyberry", latin: "Viburnum lentago", detail: "On UMN's list, zones 2 to 8, 3 to 4.6 m (10 to 15 ft); prefers moist soil.", src: ["umn-agroforestry"] },
				{ id: "hbcranberry-um", tier: "mid", name: "Highbush cranberry", latin: "Viburnum trilobum", detail: "On UMN's list, zones 3 to 7, 0.9 to 3 m (3 to 10 ft).", src: ["umn-agroforestry"] }
			],
			exotics: [
				{ ref: "trees:peach-um", trick: "Only for southern Minnesota or mild spots; Twin Cities growers get a moderate crop about every year or two.", trickSrc: ["umn-stonefruit"] },
				{ id: "kolomikta-um", tier: "mid", name: "Kiwiberry (Arctic kiwi)", latin: "Actinidia kolomikta", detail: "Thin-skinned hardy kiwi from eastern Asia; no peeling. UMN says two kiwiberry species grow in Minnesota and similar regions.", trick: "A. kolomikta takes about −37 °C (−35 °F) and suits the lower two-thirds of Minnesota.", src: ["umn-kiwiberry", "umn-kiwicrop"] }
			]
		},
		ohio: {
			styles: ["strawbale", "raised", "rowcover"],
			natives: [
				{ ref: "trees:pawpaw-a" },
				{ ref: "trees:persimmon-ov" },
				{ ref: "ground:geranium-ov" }
			],
			exotics: [
				{ ref: "trees:fig-ov", trick: "Chicago Hardy is the in-ground fig on Kentucky's list; keep Celeste for containers.", trickSrc: ["uky-hortfact3003"] }
			]
		},
		northeast: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [
				{ ref: "ground:geranium-ne" },
				{ id: "beachplum-ne", tier: "mid", name: "Beach plum", latin: "Prunus maritima", detail: "Native to the sandy North Atlantic coast from Newfoundland to North Carolina; small fruit for jam.", src: ["capecod-beachplum"] }
			],
			exotics: [
				{ ref: "trees:redhaven-ne", trick: "Zone 6 and warmer only.", trickSrc: ["cornell-fruit"] },
				{ id: "fig-ne", tier: "trees", name: "Fig", latin: "Ficus carica", detail: "Grown commercially where winters don't routinely drop below about −12 °C (10 °F); UNH has been overwintering in-ground figs in northern New England since 2017.", trick: "Wrap it for winter (UNH trialled winter protection fabric and doubled heavy row cover) or grow it in a high tunnel.", src: ["unh-figs"] }
			]
		},
		midatlantic: {
			styles: ["raised", "strawbale", "rowcover"],
			natives: [
				{ ref: "ground:ragwort-ma" },
				{ id: "pawpaw-ma", tier: "trees", name: "Pawpaw", latin: "Asimina triloba", detail: "Native to the eastern United States from Florida to New York's Southern Tier. 3.7 to 7.6 m (12 to 25 ft), spaced 2.4 to 4.6 m (8 to 15 ft); blooms after apples and peaches, so it's less likely to lose a crop to late frost. Fruits best in full sun with enough water and shelter from strong wind; dense shade cuts the crop.", src: ["cornell-pawpaw", "cornell-pawpaw-temp"] },
				{ id: "beachplum-ma", tier: "mid", name: "Beach plum", latin: "Prunus maritima", detail: "A wild native plum of beaches, dunes and coastal plains from Virginia to Nova Scotia, at home in light sandy soil.", src: ["umd-beachplum"] }
			],
			exotics: [
				{ id: "fig-ma", tier: "trees", name: "Fig", latin: "Ficus carica", detail: "The Eastern Shore, Southern Maryland and Baltimore City overwinter figs most easily; elsewhere give winter protection.", trick: "Grow it as a multi-stem bush (easier to protect than a tree form) beside a south-facing wall, or in a pot you move to shelter for winter.", src: ["umd-figs", "psu-figwinter"] }
			]
		},
		southeast: {
			styles: ["raised", "strawbale", "shadecloth"],
			natives: [
				{ ref: "mid:muscadine-se", note: "Native to the Southeast and grown here for more than 400 years.", noteSrc: ["ncsu-muscadine"] },
				{ ref: "ground:coreopsis-se" },
				{ id: "chickasaw-se", tier: "trees", name: "Chickasaw plum", latin: "Prunus angustifolia", detail: "Native to Florida and other states, zones 5 to 9; the plums are eaten fresh or made into jelly; hosts the red-spotted purple butterfly.", src: ["uf-chickasaw", "uf-ediblenatives"] }
			],
			exotics: [
				{ id: "satsuma-se", tier: "trees", name: "Satsuma mandarin", latin: "Citrus unshiu", detail: "UGA's best bet for citrus: self-fruitful and the most cold hardy of the sweet types; cold-hardy citrus can grow in coastal and far southern Georgia.", trick: "Plant on the south side of the house in a well-drained, sheltered spot, on a cold-hardy rootstock such as Flying Dragon.", src: ["uga-b804", "uga-evans-citrus"] }
			]
		},
		gulf: {
			styles: ["raised", "shadecloth", "strawbale"],
			natives: [
				{ ref: "mid:muscadine-gulf", note: "Native to Florida and the rest of the Southeast.", noteSrc: ["uf-ediblenatives"] },
				{ ref: "ground:beebalm-gulf" },
				{ id: "chickasaw-gulf", tier: "trees", name: "Chickasaw or flatwoods plum", latin: "Prunus angustifolia, P. umbellata", detail: "Florida natives; flowers in early spring, then small red, yellow or purple plums, tart to sweet. Chickasaw is hardy in zones 5 to 9, flatwoods in 8a to 9b.", src: ["uf-ediblenatives", "uf-chickasaw"] }
			],
			exotics: [
				{ id: "pitaya-gulf", tier: "mid", name: "Pitaya (dragon fruit)", latin: "Hylocereus undatus", detail: "A fast-growing vining cactus; stems can reach about 6 m (20 ft). Too much shade means a small, poor crop.", trick: "Plant two or three different genetic types (not the same clone) for better fruit set and size.", src: ["uf-hs1068"] }
			]
		},
		alaska: {
			styles: ["hightunnel", "rowcover", "windbreak"],
			natives: [
				{ ref: "ground:beachstraw-ak" },
				{ id: "hbcranberry-ak", tier: "mid", name: "Highbush cranberry", latin: "Viburnum edule", detail: "Shrubs that grow in most of Alaska, in cool woods and thickets and on gravelly or rocky banks; juice, jelly and jam.", src: ["uaf-fnh112"] },
				{ id: "lingonberry-ak", tier: "ground", name: "Lingonberry (lowbush cranberry)", latin: "Vaccinium vitis-idaea", detail: "An Alaska wild berry; UAF measured its products high in antioxidants compared with other fruit.", src: ["uaf-fnh110"] }
			],
			exotics: [
				{ ref: "trees:apricot-ak", trick: "Experimental here; Moongold and Sungold are on trial too.", trickSrc: ["uaf-hga38"] }
			]
		},
		goldenhorseshoe: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [],
			exotics: [
				{ ref: "trees:peach-gh", trick: "Only Ontario's mildest climates, in well-drained, ideally sandy loam.", trickSrc: ["omafra-peach"] },
				{ ref: "trees:apricot-gh", trick: "Very sensitive to spring frost: OMAFA doesn't recommend apricots for general planting, even in Niagara.", trickSrc: ["omafra-apricot"] }
			]
		},
		ontariocentral: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [{ ref: "ground:kinnikinnick-onc" }],
			exotics: [
				{ ref: "trees:eplum1-onc", trick: "Lows below about −25 °C (−13 °F) can kill it: give it your warmest, most sheltered spot.", trickSrc: ["omafra-homefruit"] }
			]
		},
		ontarionorth: {
			styles: ["hightunnel", "rowcover", "windbreak"],
			natives: [{ ref: "trees:canadaplum-onn" }, { ref: "mid:chokecherry-onn" }, { ref: "ground:wildstraw-onn" }],
			exotics: []
		},
		quebecsouth: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [{ ref: "trees:pincherry-qcs" }, { ref: "mid:chokeberry-qcs" }, { ref: "ground:dwarfbramble-qcs" }],
			exotics: [
				{ ref: "mid:kiwif-qcs", trick: "Plant a male vine too: the male only pollinates.", trickSrc: ["mun-fruit"] }
			]
		},
		quebecnorth: {
			styles: ["hightunnel", "rowcover", "windbreak"],
			natives: [{ ref: "trees:pincherry-qcn" }, { ref: "mid:chokeberry-qcn" }, { ref: "mid:redcurrant-qcn" }, { ref: "ground:dwarfbramble-qcn" }, { ref: "ground:bunchberry-qcn" }],
			exotics: []
		},
		maritimes: {
			styles: ["raised", "rowcover", "windbreak"],
			natives: [
				{ ref: "trees:serviceberry-mar" }, { ref: "mid:raspberry-mar" }, { ref: "mid:gooseberry-mar" }, { ref: "mid:wildraisin-mar" }, { ref: "ground:blueberry-mar" }, { ref: "ground:cranberry-mar" },
				{ id: "beachplum-mar", tier: "mid", name: "Beach plum", latin: "Prunus maritima", detail: "Native to the sandy North Atlantic coast from Newfoundland to North Carolina; small fruit for jam.", src: ["capecod-beachplum"] }
			],
			exotics: []
		},
		newfoundland: {
			styles: ["rowcover", "windbreak"],
			natives: [
				{ id: "beachplum-nl", tier: "mid", name: "Beach plum", latin: "Prunus maritima", detail: "Native to the sandy North Atlantic coast from Newfoundland to North Carolina; small fruit for jam.", src: ["capecod-beachplum"] }
			],
			exotics: [
				{ ref: "trees:peach-nl", trick: "The best peach for Newfoundland, but it blooms early, so a late frost can catch it.", trickSrc: ["mun-fruit"] },
				{ ref: "mid:kiwif-nl", trick: "Needs a long season and a warm site, plus a male vine for pollen.", trickSrc: ["mun-fruit"] }
			]
		},
		prairies: {
			styles: ["windbreak", "hightunnel", "rowcover"],
			natives: [{ ref: "mid:saskatoon-pr" }],
			exotics: []
		},
		bccoast: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [{ ref: "trees:pacificcrab-bcc" }, { ref: "mid:salmonberry-bcc" }, { ref: "mid:huckleberry-bcc" }, { ref: "mid:saskatoon-bcc" }, { ref: "ground:wildstraw-bcc" }],
			exotics: []
		},
		bcinterior: {
			styles: ["raised", "rowcover", "hightunnel"],
			natives: [{ ref: "mid:chokecherry-bci" }, { ref: "mid:waxcurrant-bci" }, { ref: "mid:oregongrape-bci" }],
			exotics: [
				{ ref: "trees:tomcot-bci", trick: "Not very winter hardy: give it a sheltered spot.", trickSrc: ["bctfpg-apricot"] }
			]
		},
		north: {
			styles: ["hightunnel", "rowcover", "windbreak"],
			natives: [],
			exotics: [
				{ ref: "trees:noret-no", trick: "Survives most years unprotected in sheltered sites like downtown Whitehorse; wrap it in colder, exposed spots.", trickSrc: ["usask-apples"] }
			]
		}
	},

	// ---------------------------------------------------------------- theme beds (2.3)
	// A theme is a bed built around a dish (salsa, pizza, pickles). It has no plant facts of its own:
	// app.js fills each role from the plants this region's own bed recipes (data.js) and herb tier
	// (herbs.js) already list, with their spacing and sources, and plants it on the same dates as the
	// bed the main crop came from. A required role this region's sources don't cover means no theme bed
	// here (said plainly, not guessed). `existing` names this region's own recipe if it already is one.
	// match: regex source tested on a recipe plant name (prefer: tried first); herb: an id in the region's herb tier.
	// Per region (2.3): themePlants fills gaps the bed recipes leave, each with its own dates and source;
	// themeNote adds a sourced caution to the listed themes.
	themes: [
		{
			id: "salsa", name: "Salsa garden",
			blurb: "Tomatoes, peppers or chiles, onions and cilantro: the makings of fresh salsa in one bed.",
			existing: "salsa",
			roles: [
				{ match: "tomato", count: 2, req: true, note: "North edge so they don't shade the rest." },
				{ match: "pepper|chile", count: 3, req: true },
				{ match: "onion", count: "1 row" },
				{ herb: "cilantro", match: "cilantro", count: 2 },
				{ match: "marigold", count: 2 }
			]
		},
		{
			id: "threesisters", name: "Three Sisters",
			blurb: "Corn, pole beans and squash planted together in hills, the Indigenous American Three Sisters. The corn holds up the beans; melons or other squash-family vines can stand in for the squash.",
			blurbSrc: ["cornell-3sisters", "nal-3sisters", "wvu-3sisters", "ua-3sisters"],
			existing: "corn, beans and squash",
			roles: [
				{ match: "corn", count: "2 rows", req: true, note: "North half, so it doesn't shade the squash." },
				{ prefer: "pole bean", match: "bean", not: "southern|yardlong", count: "1 row", req: true, note: "Pole beans if you can get them: they climb the corn." },
				{ match: "squash|zucchini|pumpkin|melon|cantaloupe|cucumber", count: 1, req: true, note: "South end; let the vines run." }
			]
		},
		{
			id: "pizza", name: "Pizza and pasta sauce",
			blurb: "Sauce tomatoes, peppers, onions, basil and oregano for the pizza night pot.",
			roles: [
				{ match: "tomato", count: 3, req: true, note: "North edge." },
				{ herb: "basil", match: "basil", count: 4, req: true },
				{ match: "pepper", count: 2 },
				{ match: "onion", count: "1 row" },
				{ herb: "oregano", count: 1, note: "A perennial in most places: give it the bed corner." },
				{ herb: "parsley", match: "parsley", count: 2 }
			]
		},
		{
			id: "salad", name: "Salad bowl",
			blurb: "Cut-and-come-again lettuce with spinach, radishes, carrots and green onions.",
			existing: "salad",
			roles: [
				{ match: "lettuce", count: 6, req: true },
				{ match: "spinach", count: "1 row" },
				{ match: "radish", count: "1 row" },
				{ match: "carrot", count: "1 row" },
				{ match: "green onion|onion", count: "1 row" },
				{ herb: "chives", match: "chives", count: 2 },
				{ herb: "parsley", match: "parsley", count: 2 }
			]
		},
		{
			id: "pickle", name: "Pickle patch",
			blurb: "Cucumbers and dill for pickles, with beans for dilly beans and onions for the brine jar.",
			roles: [
				{ match: "cucumber", count: 2, req: true, note: "On a trellis along the north edge." },
				{ herb: "dill", match: "dill", count: 3, req: true },
				{ match: "bean", not: "southern", count: "1 row" },
				{ match: "onion", count: "1 row" }
			]
		},
		{
			id: "soup", name: "Soup pot and root cellar",
			blurb: "Keepers for winter soups: roots, onions, cabbage, greens and potatoes where they grow.",
			roles: [
				{ match: "carrot|beet", count: "2 rows", req: true },
				{ match: "onion", count: "1 row" },
				{ match: "cabbage", count: 2 },
				{ match: "kale|collard|chard", count: 2 },
				{ match: "potato", not: "sweet", count: 3 },
				{ herb: "thyme", count: 1 },
				{ herb: "parsley", match: "parsley", count: 2 }
			]
		}
	],
	themeCover: "cover|indoors|plastic|tunnel|protected",

	missingNatives: "No native food plant with a growing source for this region yet. The tier lists still hold sourced picks.",
	missingExotics: "No sourced \"stretch\" pick for this region yet. Better a blank than a guess."
};
