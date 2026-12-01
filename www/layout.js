// Haven Food 1/8 acre layout (Haven Food 2.1) - Project Haven. Author: kultrshok × Twig
// A basic sketch of the picked food forest on an average 1/8 acre lot, drawn by app.js layoutCard().
// The sketch's own dimensions (lot shape, path widths, band depths) are drawing choices and the page says so;
// every placement rule and spacing number below carries its source.
// Data checked: November 2026.

window.HF_LAYOUT = {

	sources: {
		"vce-426312": {
			cite: "Niemiera, A. X. Planning the Vegetable Garden (426-312). Virginia Cooperative Extension, Virginia Tech.",
			url: "https://pubs.ext.vt.edu/426/426-312.html"
		},
		"umd-kitchen": {
			cite: "Kitchen garden: selecting a site for a vegetable garden. University of Maryland Extension, updated March 2024.",
			url: "https://extension.umd.edu/node/919"
		},
		"ua-az1916": {
			cite: "Schuch, U. K. & McCormick, B. G. Landscape Management Practices to Optimize Passive Rainwater Harvesting and Plant Health (AZ1916). University of Arizona Cooperative Extension, 2021.",
			url: "https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1916-2021.pdf"
		}
	},

	// the lot: 15.2 × 33.3 m (50 × 109 ft) = 506 m² (5,450 ft²), long side north to south
	lot: { w: 15.2, l: 33.3, name: "15.2 × 33.3 m (50 × 109 ft)", wName: "15.2 m (50 ft)" },
	// band depths from the north edge, in metres (drawing choices)
	bands: { forest: 13, buffer: 1, edge: 1, path: 0.9, herbW: 6.1, herbD: 1.2 },
	// regions where the water note is about rain basins
	basinRegions: ["low", "high", "mountain"],

	rules: [
		{ text: "Tall and trellised plants go on the north side so they don't shade shorter ones; perennial plantings go to one side, where digging the beds won't disturb them.", src: ["vce-426312"] },
		{ text: "Keep the south side clear of trees and tall things so the beds get at least six hours of full sun.", src: ["umd-kitchen"] },
		{ text: "Don't put the vegetable beds right next to trees and shrubs: they compete for water and nutrients and shade the beds. The path between the forest and the beds is that gap.", src: ["vce-426312"] },
		{ text: "Herbs near the kitchen door are easy to pick, and a 6.1 × 1.2 m (20 × 4 ft) herb strip is generally big enough for a variety of herbs.", src: ["umd-herbs", "psu-herbs"] },
		{ text: "Fruit does best in full sun.", src: ["okstate-hla6222"] }
	],

	water: {
		basin: { text: "Roof water can run from the gutter down a downspout onto a splash pad and into a basin. Basins for trees sit near and beyond the edge of the canopy (the drip line).", src: ["ua-az1916"] },
		other: { text: "Fruit plantings belong close to a water source.", src: ["okstate-hla6222"] }
	},

	// Oklahoma State's home fruit spacing table, distance between plants
	spacing: {
		src: ["okstate-hla6222"],
		rows: [
			["Apple, dwarf", "2.4 to 4.3 m (8 to 14 ft)"],
			["Apple, semi-dwarf", "4.6 to 6.1 m (15 to 20 ft)"],
			["Apple, standard", "7.6 to 9.1 m (25 to 30 ft)"],
			["Peach, nectarine, plum, cherry, apricot", "6.1 m (20 ft)"],
			["Pear", "7.6 m (25 ft)"],
			["Fig", "2.4 to 3 m (8 to 10 ft)"],
			["Persimmon, Asian", "3.7 to 4.6 m (12 to 15 ft)"],
			["Blueberry, highbush", "1.2 × 1.8 m (4 × 6 ft)"],
			["Blackberry, erect", "0.9 × 2.4 m (3 × 8 ft)"],
			["Strawberry", "0.6 × 1.2 m (2 × 4 ft)"]
		]
	}
};
