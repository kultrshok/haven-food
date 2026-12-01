// Haven Food plan data - Project Haven. Author: kultrshok × Twig
// Every option and card lists the sources it was built from (ids in HF.sources).
// Editing rule: a fact goes in only if one of the listed sources says it. No doses, ever.
// Data checked: November 2026.

window.HF = {
	version: "2.0",
	checked: "November 2026",

	// ---------------------------------------------------------------- Canada (Haven Food 2.0)
	// fallback when fsas.js is missing: a postal code's first letter names the area (Canada Post).
	// zone is Canada's own hardiness zone (NRCan 1991-2020), not the USDA scale.
	canada: {
		M: { area: "Metropolitan Toronto", place: "Toronto", zone: "7a", region: "goldenhorseshoe", src: ["canadapost-fsa", "nrcan-municipality"] }
	},

	// ---------------------------------------------------------------- sources
	// url is set only where the exact address was confirmed; the rest name the
	// publication number so it can be found on the publisher's site.
	sources: {
		"ua-az1269": {
			cite: "Bradley, L. & Maurer, M. Deciduous Fruit & Nuts for the Low Desert (AZ1269). University of Arizona Cooperative Extension, revised May 2025.",
			url: "https://extension.arizona.edu/publication/deciduous-fruit-and-nuts-low-desert"
		},
		"ua-az1001": {
			cite: "Citrus Varieties for the Low Desert (AZ1001). University of Arizona Cooperative Extension.",
			find: "extension.arizona.edu/pubs, search AZ1001"
		},
		"ua-pomegranate": {
			cite: "Growing Pomegranates in the Low Desert. University of Arizona Cooperative Extension.",
			find: "extension.arizona.edu/pubs, search pomegranate"
		},
		"ua-az1005": {
			cite: "Umeda, K. Vegetable Planting Calendar for Maricopa County (AZ1005). University of Arizona Cooperative Extension, revised September 2018.",
			url: "https://extension.arizona.edu/pubs/vegetable-planting-calendar-maricopa-county"
		},
		"ua-az1615": {
			cite: "Bealmear, S. R. & Nolte, K. D. Planting and Harvesting Calendar for Gardeners in Yuma County (AZ1615). University of Arizona Cooperative Extension, reviewed March 2020.",
			url: "https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1615-2020.pdf"
		},
		"ua-whitefly": {
			cite: "Whiteflies in the home garden (fact sheet). University of Arizona Cooperative Extension.",
			find: "extension.arizona.edu/pubs, search whitefly"
		},
		"ua-az1162": {
			cite: "Young, D., Call, R. E., Kilby, M. & DeGomez, T. Backyard Fruit Production at Elevations 3,500 to 6,000 Feet (AZ1162). University of Arizona Cooperative Extension, 2015.",
			url: "https://www.extension.arizona.edu/publication/backyard-fruit-production-elevations-3500-6000-feet"
		},
		"nmsu-h310": {
			cite: "Fruits and Nuts for New Mexico Orchards (Guide H-310). New Mexico State University Cooperative Extension, 2014.",
			url: "https://pubs.nmsu.edu/_h/H310/"
		},
		"nmsu-h340": {
			cite: "Yao, S. Jujube cultivars for New Mexico (Guide H-340). New Mexico State University Cooperative Extension, December 2025.",
			url: "https://pubs.nmsu.edu/_h/H340/"
		},
		"nmsu-h326": {
			cite: "Minor Small Fruit Crops for New Mexico Gardens (Guide H-326). New Mexico State University Cooperative Extension, 2019.",
			url: "https://pubs.nmsu.edu/_h/H326/"
		},
		"nmsu-cr457b": {
			cite: "Walker, S. & Joukhadar, I. Growing Zones, Recommended Crop Varieties, and Planting and Harvesting Information for Home Vegetable Gardens in New Mexico (Circular 457-B). New Mexico State University, revised January 2026.",
			url: "https://pubs.nmsu.edu/_circulars/CR457B/"
		},
		"nmsu-h221": {
			cite: "Dickerson, G. W. Spices and Herbs for the Home Garden (Guide H-221). New Mexico State University Cooperative Extension.",
			url: "https://pubs.nmsu.edu/_h/H221/"
		},
		"nmsu-h106": {
			cite: "Goldberg, N. & Lujan, P. Curly Top Virus (Guide H-106). New Mexico State University Cooperative Extension, revised.",
			url: "https://pubs.nmsu.edu/_h/H106/"
		},
		"nmsu-swyg-shade": {
			cite: "Undercover Tomatoes. Southwest Yard & Garden, New Mexico State University, June 1, 2019.",
			url: "https://swyg.nmsu.edu/2019/060119.html"
		},
		"csu-7248": {
			cite: "Shonle, I. Vegetable Gardening in the Mountains (Fact Sheet 7.248). Colorado State University Extension, 2020, updated 2026.",
			url: "https://extension.colostate.edu/resource/vegetable-gardening-in-the-mountains"
		},
		"csu-771": {
			cite: "Fruit tree pollination (CMG GardenNotes #771). Colorado State University Extension.",
			find: "cmg.extension.colostate.edu, GardenNotes #771"
		},
		"csu-cherries": {
			cite: "Cherries (PlantTalk Colorado). Colorado State University Extension.",
			find: "planttalk.colostate.edu, search cherries"
		},
		"csu-7005": {
			cite: "Currants, Gooseberries and Jostaberries (Fact Sheet 7.005). Colorado State University Extension.",
			url: "https://extension.colostate.edu/resource/currants-gooseberries-and-jostaberries/"
		},
		"csu-7423": {
			cite: "Klett, J., Cox, R., Shonle, I. & Henson, Y. Trees and Shrubs for Mountain Areas (Fact Sheet 7.423). Colorado State University Extension, 2005, reviewed August 2025.",
			url: "https://extension.colostate.edu/resource/trees-and-shrubs-for-mountain-areas/"
		},
		"ucanr-citrus-alt": {
			cite: "Fruit Trees: What to Plant. Alternatives to Citrus in the Fight Against ACP/HLB, UC Master Gardeners of Los Angeles County, UC ANR.",
			url: "https://ucanr.edu/node/139083"
		},
		"ucanr-feijoa": {
			cite: "Connell, J. Feijoa for Home Landscapes. The Real Dirt, UC Master Gardeners of Butte County, UC ANR.",
			url: "https://ucanr.edu/node/166965"
		},
		"ucmg-pineapple-guava": {
			cite: "Pineapple Guava. UC Master Gardener Program of Sonoma County, UC ANR.",
			url: "https://ucanr.edu/node/125124"
		},
		"ucsd-planting": {
			cite: "Lazaneo, V. Vegetable Garden Planting Guide for San Diego County. UC Master Gardeners of San Diego County, UC ANR, 2026.",
			url: "https://ucanr.edu/site/uc-master-gardener-program-san-diego-county/article/vegetable-garden-planting-guide-san-diego"
		},
		"ucipm-snails": {
			cite: "Wilen, C. A. & Flint, M. L. Pest Notes: Snails and Slugs (Publication 7427). UC Statewide IPM Program, revised March 2018.",
			url: "https://ipm.ucanr.edu/home-and-landscape/snails-and-slugs/pest-notes"
		},
		"ucmg-oc-snails": {
			cite: "Snails & Slugs (flyer). UC Cooperative Extension Master Gardeners of Orange County.",
			url: "https://www.ucanr.edu/media/238170"
		},
		"ucipm-alyssum": {
			cite: "Sweet alyssum and hoverflies for aphid control. UC Statewide IPM Program.",
			find: "ipm.ucanr.edu, search sweet alyssum hoverflies"
		},
		"ucipm-bagrada": {
			cite: "Pest Notes: Bagrada Bug. UC Statewide IPM Program.",
			find: "ipm.ucanr.edu, search Bagrada bug"
		},
		"umn-companion": {
			cite: "Hoidal, N. Companion planting: what the research says. University of Minnesota Extension, 2026.",
			find: "extension.umn.edu, search companion planting"
		},
		"lsu-marigold": {
			cite: "Marigolds and root-knot nematodes. LSU AgCenter.",
			find: "lsuagcenter.com, search marigold nematodes"
		},
		"usu-trapcrop": {
			cite: "Blue Hubbard squash as a perimeter trap crop. Utah State University Extension / Lincoln University Cooperative Extension.",
			find: "extension.usu.edu, search Blue Hubbard trap crop"
		},
		"nccih-garlic": {
			cite: "Garlic. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/garlic"
		},
		"nccih-chamomile": {
			cite: "Chamomile. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/chamomile"
		},
		"nccih-lavender": {
			cite: "Lavender. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/lavender"
		},
		"nccih-sage": {
			cite: "Sage. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/sage"
		},
		"nccih-peppermint": {
			cite: "Peppermint Oil. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/peppermint-oil"
		},
		"nccih-echinacea": {
			cite: "Echinacea. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/echinacea"
		},
		"nccih-elder": {
			cite: "European Elder. National Center for Complementary and Integrative Health (NIH).",
			url: "https://www.nccih.nih.gov/health/european-elder"
		},
		"mskcc-calendula": {
			cite: "Calendula. About Herbs, Memorial Sloan Kettering Cancer Center.",
			url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/calendula"
		},
		"medline-calendula": {
			cite: "Calendula. MedlinePlus, National Library of Medicine (NIH).",
			url: "https://medlineplus.gov/druginfo/natural/235.html"
		},
		"nih-livertox-lemonbalm": {
			cite: "Lemon Balm. LiverTox: Clinical and Research Information on Drug-Induced Liver Injury, NIDDK (NIH), updated February 2024.",
			url: "https://www.ncbi.nlm.nih.gov/books/NBK600583/"
		},
		"nih-lactmed-lemonbalm": {
			cite: "Lemon Balm. Drugs and Lactation Database (LactMed), National Library of Medicine (NIH), revised April 2021.",
			url: "https://www.ncbi.nlm.nih.gov/books/n/lactmed/LM926/"
		},
		"nmsu-h324": {
			cite: "Yao, S. & Flynn, R. Home Garden Strawberry Production in New Mexico (Guide H-324). New Mexico State University Cooperative Extension.",
			url: "https://pubs.nmsu.edu/_h/H324/index.html"
		},
		"csu-7000": {
			cite: "Hughes, H. et al. Strawberries for the Home Garden (Fact Sheet 7.000). Colorado State University Extension, 1993, reviewed August 2025.",
			url: "https://extension.colostate.edu/resource/strawberries-for-the-home-garden/"
		},
		"csu-7413": {
			cite: "Shonle, I. Ground Covers and Rock Garden Plants for Mountain Communities (Fact Sheet 7.413). Colorado State University Extension, 2008, reviewed August 2025.",
			url: "https://extension.colostate.edu/topic-areas/yard-garden/ground-covers-and-rock-garden-plants-for-mountain-communities-7-413/"
		},
		"ucipm-strawberry": {
			cite: "Strawberry: Time to Plant. UC Statewide IPM Program, updated September 2025.",
			url: "https://ipm.ucanr.edu/home-and-landscape/time-to-plant/"
		},
		"ucipm-strawberry-tips": {
			cite: "Cultural Tips for Growing Strawberry. UC Statewide IPM Program.",
			url: "https://ipm.ucanr.edu/home-and-landscape/cultural-tips-for-growing-strawberry/"
		},
		"ucipm-mulberry": {
			cite: "Mulberry. UC Statewide IPM Program, Home and Landscape.",
			url: "https://ipm.ucanr.edu/home-and-landscape/mulberry/"
		},
		"ufifas-mulberry": {
			cite: "Mulberry. Gardening Solutions, University of Florida IFAS Extension.",
			url: "https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/mulberry.html"
		},
		"nmsu-swyg-mulberry": {
			cite: "Smith, C. W. Yard and Garden, September 24, 2011 (mulberry as a shade tree). Southwest Yard & Garden, New Mexico State University.",
			url: "https://swyg.nmsu.edu/2011/092411.html"
		},
		"nmsu-swyg-redmulberry": {
			cite: "Yard and Garden, July 20, 2013 (mulberry seedlings). Southwest Yard & Garden, New Mexico State University.",
			url: "https://swyg.nmsu.edu/2013/072013.html"
		},
		"phx-39-9": {
			cite: "City of Phoenix City Code, Sec. 39-9 (olive and mulberry trees).",
			url: "https://www.codepublishing.com/AZ/Phoenix/39-9"
		},
		"tempe-trees": {
			cite: "City of Tempe Zoning and Development Code 4-702 F.3, Prohibited Trees.",
			url: "https://www.tempe.gov/government/community-development/code-compliance-open-m-i-n-d/business-owner/violations/landscape/trees"
		},
		"pima-7-41": {
			cite: "Pima County Code, Chapter 7.41 (Pollen control: Bermuda grass, mulberry and olive trees).",
			url: "https://codelibrary.amlegal.com/codes/pimacounty/latest/pimacounty_az/0-0-0-3069"
		},
		"clark-aqr44": {
			cite: "Clark County Air Quality Regulations, Section 44: Prohibitions on Planting, Selling, or Offering to Sell Fruitless Mulberry and European Olive Trees, amended August 3, 2021.",
			url: "https://files.clarkcountynv.gov/Environmental Sustainability/Current Rules and Regulations/Recently Adopted/SECT44_20210803.pdf"
		},
		"abq-pollen": {
			cite: "City of Albuquerque, Restricted Trees for Pollen Control (Pollen Control Ordinance, Sec. 9-12).",
			url: "https://www.cabq.gov/airquality/stay-healthy/restricted-trees"
		},
		"prism-phzm": {
			cite: "USDA-ARS & PRISM Climate Group, Oregon State University. 2023 USDA Plant Hardiness Zone Map, ZIP code listing (CSV).",
			url: "https://prism.oregonstate.edu/phzm"
		},
		"xerces-sonoran": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Southwest Sonoran Desert. The Xerces Society for Invertebrate Conservation, 2023 (22-031_01).",
			url: "https://xerces.org/sites/default/files/publications/22-031_01_NPPBI%E2%80%94SWSonoranDesert_web.pdf"
		},
		"xerces-chihuahuan": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Southwest Chihuahuan Desert. The Xerces Society for Invertebrate Conservation, 2023 (22-034_01).",
			url: "https://xerces.org/sites/default/files/publications/22-034_01_NPPBI%E2%80%94SWChihuahuanDesert_web.pdf"
		},
		"xerces-mountains": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Southwest Arizona/New Mexico Mountains. The Xerces Society for Invertebrate Conservation, 2023 (22-032_01).",
			url: "https://www.xerces.org/sites/default/files/publications/22-032_01_NPPBI%E2%80%94SWAZNMMountains_web.pdf"
		},
		"nmsu-h169": {
			cite: "Bennett, A. (rev.). Using Insectary Plants to Attract and Sustain Beneficial Insects for Biological Pest Control. Guide H-169, New Mexico State University.",
			url: "https://pubs.nmsu.edu/_h/H169/"
		},
		"ucipm-insectary": {
			cite: "Insectary Plants. UC Statewide Integrated Pest Management Program, University of California.",
			url: "https://ipm.ucanr.edu/environmental-protection-and-pesticide-stewardship/insectary-plants/"
		},
		"ucmg-natives": {
			cite: "Burhenn, P. Easy-to-grow California native plants that attract beneficial insects. UC Master Gardeners, UC Agriculture and Natural Resources.",
			url: "https://ucanr.edu/node/129759"
		},
		"csu-5616": {
			cite: "Arathi, H.S., D. Davidson and L. Mason. Creating Pollinator Habitat. Fact Sheet 5.616, Colorado State University Extension, 2018.",
			find: "extension.colostate.edu, search Creating Pollinator Habitat 5.616"
		},
		"ucanr-8560": {
			cite: "Alsop, J.A. et al. Poisonous Plants. ANR Publication 8560, University of California Agriculture and Natural Resources, 2016.",
			url: "https://class.ucanr.edu/sites/default/files/2020-08/331780.pdf"
		},
		"ucanr-toxic-list": {
			cite: "Toxic Plants (by common name). Safe and Poisonous Garden Plants, University of California.",
			url: "https://ccfruitandnuts.ucanr.edu/sites/default/files/2022-02/363609.pdf"
		},
		"clemson-small": {
			cite: "Burgess, L. Small-Scale Gardening. Home & Garden Information Center, Clemson Cooperative Extension, 2022.",
			url: "https://hgic.clemson.edu/small-scale-gardening"
		},
		"umass-raised": {
			cite: "Raised Beds. UMass Extension Home Lawn & Garden fact sheet, University of Massachusetts Amherst.",
			url: "https://www.umass.edu/agriculture-food-environment/home-lawn-garden/fact-sheets/raised-beds"
		},
		"ksu-mf315": {
			cite: "Upham, W. and R. McMahon. Vegetable Garden Planting Guide. MF315 (revised), K-State Research and Extension, 2023.",
			url: "https://bookstore.ksre.ksu.edu/download/vegetable-garden-planting-guide-revised_MF315"
		},
		"tamu-keyhole": {
			cite: "Keyhole Gardens (brochure). Texas A&M AgriLife Extension Service, 2017.",
			find: "agrilife.org, search keyhole garden"
		},
		"sdsu-keyhole": {
			cite: "Reints, V. and R. Buterbaugh. Keyhole Gardens. SDSU Extension, South Dakota State University, 2025.",
			url: "https://extension.sdstate.edu/keyhole-gardens"
		},
		"uky-asc233": {
			cite: "Backyard flock management (ASC-233). University of Kentucky Cooperative Extension Service.",
			url: "https://publications.ca.uky.edu/files/ASC233.pdf"
		},
		"uky-ducks": {
			cite: "Jacob, J. Feeding Ducks for Egg Production in Small Flocks. University of Kentucky, Small and Backyard Poultry (poultry.extension.org).",
			url: "https://poultry.extension.org/articles/poultry-management/nutrition/feeding-ducks/"
		},
		"csu-poultry": {
			cite: "Enos, H. Practical Feeding Methods for Small Poultry Flocks. Colorado State University Extension, 2019.",
			url: "https://extension.colostate.edu/resource/practical-feeding-methods-for-small-poultry-flocks/"
		},
		"pnw477": {
			cite: "Hermes, J.C. How to Feed Your Laying Hens. PNW 477, Oregon State University, University of Idaho and Washington State University, 2016.",
			url: "https://extension.oregonstate.edu/catalog/pub/pnw-477-how-feed-your-laying-hens"
		},
		"vca-chickens": {
			cite: "Rich, G. Chickens: Diets for All Life Stages. VCA Animal Hospitals.",
			url: "https://vcahospitals.com/know-your-pet/chickens-diets-for-all-life-stages"
		},
		"ncsu-poultry-toxic": {
			cite: "Crump, L. Is Your Backyard Chicken-Proof? NC State Extension, Richmond County Center, 2014 (updated 2021).",
			url: "https://richmond.ces.ncsu.edu/2014/09/extensionyourservice-is-your-backyard-chicken-proof"
		},
		"ctahr-hc4": {
			cite: "Chia, C. L. & Evans, D. O. Avocado (HC-4). College of Tropical Agriculture and Human Resources (CTAHR), University of Hawaiʻi at Mānoa, January 1997.",
			url: "https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/hc-4.pdf"
		},
		"ctahr-hc1": {
			cite: "Lychee (HC-1). CTAHR, University of Hawaiʻi at Mānoa, January 1997.",
			find: "ctahr.hawaii.edu free publications, search HC-1"
		},
		"ctahr-hc2": {
			cite: "Mango (HC-2). CTAHR, University of Hawaiʻi at Mānoa, January 1997.",
			find: "ctahr.hawaii.edu free publications, search HC-2"
		},
		"ctahr-hc3": {
			cite: "Poha (HC-3). CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu free publications, search HC-3"
		},
		"ctahr-fn14": {
			cite: "Ebesu, R. & Evans, D. O. Citrus (F&N-14). CTAHR, University of Hawaiʻi at Mānoa, June 2008.",
			url: "https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/F_N-14.pdf"
		},
		"ctahr-banana": {
			cite: "Banana. Crop Knowledge Master, CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu, search Crop Knowledge Master banana"
		},
		"ctahr-breadfruit": {
			cite: "Meilleur, B. A. et al. Hawaiian Breadfruit: Ethnobotany, Nutrition, and Human Ecology. CTAHR, University of Hawaiʻi at Mānoa, 2004.",
			url: "https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/breadfruit.pdf"
		},
		"ctahr-fn5": {
			cite: "Chia, C. L. & Manshardt, R. M. Papaya (F&N-5). CTAHR, University of Hawaiʻi at Mānoa, October 2001.",
			find: "scholarspace.manoa.hawaii.edu, search F&N-5 papaya"
		},
		"ctahr-hgv1": {
			cite: "Carrots (HGV-1). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, January 1997.",
			find: "ctahr.hawaii.edu free publications, search HGV-1"
		},
		"ctahr-hgv2": {
			cite: "Lettuce (HGV-2). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, April 2000.",
			find: "ctahr.hawaii.edu free publications, search HGV-2"
		},
		"ctahr-hgv3": {
			cite: "Bell Pepper (HGV-3). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, January 1997.",
			find: "ctahr.hawaii.edu free publications, search HGV-3"
		},
		"ctahr-hgv4": {
			cite: "Brewbaker, J. L. Sweet Corn (HGV-4). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, August 2008.",
			find: "ctahr.hawaii.edu free publications, search HGV-4"
		},
		"ctahr-hgv5": {
			cite: "Ebesu, R. Tomato (HGV-5). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, May 2004.",
			find: "ctahr.hawaii.edu free publications, search HGV-5"
		},
		"ctahr-hgv6": {
			cite: "Broccoli (HGV-6). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, January 1997.",
			find: "ctahr.hawaii.edu free publications, search HGV-6"
		},
		"ctahr-hgv7": {
			cite: "Cauliflower (HGV-7). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu free publications, search HGV-7"
		},
		"ctahr-hgv8": {
			cite: "Beans (HGV-8). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, May 2004.",
			find: "ctahr.hawaii.edu free publications, search HGV-8"
		},
		"ctahr-hgv11": {
			cite: "Edible-Podded Pea (HGV-11). Home Garden Vegetables series, CTAHR, University of Hawaiʻi at Mānoa, May 2004.",
			find: "ctahr.hawaii.edu free publications, search HGV-11"
		},
		"ctahr-rlw": {
			cite: "Nazario-Leary, C. Rat Lungworm Disease: what gardeners can do. UH Master Gardener newsletter, CTAHR, University of Hawaiʻi at Mānoa, 2017.",
			url: "https://www3.ctahr.hawaii.edu/uhmg/news/V20-RatLungWorm-2017.pdf"
		},
		"ctahr-fst35": {
			cite: "Saulo, A. A. Washing fresh produce (FST-35). CTAHR, University of Hawaiʻi at Mānoa, March 2009.",
			find: "ctahr.hawaii.edu free publications, search FST-35"
		},
		"ctahr-fruitfly": {
			cite: "Fruit flies in the home garden. UH Master Gardeners, Maui County, CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu/uhmg, search fruit fly"
		},
		"ctahr-floral": {
			cite: "Hawaii floral visitors: plants for pollinators and beneficial insects. Pollinator program, CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu, search Hawaii floral visitors"
		},
		"ctahr-uhmg-faq": {
			cite: "Beneficial insects FAQ. UH Master Gardener Program, CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu/uhmg, search beneficial insects"
		},
		"ctahr-natives": {
			cite: "Native Pollinator Garden. Urban Garden Center, CTAHR, University of Hawaiʻi at Mānoa.",
			find: "ctahr.hawaii.edu, search native pollinator garden"
		},
		"osu-ec819": {
			cite: "Olsen, J. Growing Tree Fruits and Nuts in the Home Orchard (EC 819). Oregon State University Extension, revised January 2025.",
			find: "extension.oregonstate.edu, search EC 819"
		},
		"wsu-eb0937": {
			cite: "Moulton, G. A. & King, J. Fruit varieties for home gardens in western Washington (EB0937). Washington State University Extension.",
			find: "pubs.extension.wsu.edu, search EB0937"
		},
		"pnw656": {
			cite: "Growing Blueberries in Your Home Garden (PNW 656). Pacific Northwest Extension (OSU, WSU, UI), 2014, revised 2024.",
			find: "extension.oregonstate.edu, search PNW 656"
		},
		"pnw655": {
			cite: "Growing Raspberries in Your Home Garden (PNW 655). Pacific Northwest Extension (OSU, WSU, UI).",
			find: "extension.oregonstate.edu, search PNW 655"
		},
		"osu-ec1307": {
			cite: "Growing Strawberries in Your Home Garden (EC 1307). Oregon State University Extension, July 2020.",
			find: "extension.oregonstate.edu, search EC 1307"
		},
		"osu-ec1618": {
			cite: "Strawberry cultivars (EC 1618). Oregon State University Extension, January 2025.",
			find: "extension.oregonstate.edu, search EC 1618"
		},
		"osu-ec871": {
			cite: "Vegetable Gardening in Oregon (EC 871). Oregon State University Extension, revised March 2023.",
			find: "extension.oregonstate.edu, search EC 871"
		},
		"osu-em9155": {
			cite: "Slugs (EM 9155). Oregon State University Extension, revised April 2021.",
			find: "extension.oregonstate.edu, search EM 9155"
		},
		"osu-swd": {
			cite: "Spotted wing drosophila. Solve Pest Problems, Oregon State University Extension.",
			find: "solvepestproblems.oregonstate.edu, search spotted wing drosophila"
		},
		"wsda-applemaggot": {
			cite: "Apple maggot quarantine. Washington State Department of Agriculture.",
			find: "agr.wa.gov, search apple maggot quarantine"
		},
		"pnw550": {
			cite: "Gredler, G. Insectary plants for the home garden (PNW 550). Pacific Northwest Extension, July 2001.",
			find: "extension.oregonstate.edu, search PNW 550"
		},
		"xerces-maritime": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Maritime Northwest. The Xerces Society for Invertebrate Conservation (22-023_02).",
			find: "xerces.org, search Maritime Northwest plant list"
		},
		"ucmg-planting": {
			cite: "Time of Planting (California Master Gardener Handbook Table 13.2). UC Master Gardener Program, UC Agriculture and Natural Resources.",
			url: "https://ucanr.edu/program/uc-master-gardener-program/time-planting"
		},
		"ucmg-sc-fruit": {
			cite: "Fruit and nut crop pages (apple, apricot, plum, fig, citrus). UC Master Gardeners of Santa Clara County, UC ANR.",
			find: "mastergardeners.org (Santa Clara), search the fruit crop by name"
		},
		"ucipm-leafcurl": {
			cite: "Broome, J. C. & Ingels, C. A. Pest Notes: Peach Leaf Curl (Publication 7426). UC Statewide IPM Program, updated May 2012.",
			url: "https://ipm.ucanr.edu/home-and-landscape/peach-leaf-curl/pest-notes/"
		},
		"ucipm-codling": {
			cite: "Pest Notes: Codling Moth. UC Statewide IPM Program.",
			url: "https://ipm.ucanr.edu/home-and-landscape/codling-moth/pest-notes/"
		},
		"ucanr-quince": {
			cite: "Vossen, P. Quince. UC Cooperative Extension, Sonoma County, UC ANR.",
			find: "ucanr.edu, search Vossen quince"
		},
		"ui-bul867": {
			cite: "Love, S., Fallahi, E. & Noble, K. Growing Tree Fruits in Short-Season Gardens (BUL 867). University of Idaho Extension, April 2009.",
			url: "https://www.uidaho.edu/-/media/UIdaho-Responsive/Files/Extension/publications/bul/bul0867.pdf"
		},
		"ui-bul965": {
			cite: "West, A. Spring Vegetable Planting Guide for Idaho (BUL 965). University of Idaho Extension, March 2020.",
			url: "https://www.uidaho.edu/-/media/UIdaho-Responsive/Files/Extension/publications/bul/bul965.pdf"
		},
		"msu-eb0222": {
			cite: "Day, T. & Sarchet, B. Growing Fruit Trees in Montana (EB0222). Montana State University Extension, January 2015.",
			url: "https://apps.msuextension.org/publications/pub.html?sku=EB0222"
		},
		"msu-raspberries": {
			cite: "Moore-Gough, C. & Palmer, D. Growing Raspberries in Montana Gardens (MontGuide MT199804AG). Montana State University Extension, revised November 2019.",
			url: "https://www.montana.edu/extension/powderriver/documents/fruits/MT199804AG.pdf"
		},
		"msu-strawberries": {
			cite: "Moore-Gough, C. & Palmer, D. Strawberries in the Home Garden (MontGuide MT199320AG). Montana State University Extension, revised November 2019.",
			url: "https://www.montana.edu/extension/powderriver/documents/fruits/MT199320AG.pdf"
		},
		"msu-currants": {
			cite: "Growing Currants and Gooseberries in Montana (MontGuide MT199214AG). Montana State University Extension, reviewed March 2010.",
			url: "https://www.montana.edu/extension/powderriver/documents/fruits/MT199214AG.pdf"
		},
		"xerces-inland": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Inland Northwest. The Xerces Society for Invertebrate Conservation, 2023 (22-022_02).",
			url: "https://xerces.org/sites/default/files/publications/22-022_02_NPPBI%E2%80%94InlandNorthwest_web.pdf"
		},
		"ndsu-apples": {
			cite: "Best Apple Cultivars for North Dakota. NDSU Extension (Kalb, T. & Wiederholt, K.; North Dakota Department of Agriculture), reviewed 2019.",
			url: "https://www.ndsu.edu/agriculture/node/932"
		},
		"ndsu-cherryplum": {
			cite: "The Best Cherry Plum Cultivars for North Dakota. NDSU Extension (Kalb, T. & Wiederholt, K.; North Dakota Department of Agriculture), reviewed 2019.",
			url: "https://www.ndsu.edu/agriculture/extension/extension-topics/gardening-and-horticulture/fruits/best-cherry-plum-cultivars-north"
		},
		"ndsu-crec": {
			cite: "Recommendations from the Carrington REC Fruit Project. NDSU Carrington Research Extension Center, revised February 2020.",
			url: "https://www.ag.ndsu.edu/carringtonrec/archive/northern-hardy-fruit-evaluation-project/fruit-project-results/crec-fruit-recommendations"
		},
		"ndsu-evans": {
			cite: "Kalb, T. Dakota Gardener: The Best Backyard Fruit Tree. NDSU Extension.",
			url: "https://www.ag.ndsu.edu/news/columns/dakota-gardener/dakota-gardener-the-best-backyard-fruit-tree"
		},
		"sdsu-p123": {
			cite: "Burrows, R. Vegetable Gardening in South Dakota (P-00123). SDSU Extension, South Dakota State University, 2019.",
			url: "https://extension.sdstate.edu/sites/default/files/2019-08/P-00123.pdf"
		},
		"xerces-nplains": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Northern Plains. The Xerces Society for Invertebrate Conservation, 2023 (22-027_01).",
			url: "https://www.xerces.org/sites/default/files/publications/22-027_01_NPPBI%E2%80%94NorthernPlains_web.pdf"
		},
		"okstate-hla6222": {
			cite: "Hillock, D. A. & McCraw, B. D. Home Fruit Planting Guide (HLA-6222). Oklahoma State University Extension.",
			url: "https://extension.okstate.edu/fact-sheets/home-fruit-planting-guide"
		},
		"okstate-hla6004": {
			cite: "Hillock, D. & Sanders, B. Oklahoma Garden Planning Guide (HLA-6004). Oklahoma State University Extension, February 2021.",
			url: "https://extension.okstate.edu/fact-sheets/oklahoma-garden-planning-guide"
		},
		"okstate-strawberry": {
			cite: "Growing Strawberries in the Home Garden. Oklahoma State University Extension.",
			url: "https://extension.okstate.edu/fact-sheets/growing-strawberries-in-the-home-garden"
		},
		"okstate-treepests": {
			cite: "Mulder, P., Olson, J. & Hillock, D. Home Tree Fruit Production and Pest Management. Oklahoma State University Extension.",
			url: "https://extension.okstate.edu/fact-sheets/home-tree-fruit-production-and-pest-management"
		},
		"xerces-splains": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Southern Plains. The Xerces Society for Invertebrate Conservation, 2023 (22-030_01).",
			url: "https://xerces.org/sites/default/files/publications/22-030_01_NPPBI%E2%80%94SouthernPlains_web.pdf"
		},
		"umn-apples": {
			cite: "Schuh, M. & Wimmer, M. et al. Growing apples in the home garden. University of Minnesota Extension, reviewed 2026.",
			url: "https://extension.umn.edu/fruit/growing-apples"
		},
		"umn-stonefruit": {
			cite: "Hoover, E. E., Tepe, E. S. & Foulk, D. Growing stone fruits in the home garden. University of Minnesota Extension, reviewed 2026.",
			url: "https://extension.umn.edu/fruit/growing-stone-fruits-home-garden"
		},
		"umn-raspberries": {
			cite: "Growing raspberries in the home garden. University of Minnesota Extension, reviewed 2026.",
			url: "https://extension.umn.edu/fruit/growing-raspberries-home-garden"
		},
		"umn-vegplanting": {
			cite: "Weisenhorn, J., Fritz, V. A. & Trott, R. Planting the vegetable garden. University of Minnesota Extension, reviewed 2026.",
			url: "https://extension.umn.edu/planting-and-growing-guides/planting-vegetable-garden"
		},
		"xerces-greatlakes": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Great Lakes. The Xerces Society for Invertebrate Conservation, 2023 (22-021_01).",
			url: "https://www.xerces.org/sites/default/files/publications/22-021_01_NPPBI%E2%80%94GreatLakes_web.pdf"
		},
		"xerces-midwest": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Midwest. The Xerces Society for Invertebrate Conservation, 2023 (22-025_01).",
			url: "https://www.xerces.org/sites/default/files/publications/22-025_01_NPPBI%E2%80%94Midwest_web.pdf"
		},
		"xerces-northeast": {
			cite: "Pollinator Plants: Northeast Region. The Xerces Society for Invertebrate Conservation, 2014.",
			url: "https://projects.sare.org/media/pdf/1/0/8/10853-4-northeastplantlist_web.pdf"
		},
		"mu-g6022": {
			cite: "Cabrera-Garcia, J. & Warmund, M. Apple Cultivars and Their Uses (G6022). University of Missouri Extension, 2017, reviewed March 2026.",
			url: "https://extension.missouri.edu/publications/g6022"
		},
		"uky-hortfact3003": {
			cite: "Strang, J., Durham, R., Wilson, P., Wright, S. & Becker, D. Home Fruit Variety Recommendations, 2019 (HortFact 3003). University of Kentucky Cooperative Extension.",
			url: "https://horticulture.mgcafe.uky.edu/sites/horticulture.ca.uky.edu/files/HortFact3003.pdf"
		},
		"purdue-ho186": {
			cite: "Lerner, R. Indiana Vegetable Planting Calendar (HO-186-W). Purdue Extension, December 2020.",
			url: "https://www.extension.purdue.edu/extmedia/HO/HO-186-W.pdf"
		},
		"uvm-scab": {
			cite: "Scab-Resistant Apples. UVM Extension Fruit Program, University of Vermont (Northeast Sustainable Apple Project).",
			url: "https://uvm.edu/d10-files/documents/2024-06/Scab-Resistant-Apples.pdf"
		},
		"cornell-fruit": {
			cite: "Cramer, C., Bushway, L., Merwin, I. & Reisinger, R. Cornell Guide to Growing Fruit at Home. Cornell Cooperative Extension.",
			url: "https://dlc.cce.cornell.edu/pluginfile.php/376731/mod_resource/content/2/Cornell%20Guide%20to%20Growing%20Fruit.pdf"
		},
		"unh-vegtiming": {
			cite: "Growing Vegetables: When to Plant Your Vegetable Garden (fact sheet). UNH Extension, 2016, updated October 2025.",
			url: "https://extension.unh.edu/resource/growing-vegetables-when-plant-your-vegetable-garden-fact-sheet"
		},
		"unh-blueberries": {
			cite: "DeLisle, J. Blueberries for the Home Garden. UNH Extension, April 2017.",
			url: "https://extension.unh.edu/node/1584"
		},
		"umd-apples": {
			cite: "Traunfeld, J. Growing Apple and Pear Trees in a Home Garden. University of Maryland Extension, updated January 2026.",
			url: "https://extension.umd.edu/resource/growing-apple-and-pear-trees-home-garden"
		},
		"vce-426331": {
			cite: "Jadrnicek, S. & Hessler, A. Virginia's Home Garden Vegetable Planting Guide: Recommended Planting Dates and Amounts to Plant (426-331, SPES-673P). Virginia Cooperative Extension, May 2025.",
			url: "https://pubs.ext.vt.edu/426/426-331/426-331.html"
		},
		"xerces-midatlantic": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Mid-Atlantic. The Xerces Society for Invertebrate Conservation, 2023 (22-024_01).",
			url: "https://xerces.org/sites/default/files/publications/22-024_01_NPPBI%E2%80%94Mid-Atlantic_web.pdf"
		},
		"xerces-southeast": {
			cite: "Native Plants for Pollinators & Beneficial Insects: Southeast. The Xerces Society for Invertebrate Conservation, 2023 (22-029_01).",
			find: "xerces.org, search Native Plants for Pollinators Southeast (22-029_01)"
		},
		"ncsu-treefruit": {
			cite: "Parker, M. Producing Tree Fruit for Home Use. NC State Extension, 2014.",
			url: "https://content.ces.ncsu.edu/producing-tree-fruit-for-home-use"
		},
		"ncsu-smallfruit": {
			cite: "Small Fruits (Chapter 14), North Carolina Extension Gardener Handbook. NC State Extension.",
			url: "https://content.ces.ncsu.edu/14-small-fruits"
		},
		"uga-b577": {
			cite: "Vegetable planting chart, from Home Garden Vegetables (Bulletin 577). University of Georgia Cooperative Extension.",
			url: "https://site.extension.uga.edu/colquittag/files/2025/05/B577PlantingChart.pdf"
		},
		"tamu-smith": {
			cite: "Grant, G. & Perkins, C. Fruit and Nut List (Smith County), 2019. Texas A&M AgriLife Extension.",
			url: "https://agrilifeextension.tamu.edu/wp-content/uploads/2025/05/Fruit-and-Nut-list-2019.pdf"
		},
		"uf-sp103": {
			cite: "Park Brown, S., Saracino, T., Williams, L. & Treadwell, D. Florida Vegetable Gardening Guide (SP 103 / VH021). UF/IFAS Extension, 2025.",
			url: "https://edis.ifas.ufl.edu/publication/VH021"
		},
		"uf-mg248": {
			cite: "Williamson, J. G., Crane, J. H., Vashisth, T. & Sarkhosh, A. Dooryard Fruit Varieties (MG248). UF/IFAS Extension.",
			url: "https://edis.ifas.ufl.edu/publication/mg248"
		},
		"uf-homecitrus": {
			cite: "Selecting a Citrus Tree. UF/IFAS Citrus in the Home Landscape, Citrus Research and Education Center.",
			url: "https://crec.ifas.ufl.edu/home-citrus/selecting-a-citrus-tree/"
		},
		"uaf-hga38": {
			cite: "Matney, C. (originally Vandre, W.). Growing Tree Fruits in Alaska (HGA-00038). University of Alaska Fairbanks Cooperative Extension Service, reviewed August 2020.",
			url: "https://www.uaf.edu/ces/publications/database/gardening/growing-tree-fruits.php"
		},
		"uaf-hga31": {
			cite: "Brown, S. Recommended Variety List for Southcentral Alaska (HGA-00031). University of Alaska Fairbanks Cooperative Extension Service, reviewed October 2019.",
			url: "https://www.uaf.edu/ces/publications/database/gardening/recommended-variety-southcentral.php"
		},
		"uaf-hga134": {
			cite: "Brown, S. (originally Yaple, R.). 16 Easy Steps to Gardening in Alaska (HGA-00134). University of Alaska Fairbanks Cooperative Extension Service, reviewed October 2019.",
			url: "https://uaf.edu/ces/publications/database/gardening/easy-steps-gardening-alaska.php"
		},
		"uaf-hga501": {
			cite: "Wenninger, A. Building Pollinator Habitat into the Alaska Garden (HGA-00501). University of Alaska Fairbanks Cooperative Extension Service, April 2026.",
			url: "https://www.uaf.edu/ces/publications/database/gardening/building-pollinator-habitats.php"
		},
		"usfws-pollinator": {
			cite: "Top plants for your pollinator garden: native plant recommendations for Alaska. U.S. Fish and Wildlife Service, November 2024.",
			url: "https://fws.gov/story/top-plants-your-pollinator-garden"
		},
		"nrcan-phz": {
			cite: "Canada's Plant Hardiness Site: Canada's Plant Hardiness Zones. Natural Resources Canada, Canadian Forest Service.",
			url: "https://planthardiness.gc.ca/?lang=en&m=1"
		},
		"nrcan-municipality": {
			cite: "Plant Hardiness Zone by Municipality (1961-1990 and 1991-2020 zones). Natural Resources Canada, page modified February 2026.",
			url: "https://planthardiness.gc.ca/?lang=en&m=22"
		},
		"canadapost-fsa": {
			cite: "Postal codes: Forward Sortation Area (addressing guidelines). Canada Post.",
			url: "https://www.canadapost-postescanada.ca/cpc/en/support/articles/addressing-guidelines/postal-codes.page"
		},
		"omafra-homefruit": {
			cite: "Fruit trees in the home garden. Ontario Ministry of Agriculture, Food and Agribusiness (OMAFA).",
			url: "https://www.ontario.ca/page/fruit-trees-home-garden"
		},
		"omafra-berryvar": {
			cite: "Berry varieties for Ontario. Reviewed by the Ontario Coordinated Berry Crops Variety Trials Committee; Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/berry-varieties-ontario"
		},
		"omafra-peach": {
			cite: "Peach and nectarine cultivars. Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/peach-and-nectarine-cultivars"
		},
		"omafra-apricot": {
			cite: "Apricot cultivars. Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/apricot-cultivars"
		},
		"omafra-vegzones": {
			cite: "Climate zones and planting dates for vegetables in Ontario (frost data 1976-2005). Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/climate-zones-and-planting-dates-vegetables-ontario"
		},
		"omafra-swd": {
			cite: "Spotted wing drosophila in Ontario. Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/spotted-wing-drosophila-ontario"
		},
		"omafra-swd-monitor": {
			cite: "Monitoring spotted wing drosophila in Ontario. Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/monitoring-spotted-wing-drosophila-ontario"
		},
		"omafra-swd-baggie": {
			cite: "Using the plastic baggie test to check for SWD infestation in fruit. Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.ontario.ca/page/using-plastic-baggie-test-check-swd-infestation-fruit"
		},
		"omafra-fireblight": {
			cite: "Fire blight of pears and apples (from Publication 360, Guide to Fruit Production). Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://ontario.ca/page/fireblight-pears-and-apples"
		},
		"omafra-applemaggot": {
			cite: "Apple maggot. Ontario CropIPM, Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.omafra.gov.on.ca/IPM/english/apples/insects/apple-maggot.html"
		},
		"p2-lakeerie": {
			cite: "Galea, M. B. & Wojcik, V. Selecting Plants for Pollinators: Lake Erie Lowlands (Greater Toronto Area, Golden Horseshoe, Niagara). NAPPC and Pollinator Partnership Canada.",
			url: "https://www.pollinator.org/pollinator.org/assets/generalFiles/LakeErieLowlands.2017.pdf"
		},
		"omafra-disease-apples": {
			cite: "Disease-resistant apple cultivars. Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://ontario.ca/page/disease-resistant-apple-cultivars"
		},
		"omafra-neworchard": {
			cite: "Apple cultivar selection (new orchard guide). Ontario Ministry of Agriculture, Food and Agribusiness.",
			url: "https://www.omafra.gov.on.ca/neworchard/english/apples/20cultivar.html"
		},
		"p2-manitoulin": {
			cite: "Galea, M. B. & Wojcik, V. Selecting Plants for Pollinators: Manitoulin–Lake Simcoe. NAPPC and Pollinator Partnership Canada.",
			url: "https://www.pollinator.org/pollinator.org/assets/generalFiles/Manitoulin.LakeSimcoe.2017.pdf"
		},
		"p2-algonquin": {
			cite: "Galea, M. B. & Wojcik, V. Selecting Plants for Pollinators: Algonquin–Lake Nipissing. NAPPC and Pollinator Partnership Canada.",
			url: "https://www.pollinator.org/pollinator.org/assets/generalFiles/Algonquin.2017.pdf"
		},
		"usask-apples": {
			cite: "Apples. Gardening at USask, College of Agriculture and Bioresources, University of Saskatchewan.",
			url: "https://gardening.usask.ca/gardening-advice/gardenline-nested-pages/food-plant-pages/fruit/apples.php"
		},
		"usask-sourcherry": {
			cite: "Sour cherries. Gardening at USask, College of Agriculture and Bioresources, University of Saskatchewan.",
			url: "https://gardening.usask.ca/gardening-advice/gardenline-nested-pages/food-plant-pages/fruit/sour-cherries.php"
		},
		"usask-haskap": {
			cite: "Haskap. Gardening at USask, College of Agriculture and Bioresources, University of Saskatchewan.",
			url: "https://gardening.usask.ca/gardening-advice/gardenline-nested-pages/food-plant-pages/fruit/haskap.php"
		},
		"usask-saskatoon": {
			cite: "Saskatoon. Gardening at USask, College of Agriculture and Bioresources, University of Saskatchewan.",
			url: "https://gardening.usask.ca/gardening-advice/gardenline-nested-pages/food-plant-pages/fruit/saskatoon.php"
		},
		"usask-strawberry": {
			cite: "Strawberry. Gardening at USask, College of Agriculture and Bioresources, University of Saskatchewan.",
			url: "https://gardening.usask.ca/gardening-advice/gardenline-nested-pages/food-plant-pages/fruit/strawberry.php"
		},
		"usask-timeline": {
			cite: "Gardening timeline. Gardening at USask, College of Agriculture and Bioresources, University of Saskatchewan.",
			url: "https://gardening.usask.ca/gardening-advice/timeline.php"
		},
		"nwt-northernlights": {
			cite: "Northern Lights Gardening Manual. NWT Small Scale Foods Program, Government of the Northwest Territories (Industry, Tourism and Investment), Canada/NWT Growing Forward Agreement.",
			url: "https://www.yellowknife.ca/en/living-here/resources/Local-Food-Production/Northern-Lights-Gardening-Manual.pdf"
		},
		"p2-lowermainland": {
			cite: "Selecting Plants for Pollinators: Lower Mainland (Greater Vancouver, Abbotsford, Chilliwack, Powell River, Harrison Lake). NAPPC and Pollinator Partnership.",
			url: "https://pollinator.org/PDFs/Guides/LowerMainland.ver6.hires.pdf"
		},
		"p2-thompson": {
			cite: "Selecting Plants for Pollinators: Thompson-Okanagan Plateau (Penticton, Kelowna, Vernon, Kamloops). NAPPC and Pollinator Partnership Canada.",
			url: "https://www.pollinator.org/pollinator.org/assets/generalFiles/Thompson_Okanagan.Plateau.2018.pdf"
		},
		"p2-stlawrence": {
			cite: "Selecting Plants for Pollinators: St. Lawrence Lowlands (Quebec City, Montreal, Trois-Rivières, Saint-Hyacinthe, Cornwall, Brockville, Ottawa, Gatineau, Pembroke). NAPPC and Pollinator Partnership Canada.",
			url: "https://pollinator.org/pollinator.org/assets/generalFiles/StLawrence-2016.pdf"
		},
		"p2-centrallaurentians": {
			cite: "Selecting Plants for Pollinators: Central Laurentians (Chicoutimi, Sept-Îles, Labrador City, Baie-Comeau, Jonquière). NAPPC and Pollinator Partnership Canada (copy hosted by Earth Rangers).",
			url: "https://www.earthrangers.com/EN/CA/wp-content/uploads/CentralLaurentian.pdf"
		},
		"p2-pei": {
			cite: "Selecting Plants for Pollinators: Prince Edward Island. NAPPC and Pollinator Partnership Canada.",
			url: "https://www.pollinator.org/pollinator.org/assets/generalFiles/PrinceEdw.Isl.2017.pdf"
		},
		"p2-aspen": {
			cite: "Selecting Plants for Pollinators: Aspen Parkland (Red Deer, Edmonton, parts of Calgary, Lloydminster, North Battleford, Humboldt, Yorkton, Brandon). NAPPC and Pollinator Partnership Canada.",
			url: "https://www.pollinator.org/pollinator.org/assets/generalFiles/AspenParkland.2017.pdf"
		},
		"qc-fruittrees": {
			cite: "Arbres fruitiers en ville (urban agriculture: what to plant). Gouvernement du Québec, Québec.ca.",
			url: "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/agriculture/agriculture-urbaine/quoi-planter/arbres-fruitiers-en-ville"
		},
		"qc-veg": {
			cite: "Culture des fruits, légumes et fines herbes (urban agriculture: what to plant). Gouvernement du Québec, Québec.ca.",
			url: "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/agriculture/agriculture-urbaine/quoi-planter/culture-fruits-legumes-fines-herbes"
		},
		"qc-apples": {
			cite: "Culture de la pomme (pomiculture). Gouvernement du Québec, Québec.ca.",
			url: "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/agriculture/industrie-agricole-au-quebec/productions-agricoles/culture-pomme-pomiculture"
		},
		"epv-semis": {
			cite: "Calendrier de semis de légumes (vegetable sowing calendar for the Montréal region). Espace pour la vie, Montréal.",
			url: "https://espacepourlavie.ca/calendrier-de-semis-de-legumes"
		},
		"nb-vegdates": {
			cite: "Fresh Market Vegetable Acreage Loss Insurance: Planting and Harvesting Directory. New Brunswick Agricultural Insurance Commission, Government of New Brunswick.",
			url: "https://www2.gnb.ca/content/dam/gnb/Departments/10/pdf/Publications/Agr/VegetableLegumeDirectory.pdf"
		},
		"perennia-treefruit": {
			cite: "Tree fruits. Perennia Food and Agriculture Corporation (Nova Scotia).",
			url: "https://www.perennia.ca/portfolio-items/tree-fruits/"
		},
		"perennia-haskap": {
			cite: "Haskap berries. Perennia Food and Agriculture Corporation (Nova Scotia).",
			url: "https://www.perennia.ca/?p=13494"
		},
		"mun-fruit": {
			cite: "Boland, T. Fruit Growing in Newfoundland. Memorial University of Newfoundland Botanical Garden.",
			url: "https://mun.ca/botanicalgarden/media/production/memorial/administrative/botanical-garden/media-library/learn/Fruit_Growing_in_Newfoundland_text.pdf"
		},
		"mun-fruitlist": {
			cite: "Boland, T. Recommended Fruit Cultivars for Newfoundland. Memorial University of Newfoundland Botanical Garden.",
			url: "https://mun.ca/botanicalgarden/media/production/memorial/administrative/botanical-garden/media-library/learn/Recommended_fruit_cultivars_MUNBG.pdf"
		},
		"mun-raisedbed": {
			cite: "Walsh, T. Vegetable Gardening in Raised Beds (2019). Memorial University of Newfoundland Botanical Garden.",
			url: "https://mun.ca/botanicalgarden/media/production/memorial/administrative/botanical-garden/media-library/learn/2019_Raised_Bed_Veg_Garden.pdf"
		},
		"nl-seasonality": {
			cite: "What's in Season in Newfoundland and Labrador (Farm Guide). Government of Newfoundland and Labrador, Department of Forestry, Agriculture and Lands.",
			url: "https://www.gov.nl.ca/farm-guide/seasonality/"
		},
		"bc-raspberry": {
			cite: "Raspberry production guide. Province of British Columbia, Ministry of Agriculture and Food.",
			url: "https://www2.gov.bc.ca/gov/content/industry/agriculture-seafood/animals-and-crops/crop-production/berries/berry-production-guides/raspberry"
		},
		"bc-strawberry": {
			cite: "Strawberry production guide. Province of British Columbia, Ministry of Agriculture and Food.",
			url: "https://www2.gov.bc.ca/gov/content/industry/agriculture-seafood/animals-and-crops/crop-production/berries/berry-production-guides/strawberry"
		},
		"bc-vegplanting": {
			cite: "Planting: Vegetable Production Guide, Beneficial Management Practices for Commercial Growers in British Columbia. Province of British Columbia, AgriService BC.",
			url: "https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/agriculture-and-seafood/agriservicebc/production-guides/vegetables/planting_bc_vegetable_production_guide.pdf"
		},
		"bctfpg-apple": {
			cite: "Apple varieties. BC Tree Fruit Production Guide (BC Fruit Growers' Association and partners).",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/apple-varieties/"
		},
		"bctfpg-cherry": {
			cite: "Cherry varieties. BC Tree Fruit Production Guide.",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/cherry-varieties/"
		},
		"bctfpg-peach": {
			cite: "Peach varieties. BC Tree Fruit Production Guide.",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/peach-varieties/"
		},
		"bctfpg-apricot": {
			cite: "Apricot varieties. BC Tree Fruit Production Guide.",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/apricot-varieties/"
		},
		"bctfpg-plum": {
			cite: "Prune and plum varieties. BC Tree Fruit Production Guide.",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/prune-and-plum-varieties/"
		},
		"bctfpg-pear": {
			cite: "Pear varieties. BC Tree Fruit Production Guide.",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/pear-varieties/"
		},
		"bctfpg-pollination": {
			cite: "Varieties and pollination. BC Tree Fruit Production Guide.",
			url: "https://www.bctfpg.ca/horticulture/varieties-and-pollination/"
		},
		"statcan-fsa": {
			cite: "Census Forward Sortation Area Boundary File, Census year 2021 (92-179-X), and Census Subdivision Boundary File. Statistics Canada.",
			url: "https://www150.statcan.gc.ca/n1/en/catalogue/92-179-X2021001"
		}
	},

	medicine: {
		garlic: {
			name: "Garlic",
			latin: "Allium sativum",
			part: "Cloves",
			uses: [
				{ use: "Blood pressure", evidence: "Limited", note: "Supplements may lower it slightly in people with high blood pressure." },
				{ use: "Cholesterol", evidence: "Limited", note: "Supplements may modestly lower total and LDL cholesterol in people with high cholesterol." }
			],
			cautions: [
				"Supplements can raise bleeding risk: tell your doctor before surgery, and ask first if you take blood thinners or aspirin.",
				"Side effects: breath and body odor, belly pain, gas, nausea; some people are allergic.",
				"⚠ Raw garlic held on the skin can cause severe irritation and chemical burns."
			],
			src: ["nccih-garlic"]
		},
		chamomile: {
			name: "German chamomile",
			latin: "Matricaria chamomilla",
			part: "Flowers (tea)",
			uses: [
				{ use: "Anxiety", evidence: "Limited", note: "Early studies of a chamomile supplement for generalized anxiety." },
				{ use: "Sleep", evidence: "Little", note: "Very little research; the one insomnia study found no benefit." },
				{ use: "Upset stomach", evidence: "Little", note: "Chamomile on its own hasn't been shown to help." }
			],
			cautions: [
				"More likely to cause allergic reactions in people allergic to ragweed, chrysanthemums, marigolds or daisies.",
				"Interacts with warfarin and some drugs the liver processes; may add to sedatives; early studies suggest it may weaken birth control pills."
			],
			src: ["nccih-chamomile"]
		},
		calendula: {
			name: "Calendula (pot marigold)",
			latin: "Calendula officinalis",
			part: "Flowers (creams and ointments on skin; petals are edible)",
			uses: [
				{ use: "Small cuts, burns and irritated skin", evidence: "Little", note: "A traditional use; no strong evidence for any purpose. Radiation skin studies are mixed." }
			],
			cautions: [
				"⚠ Don't take it if pregnant or breastfeeding; by mouth in pregnancy it's likely unsafe.",
				"Skip it with a daisy-family allergy (ragweed, chrysanthemums, marigolds, daisies).",
				"Might add to the drowsiness of sedative medicines."
			],
			note: "Not the same plant as the Tagetes marigolds used against thrips and nematodes.",
			src: ["mskcc-calendula", "medline-calendula"]
		},
		lavender: {
			name: "English lavender",
			latin: "Lavandula angustifolia",
			part: "Flowers",
			uses: [
				{ use: "Anxiety", evidence: "Limited", note: "Small studies of oral lavender oil products; aromatherapy evidence is unclear." }
			],
			cautions: [
				"Lavender products on the skin can cause allergic reactions.",
				"A few cases of breast swelling were reported in children using lavender skin products. Lavender wasn't proven to be the cause, but it's a reason to keep it off kids.",
				"By mouth: diarrhea, headache, nausea, burping. May add to sedatives. Safety in pregnancy and breastfeeding isn't well known."
			],
			src: ["nccih-lavender"]
		},
		sage: {
			name: "Garden sage",
			latin: "Salvia officinalis",
			part: "Leaves",
			uses: [
				{ use: "Hot flashes", evidence: "Limited", note: "A few small studies." },
				{ use: "Memory and thinking", evidence: "Limited", note: "A few studies in healthy people." }
			],
			cautions: [
				"⚠ Sage contains thujone, which is toxic in large amounts. High doses and long-term use may be unsafe; common sage has more than some other kinds. Cooking amounts are not the concern.",
				"May be unsafe in pregnancy because of the thujone. Breastfeeding safety isn't established."
			],
			src: ["nccih-sage"]
		},
		peppermint: {
			name: "Peppermint",
			latin: "Mentha × piperita",
			part: "Leaves (tea); the research is on the oil",
			uses: [
				{ use: "Irritable bowel syndrome", evidence: "Some", note: "For enteric-coated peppermint oil capsules in adults, not leaf tea." },
				{ use: "Indigestion", evidence: "Little", note: "Peppermint oil alone has no support and can make it worse. Tea appears safe." }
			],
			cautions: [
				"⚠ Never put peppermint oil on the face of a baby or young child or let them breathe it: menthol can affect breathing.",
				"Side effects: heartburn, nausea, belly pain, dry mouth.",
				"Spearmint is a different plant; the IBS research doesn't cover it."
			],
			src: ["nccih-peppermint"]
		},
		lemonbalm: {
			name: "Lemon balm",
			latin: "Melissa officinalis",
			part: "Leaves (tea)",
			uses: [
				{ use: "Nervousness, anxiety and sleep", evidence: "Little", note: "Traditional uses; NIH notes only mild sedative effects in lab tests." }
			],
			cautions: [
				"Rated an unlikely cause of liver injury by NIH LiverTox.",
				"No data on safety while breastfeeding (NIH LactMed)."
			],
			src: ["nih-livertox-lemonbalm", "nih-lactmed-lemonbalm"]
		},
		echinacea: {
			name: "Purple coneflower",
			latin: "Echinacea angustifolia / E. purpurea",
			part: "Roots and tops",
			uses: [
				{ use: "Preventing colds", evidence: "Limited", note: "May slightly lower the chance of catching one; needs more research." },
				{ use: "Treating a cold", evidence: "Little", note: "Unclear whether it shortens a cold." }
			],
			cautions: [
				"Allergic reactions happen and can be severe.",
				"Most common side effects: belly pain and nausea.",
				"Pregnant, breastfeeding, giving it to a child, or on immunosuppressants or other medicines: check with a provider first."
			],
			src: ["nccih-echinacea"]
		},
		elder: {
			name: "Elderberry",
			latin: "Sambucus nigra / S. canadensis",
			part: "Ripe berries, cooked",
			uses: [
				{ use: "Flu and cold symptoms", evidence: "Limited", note: "A small number of early studies." }
			],
			cautions: [
				"⚠ Raw or unripe berries, and the leaves and stems, contain substances that produce cyanide. Eating them raw can cause nausea, vomiting and severe diarrhea. Cooking destroys the toxin: only ripe berries, only cooked.",
				"Keep kids from grazing the bush."
			],
			src: ["nccih-elder"]
		}
	},


	// ---------------------------------------------------------------- local rules
	// Shown under any option with a matching legal key. prefixes are 3-digit ZIP prefixes that roughly
	// cover the place (ZIPs don't follow city lines exactly, so the text always says to check).
	rules: {
		mulberry: {
			intro: "Mulberry pollen is a big allergy trigger, and fruitless white mulberries are the worst offenders, so several Southwest cities restrict planting. Fruit-bearing mulberries also exist.",
			introSrc: ["nmsu-swyg-mulberry"],
			places: [
				{ place: "Phoenix", region: "low", prefixes: ["850"], rule: "No male (pollen) white mulberry may be sold or planted; pollenless varieties are excluded from the ban.", src: ["phx-39-9"] },
				{ place: "Tempe", region: "low", prefixes: ["852"], rule: "Pollen-producing white mulberry is prohibited; only varieties that are both pollenless and fruitless may be planted.", src: ["tempe-trees"] },
				{ place: "Pima County, including Tucson", region: "low", prefixes: ["856", "857"], rule: "No mulberry tree may be sold or planted in the county. That covers fruiting kinds too.", src: ["pima-7-41"] },
				{ place: "Clark County, including Las Vegas", region: "low", prefixes: ["889", "890", "891"], rule: "Fruitless white mulberry may not be planted or sold (since 1991).", src: ["clark-aqr44"] },
				{ place: "Albuquerque", region: "high", prefixes: ["871"], rule: "All mulberries (genus Morus) are prohibited within city limits, with a penalty.", src: ["abq-pollen"] }
			],
			fallback: "No mulberry ban turned up for this region in the research behind Haven Food. Cities change their codes, so check yours before buying."
		}
	},

	// ---------------------------------------------------------------- regions

	// ---------------------------------------------------------------- bed planner (v1.4)
	// How much bed to build. The per-person goals and the flock math each cite their own sources; the page shows its working.
	planner: {
		goals: [
			{ id: "taste", name: "A taste: salads and herbs", m2: 1.5, ft2: 16, note: "Clemson's square-foot bed: 1.2 × 1.2 m (4 × 4 ft) of fresh food per person.", src: ["clemson-small"] },
			{ id: "putup", name: "Fresh, plus some to put up", m2: 3.0, ft2: 32, note: "Clemson: a second 1.2 × 1.2 m (4 × 4 ft) per person if you preserve.", src: ["clemson-small"] },
			{ id: "season", name: "Salads, greens and tomatoes all season", m2: 3.7, ft2: 40, note: "UMass: one 1.2 × 3 m (4 × 10 ft) bed per person covers salads, greens and tomatoes for a season.", src: ["umass-raised"] },
			{ id: "year", name: "Most of a year's vegetables", m2: 18.6, ft2: 200, note: "UMass: five 1.2 × 3 m (4 × 10 ft) beds can yield about 136 kg (300 lb) in a 4 to 6 month season, roughly what one person in the US eats in a year.", src: ["umass-raised"] }
		],
		defaultGoal: "season",
		sizes: [
			{ id: "r0612", name: "0.6 × 1.2 m (2 × 4 ft)", shape: "rect", w: 0.6, l: 1.2 },
			{ id: "r1212", name: "1.2 × 1.2 m (4 × 4 ft)", shape: "rect", w: 1.2, l: 1.2 },
			{ id: "r0924", name: "0.9 × 2.4 m (3 × 8 ft)", shape: "rect", w: 0.9, l: 2.4 },
			{ id: "r1224", name: "1.2 × 2.4 m (4 × 8 ft)", shape: "rect", w: 1.2, l: 2.4 },
			{ id: "r1230", name: "1.2 × 3.0 m (4 × 10 ft)", shape: "rect", w: 1.2, l: 3.0 },
			{ id: "r1236", name: "1.2 × 3.6 m (4 × 12 ft)", shape: "rect", w: 1.2, l: 3.6 },
			{ id: "k18", name: "Keyhole, 1.8 m (6 ft) across", shape: "keyhole", d: 1.8 },
			{ id: "k24", name: "Keyhole, 2.4 m (8 ft) across", shape: "keyhole", d: 2.4 },
			{ id: "custom", name: "My own size", shape: "rect" }
		],
		// recipes in the region data are written for this bed; other sizes scale the counts by area
		recipeBed: { w: 1.2, l: 2.4 },
		rectRule: "Raised beds are usually 0.9 to 1.2 m (3 to 4 ft) wide, worked from both long sides, with frames 30 to 40 cm (12 to 16\") high, or higher for a wheelchair.",
		rectRuleSrc: ["umass-raised"],
		customMaxWidth: 1.2,
		keyhole: {
			about: "A keyhole bed is a round raised bed with a pie-slice notch about 0.6 m (2 ft) wide to step into and a wire compost basket about 30 cm (1 ft) across in the middle. Kitchen scraps and water go in the basket, and moisture and nutrients spread out into the soil. It was developed in parts of Africa for growing food in hot, dry places. Texas A&M keeps them to 1.8 m (6 ft) across so every plant is in reach; SDSU allows up to 2.4 m (8 ft).",
			src: ["tamu-keyhole", "sdsu-keyhole"],
			notch: 0.6,
			basket: 0.3,
			dryRegions: ["low", "high"]
		},
		flock: {
			birds: [
				{ id: "chicken", name: "Chickens", max: 200, feedG: 113, feedNote: "A laying hen eats about 113 g (¼ lb) of feed a day.", feedSrc: ["uky-asc233"] },
				{ id: "duck", name: "Ducks", max: 200, feedG: 120, feedNote: "Laying ducks eat about 120 g (¼ lb) of feed a day.", feedSrc: ["uky-ducks"], warn: "Medicated chicken feed can be toxic to waterfowl.", warnSrc: ["uky-ducks"] },
				{ id: "turkey", name: "Turkeys", max: 100, feedG: 250, feedNote: "Colorado State's feed table works out to about 195 g (0.43 lb) a bird a day for large turkeys at 8 to 18 weeks and about 300 g (0.67 lb) at 18 to 24 weeks. Haven Food uses 250 g, the middle.", feedSrc: ["csu-poultry"] }
			],
			treatShare: 0.10,
			treatNote: "Greens count as treats: keep treats to no more than 10% of what the birds eat. Oregon State puts it as no more than they clean up in about 20 minutes, and notes greens help keep yolks deep orange.",
			treatSrc: ["vca-chickens", "pnw477"],
			yieldKgM2: 1.6,
			yieldNote: "K-State's yields for one planting: Swiss chard 3.4 kg (7.5 lb) per 3 m (10 ft) of row, kale and collards 4.5 kg (10 lb), leaf lettuce 2.3 kg (5 lb). At K-State's row spacing that's about 1.4 to 2.1 kg per m² (0.29 to 0.43 lb per ft²). Haven Food uses 1.6 kg/m² (0.33 lb/ft²).",
			yieldSrc: ["ksu-mf315"],
			defaultMonths: 4,
			toxic: "Keep the flock out of the vegetable beds and away from the ornamentals. NC State lists these as toxic to poultry: nightshade fruit, green potatoes or peelings, avocado, milkweed, parsley, oleander, black locust leaves and sweet pea seed.",
			toxicSrc: ["ncsu-poultry-toxic"],
			toxicPicks: { parsley: "parsley", rushmilkweed: "milkweed", antelopehorn: "milkweed", showymilkweed: "milkweed", butterflymilkweed: "milkweed", swampmilkweed: "milkweed" }
		},
		flockBed: {
			id: "flock", name: "Flock greens",
			when: "Cool-season greens: plant them on the same dates as your cool-season bed.",
			plants: [
				{ plant: "Swiss chard", count: 8, spacing: "15 to 20 cm (6 to 8\")" },
				{ plant: "Kale", count: 3, spacing: "20 to 30 cm (8 to 12\")" },
				{ plant: "Collards", count: 2, spacing: "45 to 60 cm (18 to 24\")" },
				{ plant: "Leaf lettuce", count: 7, spacing: "10 to 30 cm (4 to 12\")" }
			],
			src: ["ksu-mf315"]
		}
	},

	// Each tier has a recommended pick list (rec) and an option list. The page fills the slots with rec,
	// and every slot is a dropdown of the tier's options. kind/needs drive the pollination check:
	// an option with needs:"apple" wants another picked option of kind "apple".
	regions: {

		low: {
			name: "Low desert",
			zones: "9a to 10b",
			where: "Phoenix, Tucson, Yuma, Las Vegas, and the Coachella and Imperial valleys",
			summary: "Two growing seasons, spring and fall, with summer as the hard season. Most of the low desert gets about 300 to 400 chill hours a winter, so trees rated under 400 hours are the safe picks, and early-ripening fruit dodges summer sunburn.",
			src: ["ua-az1269", "ua-az1005"],
			timing: "Spring bed goes in mid-February to mid-March; fall bed from mid-September. Fall planting waits until whiteflies drop off with cooler weather.",
			timingSrc: ["ua-az1005"],
			tiers: {
				trees: {
					rec: ["anna", "desertgold", "fuyu", "mission"],
					options: [
						{ id: "anna", name: "Anna apple", group: "Apples", kind: "apple", detail: "About 200 chill hours. Heavy crops even in the low desert.", pollination: "Self-fruitful; Dorsett Golden or Ein Shemer can also pollinate it.", src: ["ua-az1269"] },
						{ id: "dorsett", name: "Golden Dorsett apple", group: "Apples", kind: "apple", detail: "About 100 chill hours. Early, sweet apple.", pollination: "Self-fruitful; also pollinates Anna.", src: ["ua-az1269"] },
						{ id: "einshemer", name: "Ein Shemer apple", group: "Apples", kind: "apple", detail: "About 100 chill hours. Heavy bearing; sweet yellow apples in early summer.", pollination: "Self-fruitful; an excellent pollinizer for Anna.", src: ["ua-az1269"] },
						{ id: "beverlyhills", name: "Beverly Hills apple", group: "Apples", kind: "apple", detail: "About 300 chill hours. Medium, pale yellow fruit.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "desertgold", name: "Desert Gold peach", group: "Peaches", detail: "About 250 chill hours. Very early and heavy bearing; clingstone.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "floridaprince", name: "Florida Prince peach", group: "Peaches", detail: "About 150 chill hours. Semi-cling, larger than Desert Gold.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "tropicsnow", name: "Tropic Snow peach", group: "Peaches", detail: "175 to 200 chill hours. Medium freestone.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "maypride", name: "May Pride peach", group: "Peaches", detail: "175 to 200 chill hours. Very large for an early peach.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "goldkist", name: "Gold Kist apricot", group: "Apricots and plums", detail: "About 300 chill hours. Heavy-bearing freestone; ripens late May to early June.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "katy", name: "Katy apricot", group: "Apricots and plums", detail: "About 400 chill hours, the top of the safe range. Large freestone.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "santarosa", name: "Santa Rosa plum", group: "Apricots and plums", detail: "About 300 chill hours.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "methley", name: "Methley plum", group: "Apricots and plums", detail: "About 250 chill hours. Heavy bearing and vigorous.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "fuyu", name: "Fuyu persimmon", group: "Persimmons and figs", detail: "About 200 chill hours. Medium, flat, eaten crisp.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "izu", name: "Izu persimmon", group: "Persimmons and figs", detail: "About 100 chill hours. A relatively small tree.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "mission", name: "Black Mission fig", group: "Persimmons and figs", detail: "Large, long-lived tree; best below about 610 m (2,000 ft).", src: ["ua-az1269"] },
						{ id: "kadota", name: "White Kadota fig", group: "Persimmons and figs", detail: "Medium fruit; hot weather helps it ripen.", src: ["ua-az1269"] },
						{ id: "shinseiki", name: "Shinseiki Asian pear", group: "Pears, quince, nuts", detail: "350 to 400 chill hours. Vigorous and heavy bearing.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "pineapplequince", name: "Pineapple quince", group: "Pears, quince, nuts", detail: "About 300 chill hours. Medium to large fruit.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "gardenprince", name: "Garden Prince almond", group: "Pears, quince, nuts", detail: "Genetic dwarf: a compact 3 to 3.7 m (10 to 12 ft) tree. About 250 chill hours.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "mandarin", name: "Mandarin (citrus)", group: "Citrus", detail: "With kumquats, the most cold-hardy citrus for the low desert.", src: ["ua-az1001"] },
						{ id: "blackmulberry", name: "Black mulberry (Morus nigra)", group: "Mulberries", legal: "mulberry", detail: "Generally the smallest mulberry and the most practical for home gardens; more popular in warm, dry places like California. Mulberries want full sun and take dry spells once established. Roots are shallow and wide, so keep it off paving and away from the beds. Ripe fruit stains walks and draws birds.", src: ["ufifas-mulberry", "ucipm-mulberry"] },
						{ id: "whitemulberry", name: "Light-fruited mulberry (Tehama or King White Pakistan)", group: "Mulberries", legal: "mulberry", detail: "Light-colored fruit cuts down the staining mess. Mulberries are fast-growing and most reach 6 to 18 m (20 to 60 ft), so plan for a big tree.", src: ["ufifas-mulberry", "ucipm-mulberry"] }
					]
				},
				mid: {
					rec: ["wonderful", "kumquat", "thompson"],
					options: [
						{ id: "wonderful", name: "Wonderful pomegranate", group: "Shrubs", detail: "Shrub or small tree, 1.8 to 3.7 m (6 to 12 ft). Hardy to about −12 °C (10 °F).", pollination: "Self-fruitful.", src: ["ua-pomegranate"] },
						{ id: "kumquat", name: "Kumquat", group: "Shrubs", detail: "With mandarins, the most cold-hardy citrus for the low desert.", src: ["ua-az1001"] },
						{ id: "bonanza", name: "Bonanza Miniature peach", group: "Shrubs", detail: "A 1.5 to 1.8 m (5 to 6 ft) peach. 250 chill hours or less.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "brazos", name: "Brazos blackberry", group: "Canes", detail: "Vigorous, thorny, erect canes; large, tart berries.", src: ["ua-az1269"] },
						{ id: "rosborough", name: "Rosborough blackberry", group: "Canes", detail: "Vigorous upright canes; sweeter than Brazos.", src: ["ua-az1269"] },
						{ id: "thompson", name: "Thompson Seedless grape", group: "Vines", detail: "About 100 chill hours; ripens mid-June to July; cane pruned. Put the trellis on the west side to shade the beds from afternoon sun.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "flame", name: "Flame Seedless grape", group: "Vines", detail: "Light red; ripens June to July; spur pruned.", src: ["ua-az1269"] },
						{ id: "perlette", name: "Perlette grape", group: "Vines", detail: "Pale green, seedless; ripens June; spur pruned.", src: ["ua-az1269"] },
						{ id: "ruby", name: "Ruby Seedless grape", group: "Vines", detail: "About 100 chill hours; ripens June; spur pruned.", pollination: "Self-fruitful.", src: ["ua-az1269"] },
						{ id: "vincent", name: "Vincent kiwi (female)", group: "Vines", kind: "kiwi-f", needs: "kiwi-m", detail: "Low chill. Afternoon shade helps kiwis here.", pollination: "Needs a male kiwi such as Tomari.", src: ["ua-az1269"] },
						{ id: "tomari", name: "Tomari kiwi (male)", group: "Vines", kind: "kiwi-m", needs: "kiwi-f", detail: "Pollinator only: no fruit. One male can pollinate up to eight females.", pollination: "Plant with a female kiwi.", src: ["ua-az1269"] }
					],
					note: "Limes are frost-tender; they're a gamble without cover on frost nights.",
					noteSrc: ["ua-az1001"]
				},
				ground: {
					rec: ["strawberry", "thyme", "nasturtium", "alyssum"],
					options: [
						{ id: "strawberry", name: "Strawberries (Chandler, Camerosa, Sequoia or Tioga)", detail: "Varieties on the low-desert list. Chandler is smaller but sweeter than Camerosa.", src: ["ua-az1269"] },
						{ id: "thyme", name: "Thyme", med: null, detail: "Seed November to December.", src: ["ua-az1615"] },
						{ id: "oregano", name: "Oregano", detail: "Seed October to February.", src: ["ua-az1615"] },
						{ id: "parsley", name: "Parsley", detail: "Seed September to January.", src: ["ua-az1615"] },
						{ id: "spearmint", name: "Spearmint (in a sunk pot)", detail: "Plant November to December. Mints spread by roots, so keep it potted.", src: ["ua-az1615", "nmsu-h221"] },
						{ id: "nasturtium", name: "Nasturtium", detail: "Edge of the spring bed: draws squash bugs off squash.", src: ["umn-companion"] },
						{ id: "alyssum", name: "Sweet alyssum", detail: "Feeds hoverflies, whose larvae eat aphids. It's a mustard-family host for Bagrada bug, so keep it away from the fall brassicas.", src: ["ucipm-alyssum", "ucipm-bagrada"] }
					]
				},
				flowers: {
					rec: ["globemallow", "fleabane", "fairyduster"],
					note: "Not for eating. These earn their spot by feeding the bees that pollinate your fruit and the predators and parasitic wasps that eat pests. UC IPM notes the help fades with distance and isn't guaranteed, so plant them close to the trees and beds.", noteSrc: ["nmsu-h169", "ucipm-insectary", "csu-5616"],
					options: [
						{ id: "globemallow", name: "Desert globemallow", latin: "Sphaeralcea ambigua", group: "Flowers", detail: "Perennial; blooms March to April; dry soil.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-sonoran"] },
						{ id: "fleabane", name: "Spreading fleabane", latin: "Erigeron divergens", group: "Flowers", detail: "Biennial daisy; blooms April to October; dry soil.", helps: ["bi", "sb", "lh"], src: ["xerces-sonoran"] },
						{ id: "buckwheat-w", name: "Wright's buckwheat", latin: "Eriogonum wrightii", group: "Flowers", detail: "Perennial; blooms July to October; dry soil.", helps: ["bi", "sb", "lh"], src: ["xerces-sonoran"] },
						{ id: "crownbeard", name: "Crownbeard", latin: "Verbesina encelioides", group: "Flowers", detail: "Annual; blooms June to August; dry soil; deer resistant.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-sonoran"] },
						{ id: "penstemon-p", name: "Parry's penstemon", latin: "Penstemon parryi", group: "Flowers", detail: "Perennial; blooms March to May; dry soil.", helps: ["sb", "lh"], src: ["xerces-sonoran"] },
						{ id: "desertmarigold", name: "Desert marigold", latin: "Baileya multiradiata", group: "Flowers", detail: "Annual or short-lived perennial; blooms April to July; dry soil.", helps: ["sb", "lh"], src: ["xerces-sonoran"], caution: "UC lists the whole plant as toxic if eaten.", cautionSrc: ["ucanr-8560"] },
						{ id: "rushmilkweed", name: "Rush milkweed", latin: "Asclepias subulata", group: "Flowers", detail: "Perennial; blooms April to November; dry soil.", helps: ["bi", "bb", "lh"], src: ["xerces-sonoran"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "fairyduster", name: "Fairy duster", latin: "Calliandra eriophylla", group: "Shrubs", detail: "Small shrub; blooms February to March; dry soil.", helps: ["bi"], src: ["xerces-sonoran"] },
						{ id: "turpentine", name: "Turpentine bush", latin: "Ericameria laricifolia", group: "Shrubs", detail: "Shrub; blooms August to October; dry soil.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-sonoran"] },
						{ id: "yellowbells", name: "Yellow bells", latin: "Tecoma stans", group: "Shrubs", detail: "Shrub; blooms April to November; dry soil; deer resistant.", helps: ["lh"], src: ["xerces-sonoran"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: spring and summer",
					rec: "salsa",
					recipes: [
						{
							id: "salsa", name: "Salsa and sauce",
							when: "Transplant tomatoes and peppers February 15 to March 15. Seed summer squash February 15 to April 1.",
							plants: [
								{ plant: "Tomato", count: 2, spacing: "45 to 120 cm (18 to 48\")", note: "Along the north edge so they don't shade the rest." },
								{ plant: "Pepper or chile", count: 2, spacing: "30 to 60 cm (12 to 24\")" },
								{ plant: "Summer squash", count: 1, spacing: "60 to 120 cm (24 to 48\")", note: "One end of the bed." },
								{ plant: "Basil", count: 4, note: "Between the tomatoes (thrips). Seed any time of year in the low desert." },
								{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." },
								{ plant: "Nasturtium", count: 2, note: "Next to the squash (squash bugs)." }
							],
							src: ["ua-az1005", "ua-az1615", "nmsu-cr457b", "umn-companion"]
						},
						{
							id: "melons", name: "Melons, okra and cucumbers",
							when: "Seed cantaloupe February 15 to July 1, okra February 15 to April 15, Armenian cucumber February 15 to July 1, yardlong beans March 15 to April 15.",
							plants: [
								{ plant: "Armenian cucumber", count: 1, note: "On a trellis along the north edge." },
								{ plant: "Yardlong beans", count: "1 row", note: "On the same trellis." },
								{ plant: "Okra", count: "1 row" },
								{ plant: "Cantaloupe", count: 2, note: "Let the vines run out over the bed edge." },
								{ plant: "Nasturtium", count: 2 }
							],
							src: ["ua-az1005", "umn-companion"]
						},
						{
							id: "corn", name: "Corn, beans and squash",
							when: "Seed sweet corn February 15 to April 1, snap beans March 15 to April 15, summer squash February 15 to April 1.",
							plants: [
								{ plant: "Sweet corn", count: "2 rows", note: "North half, so it doesn't shade the rest." },
								{ plant: "Snap beans", count: "1 row" },
								{ plant: "Summer squash", count: 1, note: "South end." },
								{ plant: "Nasturtium", count: 2, note: "Next to the squash." }
							],
							src: ["ua-az1005", "umn-companion"]
						}
					]
				},
				b: {
					label: "Bed B: fall and winter",
					rec: "roots",
					recipes: [
						{
							id: "roots", name: "Roots, greens and garlic",
							when: "Seed carrots, beets, radishes, spinach and lettuce from mid-September to mid-December. Plant garlic cloves October 1 to 15.",
							plants: [
								{ plant: "Garlic", count: "1 row", spacing: "8 to 15 cm (3 to 6\")", med: "garlic" },
								{ plant: "Carrots", count: "1 row", spacing: "2.5 to 8 cm (1 to 3\")" },
								{ plant: "Beets", count: "1 row", spacing: "5 to 10 cm (2 to 4\")" },
								{ plant: "Leaf lettuce", count: 6, spacing: "20 to 30 cm (8 to 12\")" },
								{ plant: "Spinach", count: "1 row", spacing: "5 to 15 cm (2 to 6\")" },
								{ plant: "Sage", count: 1, note: "Bed corner; a perennial. Plant November to December.", med: "sage" }
							],
							src: ["ua-az1005", "ua-az1615", "nmsu-cr457b"]
						},
						{
							id: "brassicas", name: "Brassicas and peas",
							when: "Transplant broccoli and cabbage September 15 to December 15. Seed kale August 15 to December 15 and peas September 15 to December 1.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Broccoli", count: 2 },
								{ plant: "Cabbage", count: 2 },
								{ plant: "Kale", count: 3 },
								{ plant: "Radishes", count: "1 row", note: "Seed September 1 to December 15." }
							],
							warn: "Watch the young brassicas for Bagrada bug in fall.",
							src: ["ua-az1005", "ucipm-bagrada"]
						},
						{
							id: "salad", name: "Salad bar",
							when: "Leaf lettuce, chard, spinach and radishes from mid-September to mid-December; green onions August 15 to December 15; cilantro September to December.",
							plants: [
								{ plant: "Leaf lettuce", count: 6, spacing: "20 to 30 cm (8 to 12\")" },
								{ plant: "Chard", count: 3 },
								{ plant: "Spinach", count: "1 row", spacing: "5 to 15 cm (2 to 6\")" },
								{ plant: "Green onions", count: "1 row" },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Cilantro", count: 2 }
							],
							src: ["ua-az1005", "ua-az1615", "nmsu-cr457b"]
						}
					]
				}
			},
			pests: [
				{ pest: "Whiteflies", what: "Worst in late summer and early fall on squash, melons and cole crops.", do: ["Wait to plant the fall bed until whiteflies drop off with cooler temperatures.", "Reflective (foil) mulch under young plants.", "Leave the natural enemies alone: broad sprays kill them first."], src: ["ua-az1005", "ua-whitefly"] },
				{ pest: "Bagrada bug", what: "Shield bug on brassicas (kale, broccoli, cabbage, radish) in southwest Arizona and Southern California.", do: ["Watch young brassica seedlings in fall; that's when damage is worst.", "Sweet alyssum can host Bagrada, so keep it away from the brassicas."], src: ["ucipm-bagrada"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Sweet alyssum strip by the spring bed", effect: "Feeds hoverflies, whose larvae eat aphids.", evidence: "Research-backed", src: ["ucipm-alyssum"] },
				{ pair: "Marigolds against root-knot nematodes", effect: "Only works grown as a dense cover or trap crop before planting, not dotted between vegetables.", evidence: "Only as a cover crop", src: ["lsu-marigold"] },
				{ pair: "Marigolds against flea beetles or potato beetles", effect: "No research support.", evidence: "Not supported", src: ["umn-companion"] }
			],
			medicine: [
				{ id: "garlic", grow: "Plant cloves October 1 to 15.", src: ["ua-az1005"] },
				{ id: "sage", grow: "Plant November to December.", src: ["ua-az1615"] },
				{ id: "peppermint", grow: "The low-desert calendar lists spearmint (November to December), not peppermint. Mints grow from cuttings.", src: ["ua-az1615", "nmsu-h221"], from: ["spearmint"] }
			]
		},

		high: {
			name: "High desert",
			zones: "7a to 8b",
			where: "Las Cruces and Hobbs (about 8a to 8b); Albuquerque, Santa Fe and Roswell (about 7a to 7b). Elevation decides more than the town name",
			summary: "One long frost-free season with late spring frosts that kill blossoms. Pick fruit that blooms late or leafs out late, and give berries some afternoon shade.",
			src: ["nmsu-h310", "nmsu-cr457b"],
			frost: [
				{ zone: "8b", last: "before February 28", days: "267+" },
				{ zone: "8a", last: "February 28 to March 30", days: "243 to 267" },
				{ zone: "7b", last: "March 15 to 30", days: "220 to 243" },
				{ zone: "7a", last: "March 30 to April 14", days: "196 to 220" }
			],
			frostSrc: ["nmsu-cr457b"],
			timing: "Find your last frost in the table. Hardy crops (lettuce, spinach, peas, carrots, beets) are seeded about 4 weeks before it; tender crops (tomatoes, chile, squash, beans) go in after it.",
			timingSrc: ["nmsu-cr457b", "csu-7248"],
			tiers: {
				trees: {
					rec: ["honeycrisp", "gala", "li"],
					options: [
						{ id: "honeycrisp", name: "Honeycrisp apple", group: "Apples", kind: "apple", needs: "apple", detail: "Blooms late, which lowers the risk from late spring frost. Recommended for central and northern New Mexico.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "gala", name: "Gala apple", group: "Apples", kind: "apple", needs: "apple", detail: "Reliable in northern New Mexico; recommended for central and northern areas.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "goldendelicious", name: "Golden Delicious apple", group: "Apples", kind: "apple", needs: "apple", detail: "Central and northern list; slightly more frost-tolerant than Red Delicious.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "fuji", name: "Fuji apple", group: "Apples", kind: "apple", needs: "apple", detail: "Central and northern list.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "arkansasblack", name: "Arkansas Black apple", group: "Apples", kind: "apple", needs: "apple", detail: "Colors well in the south; also on the central list.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "grannysmith", name: "Granny Smith apple", group: "Apples", kind: "apple", needs: "apple", detail: "Does better in the southern half of the state.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "bartlett", name: "Bartlett pear", group: "Pears", kind: "pear", needs: "pear", detail: "Usually bears some fruit even in severe late-frost years. Dwarf rootstocks recommended.", pollination: "Needs a second pear variety, such as Seckel.", src: ["nmsu-h310"] },
						{ id: "seckel", name: "Seckel pear", group: "Pears", kind: "pear", needs: "pear", detail: "On the New Mexico pear list. Dwarf rootstocks recommended.", pollination: "Needs a second pear variety, such as Bartlett.", src: ["nmsu-h310"] },
						{ id: "hosui", name: "Hosui Asian pear", group: "Pears", detail: "Grown well in New Mexico backyards (no formal trial).", src: ["nmsu-h310"] },
						{ id: "li", name: "Li jujube", group: "Jujubes and figs", detail: "Jujubes leaf out 4 to 6 weeks later than most fruit trees and rarely miss a crop. Li and Lang are the most popular.", src: ["nmsu-h310", "nmsu-h340"] },
						{ id: "lang", name: "Lang jujube", group: "Jujubes and figs", detail: "The other most popular jujube. In the north, skip late-ripening kinds.", src: ["nmsu-h310"] },
						{ id: "sugarcane", name: "Sugarcane jujube", group: "Jujubes and figs", detail: "Also available; all jujube varieties do well in the south.", src: ["nmsu-h310"] },
						{ id: "celeste", name: "Celeste or Hardy Chicago fig", group: "Jujubes and figs", detail: "On the southern list. Winter lows can kill the top even in the south, but figs often regrow from the roots. In central areas, plant in a protected spot and mulch.", src: ["nmsu-h310"] },
						{ id: "methley", name: "Methley plum", group: "Stone fruit", detail: "More reliable in the south and more frost-tolerant than other Japanese plums.", pollination: "Self-fruiting.", src: ["nmsu-h310"] },
						{ id: "stanley", name: "Stanley European plum", group: "Stone fruit", detail: "Blooms later and escapes frost more often. For the north and higher ground; poor in the south.", src: ["nmsu-h310"] },
						{ id: "chinapearl", name: "China Pearl or Encore peach", group: "Stone fruit", detail: "Among the latest-blooming peaches on the central and northern list.", src: ["nmsu-h310"] },
						{ id: "sunglo", name: "Sunglo or Harglow apricot", group: "Stone fruit", detail: "Hardier flower buds than most apricots. In the north, plant in a protected spot.", pollination: "Most apricots benefit from a pollinizer.", src: ["nmsu-h310"] },
						{ id: "montmorency", name: "Montmorency sour cherry", group: "Stone fruit", detail: "Less frost-vulnerable than sweet cherries; usually crops better. Balaton and Danube also do well in the north.", src: ["nmsu-h310"] },
						{ id: "kerman", name: "Kerman pistachio (female)", group: "Nuts", kind: "pistachio-f", needs: "pistachio-m", detail: "The female variety used almost everywhere in New Mexico. Southern areas. Dormant trees take about −18 to −12 °C (0 to 10 °F).", pollination: "Needs a male tree, usually Peters.", src: ["nmsu-h310"] },
						{ id: "peters", name: "Peters pistachio (male)", group: "Nuts", kind: "pistachio-m", needs: "pistachio-f", detail: "The usual male. Bears no nuts itself.", pollination: "Plant with a female such as Kerman.", src: ["nmsu-h310"] },
						{ id: "blackmulberry", name: "Black mulberry (Morus nigra)", group: "Mulberries", legal: "mulberry", detail: "Generally the smallest mulberry and the most practical for home gardens; more popular in warm, dry places like California. Mulberries want full sun and take dry spells once established. Roots are shallow and wide, so keep it off paving and away from the beds. Ripe fruit stains walks and draws birds.", src: ["ufifas-mulberry", "ucipm-mulberry"] },
						{ id: "redmulberry", name: "Red mulberry", group: "Mulberries", legal: "mulberry", detail: "Grows in New Mexico; birds spread the seed, so expect volunteers. Fast-growing, with good shade.", src: ["nmsu-swyg-redmulberry", "nmsu-swyg-mulberry"] }
					]
				},
				mid: {
					rec: ["elder", "currant", "carmine"],
					options: [
						{ id: "elder", name: "Elderberry (Nova and York)", group: "Shrubs", detail: "2.4 to 3.7 m (8 to 12 ft). Nova and York did very well at Los Lunas. Don't let it get moisture-stressed; mulch.", pollination: "Partly self-fruitful; a second variety raises the yield a lot, so plant both.", src: ["nmsu-h326"] },
						{ id: "currant", name: "Red currant (Red Lake or Perfection)", group: "Shrubs", detail: "1.2 to 1.8 m (4 to 6 ft), thornless. Part shade or a north exposure in warmer areas; out of drying winds.", pollination: "Self-fruitful.", src: ["nmsu-h326"] },
						{ id: "blackcurrant", name: "Black currant (Black September or Blackout)", group: "Shrubs", detail: "Same care as red currants: part shade in warm areas.", pollination: "Self-fruitful.", src: ["nmsu-h326"] },
						{ id: "gooseberry", name: "Hinnomaki gooseberry", group: "Shrubs", detail: "Top performer in an 8-year NMSU trial at Alcalde. 1.2 to 1.5 m (4 to 5 ft), thorny. Pixwell, Poorman and Invicta are other choices.", pollination: "Self-fruitful.", src: ["nmsu-h326"] },
						{ id: "carmine", name: "Carmine Jewel bush cherry", group: "Shrubs", detail: "Mongolia-type bush cherry, hardy to USDA zone 2, sweeter than tree tart cherries.", pollination: "Self-pollinating, but a second bush always raises fruit set.", src: ["nmsu-h326"] },
						{ id: "romance", name: "Romance series bush cherry (Juliet, Romeo and others)", group: "Shrubs", detail: "Up to 1.8 m (6 ft) tall and 1.5 to 1.8 m (5 to 6 ft) wide. Best flavor when dark red.", src: ["nmsu-h326"] },
						{ id: "nanking", name: "Nanking cherry", group: "Shrubs", detail: "Up to 3 m (10 ft); makes a good windbreak and is easy to cover for light spring frost.", src: ["nmsu-h326"] },
						{ id: "honeyberry", name: "Honeyberry (haskap)", group: "Shrubs", detail: "0.6 to 2.4 m (2 to 8 ft), dome-shaped. Blossoms take −7 °C (20 °F); the first berries of spring.", src: ["nmsu-h326"] },
						{ id: "seaberry-f", name: "Sea buckthorn, female (Amber Dawn, Star of Altai or Botanica)", group: "Shrubs", kind: "seaberry-f", needs: "seaberry-m", detail: "Amber Dawn stays 1.2 to 1.8 m (4 to 6 ft); Botanica reaches 2.4 to 3 m (8 to 10 ft).", pollination: "One male for every 6 to 8 females.", src: ["nmsu-h326"] },
						{ id: "seaberry-m", name: "Sea buckthorn, male", group: "Shrubs", kind: "seaberry-m", needs: "seaberry-f", detail: "Pollinator only.", pollination: "Plant with females.", src: ["nmsu-h326"] },
						{ id: "tayberry", name: "Tayberry", group: "Canes", detail: "Vigorous 1.8 to 2.1 m (6 to 7 ft) canes on a sturdy trellis; needs protection below −26 °C (−15 °F).", src: ["nmsu-h326"] }
					],
					note: "Currants and gooseberries grow best at higher, cooler, moister sites in New Mexico; in the south of this region they're the fussiest picks.",
					noteSrc: ["nmsu-h326"]
				},
				ground: {
					rec: ["strawberry", "thyme", "romanchamomile", "chives"],
					options: [
						{ id: "strawberry", name: "Strawberries (Mesabi or Kent)", detail: "Mesabi topped the NMSU Alcalde trial and suits northern New Mexico; Kent came second. In the south, use 65% shade cloth or the east side of a wall. Aim for soil near pH 6.5; above 7.5 leaves yellow from iron deficiency.", src: ["nmsu-h324"] },
						{ id: "strawberry-dn", name: "Day-neutral strawberries (Seascape or Tribute)", detail: "Fruit through the season. Tristar is touchier about high-pH soil.", src: ["nmsu-h324"] },
						{ id: "thyme", name: "Thyme", detail: "Perennial, 30 to 48 cm (12 to 19\"); full sun to part shade. Start seed indoors at about 21 °C (70 °F).", src: ["nmsu-h221"] },
						{ id: "oregano", name: "Oregano", detail: "Perennial with a woody base; upright to spreading.", src: ["nmsu-h221"] },
						{ id: "romanchamomile", name: "Roman chamomile", detail: "Low perennial, about 23 cm (9\"); full sun to part shade; easiest from offshoots.", src: ["nmsu-h221"], med: "chamomile" },
						{ id: "chives", name: "Chives", detail: "Clumping perennial, 30 to 45 cm (12 to 18\"); full sun. Divide clumps now and then.", src: ["nmsu-h221"] },
						{ id: "mint", name: "Peppermint (in a sunk pot)", detail: "Perennial from cuttings; spreading roots, so keep it potted.", src: ["nmsu-h221"], med: "peppermint" },
						{ id: "lemonbalm", name: "Lemon balm", detail: "Perennial, about 60 cm (2 ft); sun to shade, so it can take a shady spot under the trees.", src: ["nmsu-h221"], med: "lemonbalm" }
					]
				},
				flowers: {
					rec: ["globemallow-s", "blanketflower", "coreopsis"],
					note: "Not for eating. These earn their spot by feeding the bees that pollinate your fruit and the predators and parasitic wasps that eat pests. UC IPM notes the help fades with distance and isn't guaranteed, so plant them close to the trees and beds.", noteSrc: ["nmsu-h169", "ucipm-insectary", "csu-5616"],
					options: [
						{ id: "globemallow-s", name: "Scarlet globemallow", latin: "Sphaeralcea coccinea", group: "Flowers", detail: "Perennial; blooms April to September; dry soil.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-chihuahuan"] },
						{ id: "blanketflower", name: "Blanketflower", latin: "Gaillardia pulchella", group: "Flowers", detail: "Blooms April to May; moist soil; deer resistant.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-chihuahuan"] },
						{ id: "coneflower", name: "Upright prairie coneflower", latin: "Ratibida columnifera", group: "Flowers", detail: "Perennial; blooms May to October; moist soil; deer resistant.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-chihuahuan"] },
						{ id: "fleabane", name: "Spreading fleabane", latin: "Erigeron divergens", group: "Flowers", detail: "Biennial daisy; blooms April to October; dry soil.", helps: ["bi", "sb", "lh"], src: ["xerces-chihuahuan"] },
						{ id: "coreopsis", name: "Plains coreopsis", latin: "Coreopsis tinctoria", group: "Flowers from seed", detail: "Annual; bloomed most of the season in NMSU's insectary trials at Los Lunas. Pick single-flowered kinds: insects can't easily reach the nectar and pollen in doubles.", helps: ["bi"], src: ["nmsu-h169"] },
						{ id: "cosmos", name: "Garden cosmos", latin: "Cosmos bipinnatus", group: "Flowers from seed", detail: "Annual; blooms most of the season. It can run wild in clay soil, so sow at half the normal rate there.", helps: ["bi"], src: ["nmsu-h169"] },
						{ id: "bluebell", name: "California bluebell", latin: "Phacelia campanularia", group: "Flowers from seed", detail: "Annual; one of the first to bloom, then usually sets seed and dies back by midsummer.", helps: ["bi"], src: ["nmsu-h169"] },
						{ id: "antelopehorn", name: "Antelopehorn milkweed", latin: "Asclepias asperula", group: "Flowers", detail: "Perennial; blooms March to October; moist soil; deer resistant.", helps: ["bi", "bb", "lh"], src: ["xerces-chihuahuan"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "apacheplume", name: "Apache plume", latin: "Fallugia paradoxa", group: "Shrubs and small trees", detail: "Shrub; blooms May to June; dry soil.", helps: ["bi", "bb", "lh"], src: ["xerces-chihuahuan"] },
						{ id: "desertwillow", name: "Desert willow", latin: "Chilopsis linearis", group: "Shrubs and small trees", detail: "Small tree; blooms April to September; dry soil; deer resistant.", helps: ["bb", "lh"], src: ["xerces-chihuahuan"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: warm season",
					rec: "salsa",
					recipes: [
						{
							id: "salsa", name: "Salsa and chile",
							when: "After your last frost date.",
							plants: [
								{ plant: "Tomato", count: 2, spacing: "45 to 120 cm (18 to 48\")", note: "Each in a cage wrapped in row cover or shade cloth (curly top, see pests)." },
								{ plant: "Chile", count: 3, spacing: "30 to 60 cm (12 to 24\")", note: "Also caught by curly top; cover if you can." },
								{ plant: "Bush beans", count: "1 row", spacing: "5 to 15 cm (2 to 6\")" },
								{ plant: "Basil", count: 3, note: "Seed wants warm soil, about 24 to 29 °C (75 to 85 °F)." },
								{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
							],
							src: ["nmsu-cr457b", "nmsu-h221", "nmsu-h106", "umn-companion"]
						},
						{
							id: "squash", name: "Squash and beans",
							when: "After your last frost date.",
							plants: [
								{ plant: "Summer squash", count: 2, note: "One at each end." },
								{ plant: "Bush beans", count: "2 rows", spacing: "5 to 15 cm (2 to 6\")" },
								{ plant: "Nasturtium", count: 2, note: "Next to the squash (squash bugs)." },
								{ plant: "Basil", count: 3 }
							],
							warn: "Ring the bed with a few Blue Hubbard squash as a trap crop for squash bugs and cucumber beetles.",
							src: ["nmsu-cr457b", "usu-trapcrop", "umn-companion"]
						},
						{
							id: "herbs", name: "Herb and medicine bed",
							when: "After your last frost. Calendula once soil reaches 16 °C (60 °F); basil seed wants warm soil, about 24 to 29 °C (75 to 85 °F).",
							plants: [
								{ plant: "Calendula", count: 4, med: "calendula" },
								{ plant: "German chamomile", count: 4, med: "chamomile" },
								{ plant: "Echinacea", count: 3, note: "Perennial, 0.3 to 0.9 m (1 to 3 ft).", med: "echinacea" },
								{ plant: "English lavender", count: 2, note: "Perennial shrub about 0.9 m (3 ft); full sun.", med: "lavender" },
								{ plant: "Basil", count: 3 },
								{ plant: "Dill", count: 2, note: "Self-seeds." }
							],
							src: ["nmsu-h221"]
						}
					]
				},
				b: {
					label: "Bed B: cool season",
					rec: "coolgarlic",
					recipes: [
						{
							id: "coolgarlic", name: "Cool season, then garlic",
							when: "Spring: about 4 weeks before last frost. Garlic: plant in fall for harvest the next summer (8 to 10 months).",
							plants: [
								{ plant: "Snap peas", count: "1 row", spacing: "2.5 to 8 cm (1 to 3\")", note: "North edge, on a trellis." },
								{ plant: "Spinach", count: "1 row", spacing: "5 to 15 cm (2 to 6\")" },
								{ plant: "Leaf lettuce", count: 6, spacing: "20 to 30 cm (8 to 12\")" },
								{ plant: "Carrots", count: "1 row", spacing: "2.5 to 8 cm (1 to 3\")" },
								{ plant: "Calendula", count: 3, note: "Sow once soil reaches 16 °C (60 °F).", med: "calendula" },
								{ plant: "German chamomile", count: 3, note: "From seed, full sun.", med: "chamomile" },
								{ plant: "Garlic (fall)", count: "1 row", spacing: "8 to 15 cm (3 to 6\")", med: "garlic" }
							],
							src: ["nmsu-cr457b", "nmsu-h221", "csu-7248"]
						},
						{
							id: "brassicas", name: "Brassicas and roots",
							when: "Spring: about 4 weeks before last frost.",
							plants: [
								{ plant: "Broccoli", count: 2 },
								{ plant: "Cabbage", count: 2 },
								{ plant: "Kale", count: 3 },
								{ plant: "Beets", count: "1 row", spacing: "5 to 10 cm (2 to 4\")" },
								{ plant: "Radishes", count: "1 row" }
							],
							warn: "A few extra brassicas at the bed end make a flea beetle trap; don't use mustard weeds for it here (curly top).",
							src: ["nmsu-cr457b", "csu-7248", "umn-companion", "nmsu-h106"]
						},
						{
							id: "salad", name: "Salad and herbs",
							when: "Lettuce, spinach and radishes about 4 weeks before last frost.",
							plants: [
								{ plant: "Leaf lettuce", count: 8, spacing: "20 to 30 cm (8 to 12\")" },
								{ plant: "Spinach", count: "1 row", spacing: "5 to 15 cm (2 to 6\")" },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Cilantro", count: 3, note: "Full sun to part shade." },
								{ plant: "Parsley", count: 2, note: "Soak the seed; slow to sprout." }
							],
							src: ["nmsu-cr457b", "nmsu-h221", "csu-7248"]
						}
					]
				}
			},
			pests: [
				{ pest: "Curly top virus (beet leafhopper)", what: "The biggest tomato problem in New Mexico. A tiny leafhopper spreads it to tomatoes, chile, beans, squash, spinach and beets. Leaves thicken, curl and stiffen; young plants can die.", do: ["Cage tomatoes and chile and wrap the cage in row cover or shade cloth with no gaps, ground to top, especially early in the season.", "Pull mustard weeds and Russian thistle (tumbleweed) before planting: the virus overwinters in them, not in soil.", "Pull and bin infected plants."], src: ["nmsu-h106", "nmsu-swyg-shade"] },
				{ pest: "Squash bugs and cucumber beetles", what: "On squash and cucumbers.", do: ["Ring the squash with a few Blue Hubbard plants as a trap crop: the bugs go to the Hubbard first.", "Nasturtium next to squash also draws squash bugs."], src: ["usu-trapcrop", "umn-companion"] },
				{ pest: "Late spring frost", what: "Kills blossoms on early bloomers.", do: ["Favor late bloomers: Honeycrisp, European plums, China Pearl and Encore peaches, jujubes.", "Nanking cherry is small enough to cover on a frost night."], src: ["nmsu-h310", "nmsu-h326"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Blue Hubbard ring around squash", effect: "Trap crop for squash bugs, cucumber beetles and squash vine borer.", evidence: "Research-backed", src: ["usu-trapcrop"] },
				{ pair: "Mustard or extra brassicas as a flea beetle trap", effect: "Works for flea beetles, but here mustards also carry curly top over winter. Skip it near tomatoes and chile.", evidence: "Trade-off", src: ["umn-companion", "nmsu-h106"] },
				{ pair: "Marigolds against flea beetles or potato beetles", effect: "No research support.", evidence: "Not supported", src: ["umn-companion"] }
			],
			medicine: [
				{ id: "elder", grow: "Mid-cover shrub (Nova and York).", src: ["nmsu-h326"], from: ["elder"] },
				{ id: "garlic", grow: "Fall crop; full sun to part shade, rich well-drained soil.", src: ["nmsu-h221", "nmsu-cr457b"] },
				{ id: "chamomile", grow: "German chamomile is an annual from seed; Roman chamomile is a low perennial ground cover.", src: ["nmsu-h221"] },
				{ id: "calendula", grow: "Annual. Sow outdoors once soil reaches 16 °C (60 °F).", src: ["nmsu-h221"] },
				{ id: "lavender", grow: "Perennial shrub, usually from cuttings. Full sun.", src: ["nmsu-h221"] },
				{ id: "lemonbalm", grow: "Perennial. Sun to shade.", src: ["nmsu-h221"] },
				{ id: "echinacea", grow: "Perennial from seed (germinates best above 21 °C (70 °F)). Sun to light shade.", src: ["nmsu-h221"] },
				{ id: "peppermint", grow: "Perennial from cuttings.", src: ["nmsu-h221"] }
			]
		},

		mountain: {
			name: "Mountain and plateau",
			zones: "4a to 6b",
			where: "Farmington, Los Alamos and Taos (about 6a to 6b), Flagstaff, and the Colorado high country",
			summary: "Short season, cold nights, wind and wildlife. Above about 2,300 m (7,500 ft) cool-season crops do best, and hardy trees and shrubs carry the food forest. Temperature drops about 2 °C (3.5 °F) for every 300 m (1,000 ft) you climb.",
			src: ["csu-7248", "csu-7423"],
			timing: "Direct-seed frost-tolerant crops about 4 weeks before your last frost, or when soil 15 cm (6\") down reads 4 °C (40 °F) at 8 a.m. Example: at about 2,830 m (9,300 ft) the last frost averages June 10 and the first September 15.",
			timingSrc: ["csu-7248"],
			tiers: {
				trees: {
					rec: ["northstar", "dolgo", "serviceberry"],
					options: [
						{ id: "northstar", name: "North Star tart cherry", group: "Cherries", detail: "Hardy tart cherry for Colorado gardens.", pollination: "Tart cherries set fruit on their own.", src: ["csu-cherries", "csu-771"] },
						{ id: "montmorency", name: "Montmorency tart cherry", group: "Cherries", detail: "The standard pie cherry; less frost-vulnerable than sweet cherries.", pollination: "Sets fruit on its own.", src: ["csu-cherries", "csu-771", "nmsu-h310"] },
						{ id: "balaton", name: "Balaton or Danube sour cherry", group: "Cherries", detail: "Do well in northern New Mexico.", src: ["nmsu-h310"] },
						{ id: "dolgo", name: "Dolgo crabapple", group: "Apples", kind: "apple", detail: "Up to about 2,440 m (8,000 ft). Large red fruit; best in a warm spot. Also pollinates apples.", src: ["csu-7423", "nmsu-h310"] },
						{ id: "honeycrisp", name: "Honeycrisp apple", group: "Apples", kind: "apple", needs: "apple", detail: "Late bloomer. Most commercial apple varieties suit higher elevations in New Mexico.", pollination: "Needs another apple variety or a crabapple (Dolgo works).", src: ["nmsu-h310"] },
						{ id: "goldendelicious", name: "Golden Delicious apple", group: "Apples", kind: "apple", needs: "apple", detail: "Slightly more frost-tolerant than Red Delicious.", pollination: "Needs another apple variety or a crabapple.", src: ["nmsu-h310"] },
						{ id: "serviceberry", name: "Serviceberry", group: "Native and wild fruit", detail: "Small tree; edible blue fruit in midsummer. Up to about 2,590 m (8,500 ft); takes part shade.", src: ["csu-7423"] },
						{ id: "chokecherry", name: "Schubert chokecherry", group: "Native and wild fruit", detail: "Colorado native; up to about 2,590 m (8,500 ft); low to moderate water. Reddish-purple fruit clusters the birds love too.", src: ["csu-7423"] },
						{ id: "stanley", name: "Stanley or Early Blue European plum", group: "Plums", detail: "Bloom later and escape frost more often; recommended for the north and high elevations.", src: ["nmsu-h310"] }
					]
				},
				mid: {
					rec: ["currant", "gooseberry", "nanking", "elder"],
					options: [
						{ id: "currant", name: "Red Lake currant", group: "Shrubs", detail: "Currants grow up to about 3,050 m (10,000 ft). Space 1.1 to 1.4 m (3.5 to 4.5 ft). Full sun, tolerates part shade.", pollination: "Self-fruitful.", src: ["csu-7005", "nmsu-h326"] },
						{ id: "gooseberry", name: "Pixwell gooseberry", group: "Shrubs", detail: "Same range and spacing as currants. Thorny.", pollination: "Self-fruitful.", src: ["csu-7005", "nmsu-h326"] },
						{ id: "jostaberry", name: "Jostaberry", group: "Shrubs", detail: "Currant-gooseberry cross; same range as currants, up to about 3,050 m (10,000 ft).", src: ["csu-7005"] },
						{ id: "nanking", name: "Nanking cherry", group: "Shrubs", detail: "Small red edible fruit; full sun; up to about 2,590 m (8,500 ft); low to moderate water.", src: ["csu-7423"] },
						{ id: "elder", name: "Elderberry", group: "Shrubs", detail: "Up to about 2,440 m (8,000 ft); full sun; moderate to high water. See the medicine card for the ⚠.", src: ["csu-7423"] },
						{ id: "carmine", name: "Carmine Jewel bush cherry", group: "Shrubs", detail: "Hardy to USDA zone 2; sweeter than tree tart cherries.", pollination: "Self-pollinating; a second bush raises fruit set.", src: ["nmsu-h326"] },
						{ id: "honeyberry", name: "Honeyberry (haskap)", group: "Shrubs", detail: "Plants survive −48 °C (−55 °F); blossoms take −7 °C (20 °F). First berries of spring.", src: ["nmsu-h326"] }
					]
				},
				ground: {
					rec: ["strawberry", "thyme", "chives"],
					options: [
						{ id: "strawberry", name: "Everbearing strawberries (Ogallala or Fort Laramie)", detail: "The hardier everbearers for Colorado; strawberries adapt even to high elevations. Mulch 2.5 to 5 cm (1 to 2\") of straw by December 1, earlier in the mountains.", src: ["csu-7000"] },
						{ id: "strawberry-jb", name: "June-bearing strawberries (Kent, Mesabi or Honeoye)", detail: "One main crop, usually July.", src: ["csu-7000", "nmsu-h324"] },
						{ id: "wildstrawberry", name: "Wild strawberry", detail: "Native ground cover that spreads by runners; full sun to part shade, moderate water.", src: ["csu-7413"] },
						{ id: "thyme", name: "Thyme", detail: "Mountain ground cover, full sun to part shade, low to moderate water; some leaves season food. Rots in wet soil.", src: ["csu-7413"] },
						{ id: "chives", name: "Chives", detail: "Hardy perennial in mountain gardens.", src: ["csu-7248"] },
						{ id: "mint", name: "Mint (in a sunk pot)", detail: "Some mints are hardy perennials here; keep it potted.", src: ["csu-7248"], med: "peppermint" }
					]
				},
				flowers: {
					rec: ["yarrow", "penstemon-r", "flax"],
					note: "Not for eating. These earn their spot by feeding the bees that pollinate your fruit and the predators and parasitic wasps that eat pests. UC IPM notes the help fades with distance and isn't guaranteed, so plant them close to the trees and beds.", noteSrc: ["nmsu-h169", "ucipm-insectary", "csu-5616"],
					options: [
						{ id: "yarrow", name: "Common yarrow", latin: "Achillea millefolium", group: "Flowers", detail: "Perennial; blooms May to July; moist soil; deer resistant.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-mountains", "csu-5616"], caution: "UC rates yarrow as minor toxicity if eaten (class 2) and a skin irritant (class 4).", cautionSrc: ["ucanr-toxic-list"] },
						{ id: "penstemon-r", name: "Rocky Mountain penstemon", latin: "Penstemon strictus", group: "Flowers", detail: "Perennial; blooms May to July; dry soil; deer resistant.", helps: ["sb", "bb", "lh"], src: ["xerces-mountains", "csu-5616"] },
						{ id: "flax", name: "Blue flax", latin: "Linum lewisii", group: "Flowers", detail: "Perennial; blooms May to September; moist soil; deer resistant.", helps: ["bi"], src: ["xerces-mountains", "csu-5616"] },
						{ id: "prairieclover", name: "White prairie clover", latin: "Dalea candida", group: "Flowers", detail: "Perennial; blooms May to September; dry soil; deer resistant.", helps: ["bi", "sb", "bb"], src: ["xerces-mountains"] },
						{ id: "goldenrod", name: "Missouri goldenrod", latin: "Solidago missouriensis", group: "Flowers", detail: "Perennial; blooms July to September; dry soil.", helps: ["bi", "sb", "bb"], src: ["xerces-mountains", "csu-5616"] },
						{ id: "beeplant", name: "Rocky Mountain beeplant", latin: "Peritoma serrulata", group: "Flowers", detail: "Annual; blooms July to September; dry soil; deer resistant.", helps: ["sb", "bb", "lh"], src: ["xerces-mountains", "csu-5616"] },
						{ id: "blanketflower", name: "Blanketflower", latin: "Gaillardia pulchella", group: "Flowers", detail: "Blooms April to May; moist soil; deer resistant.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-mountains"] },
						{ id: "showymilkweed", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Flowers", detail: "Perennial; blooms May to September; moist soil; deer resistant.", helps: ["bi", "bb", "lh"], src: ["xerces-mountains", "csu-5616"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "rabbitbrush", name: "Rubber rabbitbrush", latin: "Ericameria nauseosa", group: "Shrubs", detail: "Shrub; blooms August to October; dry soil; deer resistant.", helps: ["bi", "sb", "bb", "lh"], src: ["xerces-mountains", "csu-5616"] },
						{ id: "apacheplume", name: "Apache plume", latin: "Fallugia paradoxa", group: "Shrubs", detail: "Shrub; blooms May to June; dry soil.", helps: ["bi", "bb", "lh"], src: ["xerces-mountains"] }
					]
				}
			},
			bedBuild: "Raised beds warm up faster in spring. Staple 6 mm (1/4\") hardware cloth to the bottom before filling to stop voles and pocket gophers.",
			bedBuildSrc: ["csu-7248"],
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "workhorse",
					recipes: [
						{
							id: "workhorse", name: "The cool-season workhorse",
							when: "Seed about 4 weeks before last frost. Broccoli: start indoors 6 to 8 weeks before last frost and transplant 2 weeks before it.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Lettuce and spinach", count: "2 rows" },
								{ plant: "Kale or chard", count: 3 },
								{ plant: "Carrots and beets", count: "2 rows" },
								{ plant: "Broccoli", count: 2 },
								{ plant: "Calendula", count: 3, note: "Direct-seeded along the edge.", med: "calendula" }
							],
							src: ["csu-7248"]
						},
						{
							id: "greens", name: "Greens all season",
							when: "Seed about 4 weeks before last frost.",
							plants: [
								{ plant: "Lettuce", count: "2 rows" },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Kale or chard", count: 4 },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Chives", count: 2 }
							],
							src: ["csu-7248"]
						}
					]
				},
				b: {
					label: "Bed B: warm crops under cover",
					rec: "covered",
					recipes: [
						{
							id: "covered", name: "Warm crops under cover",
							when: "Start squash and beans indoors 4 weeks before last frost; plant out after frost danger. Tomatoes: start 6+ weeks early.",
							plants: [
								{ plant: "Bush beans", count: "1 row" },
								{ plant: "Summer squash", count: 1 },
								{ plant: "Early or cherry tomato (cold-set type)", count: 1, note: "In a water-filled tepee such as Wall o' Water." },
								{ plant: "Chives", count: 2, note: "Hardy perennial." },
								{ plant: "Mint", count: 1, note: "Some mints are hardy here; keep it in a pot.", med: "peppermint" },
								{ plant: "Basil and cilantro", count: "pots", note: "Warm sunny pots, brought in or covered at night." }
							],
							src: ["csu-7248"]
						},
						{
							id: "secondcool", name: "A second cool bed",
							when: "Same timing as Bed A; skips the warm crops entirely, which is the safer bet above about 2,300 m (7,500 ft).",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Carrots and beets", count: "2 rows" },
								{ plant: "Broccoli", count: 2 },
								{ plant: "Calendula", count: 3, med: "calendula" }
							],
							src: ["csu-7248"]
						}
					]
				}
			},
			pests: [
				{ pest: "Voles, gophers, rabbits and deer", what: "The main garden pests in the mountains.", do: ["Hardware cloth under beds plus floating row cover keeps out burrowers, rabbits and chipmunks.", "Rabbits: a 60 cm (2 ft) fence of 2.5 cm (1\") mesh buried 15 cm (6\").", "Deer: a 2.4 m (8 ft) fence, or two 1.2 m (4 ft) fences 1.2 m (4 ft) apart."], src: ["csu-7248"] },
				{ pest: "Frost", what: "Can come in any month at high elevation.", do: ["Floating row cover adds about two weeks at each end of the season; frost blankets another week or two.", "Plastic low tunnels add about a month at each end. Vent them on sunny days."], src: ["csu-7248"] }
			],
			companions: [
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Sweet alyssum edging", effect: "Feeds hoverflies, whose larvae eat aphids.", evidence: "Research-backed", src: ["ucipm-alyssum"] },
				{ pair: "Marigolds against flea beetles", effect: "No research support.", evidence: "Not supported", src: ["umn-companion"] }
			],
			medicine: [
				{ id: "calendula", grow: "Direct-seed in the bed.", src: ["csu-7248"] },
				{ id: "peppermint", grow: "Some mints are hardy perennials here.", src: ["csu-7248"] },
				{ id: "elder", grow: "Mid-cover shrub up to about 2,440 m (8,000 ft).", src: ["csu-7423"], from: ["elder"] }
			]
		},

		socal: {
			name: "Southern California coast and inland valleys",
			zones: "9b to 11",
			where: "San Diego, Los Angeles, Orange County, the Inland Empire valleys",
			summary: "Mild winters, so cool-season crops grow all winter. UC doesn't recommend citrus in the Los Angeles area because of HLB (citrus greening), and lists plenty of other fruit instead.",
			src: ["ucanr-citrus-alt", "ucsd-planting"],
			timing: "Coastal means within about 3 km (2 mi) of the ocean; everywhere else uses the inland dates. UC notes these dates date back to the 1950s to 1970s and the climate is warmer now, so watch the weather too.",
			timingSrc: ["ucsd-planting"],
			tiers: {
				trees: {
					rec: ["fuyu", "mission", "goldnugget", "anna"],
					options: [
						{ id: "fuyu", name: "Fuyu persimmon", group: "Persimmons", detail: "Non-astringent: eat it crisp. Around 7.6 m (25 ft) tall and wide; full sun or part shade. Fall harvest; few pests.", src: ["ucanr-citrus-alt"] },
						{ id: "hachiya", name: "Hachiya persimmon", group: "Persimmons", detail: "Must be fully soft-ripe or it's bitter. Same size and care as Fuyu.", src: ["ucanr-citrus-alt"] },
						{ id: "mission", name: "Black Mission fig", group: "Figs", detail: "Figs reach 3 to 9 m (10 to 30 ft) and spread wide, or live in a container. Full sun; drought tolerant. Some varieties crop twice a year.", src: ["ucanr-citrus-alt"] },
						{ id: "brownturkey", name: "Brown Turkey fig", group: "Figs", detail: "On UC's list, with Black Jack, Conadria, Italian Honey and Panache.", src: ["ucanr-citrus-alt"] },
						{ id: "goldnugget", name: "Gold Nugget loquat", group: "Loquats", detail: "Orange-fleshed. Loquats grow 3 to 6 m (10 to 20 ft), take part shade, and fruit in spring. Deep watering for a good crop.", src: ["ucanr-citrus-alt"] },
						{ id: "champagne", name: "Champagne loquat", group: "Loquats", detail: "White-fleshed choice; same care as other loquats.", src: ["ucanr-citrus-alt"] },
						{ id: "li", name: "Li or Lang jujube", group: "Jujubes", detail: "About 4.6 m (15 ft). Takes heat and cold, so it suits hot inland valleys. More drought tolerant than most fruit trees; pest resistant. Not for containers.", src: ["ucanr-citrus-alt"] },
						{ id: "anna", name: "Anna apple", group: "Apples", kind: "apple", detail: "Low-chill apple on UC's list.", pollination: "Self-fruitful; Dorsett Golden can also pollinate it.", src: ["ucanr-citrus-alt", "ua-az1269"] },
						{ id: "dorsett", name: "Dorsett Golden apple", group: "Apples", kind: "apple", detail: "Low-chill apple on UC's list.", pollination: "Self-fruitful; also pollinates Anna.", src: ["ucanr-citrus-alt", "ua-az1269"] },
						{ id: "beverlyhills", name: "Beverly Hills apple", group: "Apples", kind: "apple", detail: "Low-chill apple on UC's list.", pollination: "Self-fruitful.", src: ["ucanr-citrus-alt", "ua-az1269"] },
						{ id: "avocado", name: "Avocado", group: "Other", detail: "On UC's alternatives list, without growing notes there.", src: ["ucanr-citrus-alt"] },
						{ id: "blackmulberry", name: "Black mulberry (Morus nigra)", group: "Mulberries", legal: "mulberry", detail: "Generally the smallest mulberry and the most practical for home gardens; more popular in warm, dry places like California. Mulberries want full sun and take dry spells once established. Roots are shallow and wide, so keep it off paving and away from the beds. Ripe fruit stains walks and draws birds.", src: ["ufifas-mulberry", "ucipm-mulberry"] },
						{ id: "whitemulberry", name: "Light-fruited mulberry (Tehama or King White Pakistan)", group: "Mulberries", legal: "mulberry", detail: "Light-colored fruit cuts down the staining mess. Mulberries are fast-growing and most reach 6 to 18 m (20 to 60 ft), so plan for a big tree.", src: ["ufifas-mulberry", "ucipm-mulberry"] }
					]
				},
				mid: {
					rec: ["feijoa", "pomegranate", "rosemary", "lavender"],
					options: [
						{ id: "feijoa", name: "Feijoa (pineapple guava)", group: "Shrubs", detail: "Evergreen shrub or hedge with edible petals. Drought tolerant once established, with some summer water for fruit; takes about −12 to −9 °C (10 to 15 °F). Pick fruit up after it drops.", src: ["ucanr-feijoa", "ucmg-pineapple-guava"] },
						{ id: "pomegranate", name: "Pomegranate (Wonderful, Eversweet or Parfianka)", group: "Shrubs", detail: "Usually about 4.6 m (15 ft); give it the sunniest spot. Drought tolerant but yields better with regular water; pest and disease resistant.", src: ["ucanr-citrus-alt"] },
						{ id: "rosemary", name: "Rosemary", group: "Herb shrubs", detail: "Stiff, scented leaves that snails leave alone.", src: ["ucmg-oc-snails"] },
						{ id: "lavender", name: "Lavender", group: "Herb shrubs", detail: "Snail-proof; doubles as a medicine plant.", src: ["ucmg-oc-snails"], med: "lavender" },
						{ id: "sage", name: "Sage", group: "Herb shrubs", detail: "Snail-proof perennial; doubles as a medicine plant.", src: ["ucmg-oc-snails"], med: "sage" },
						{ id: "lantana", name: "Lantana", group: "Flowering shrubs", detail: "Snail-proof flowering shrub for pollinators. ⚠ Not edible.", src: ["ucmg-oc-snails"] }
					]
				},
				ground: {
					rec: ["strawberry", "nasturtium", "alyssum"],
					options: [
						{ id: "strawberry", name: "Strawberries", detail: "South coast: plant short-day kinds October 10 to November 1, day-neutral kinds October 10 to 25. Keep them off ground that just grew tomatoes or squash (Verticillium wilt).", src: ["ucipm-strawberry", "ucipm-strawberry-tips"] },
						{ id: "nasturtium", name: "Nasturtium", detail: "Snail-proof, and draws squash bugs off squash.", src: ["ucmg-oc-snails", "umn-companion"] },
						{ id: "alyssum", name: "Sweet alyssum", detail: "Feeds hoverflies, whose larvae eat aphids. Keep it away from brassicas (Bagrada bug host).", src: ["ucipm-alyssum", "ucipm-bagrada"] },
						{ id: "sage-g", name: "Sage (low patch)", detail: "Snail-proof herb that fills a sunny gap.", src: ["ucmg-oc-snails"], med: "sage" }
					]
				},
				flowers: {
					rec: ["buckwheat-ca", "yarrow", "sage-cl"],
					note: "Not for eating. These earn their spot by feeding the bees that pollinate your fruit and the predators and parasitic wasps that eat pests. UC IPM notes the help fades with distance and isn't guaranteed, so plant them close to the trees and beds.", noteSrc: ["nmsu-h169", "ucipm-insectary", "csu-5616"],
					options: [
						{ id: "yarrow", name: "Common yarrow", latin: "Achillea millefolium", group: "Flowers", detail: "Perennial, 30 to 60 cm (1 to 2 ft); low water; dies back in fall.", helps: ["bi", "pol"], src: ["ucmg-natives"], caution: "UC rates yarrow as minor toxicity if eaten (class 2) and a skin irritant (class 4).", cautionSrc: ["ucanr-toxic-list"] },
						{ id: "poppy", name: "California poppy", latin: "Eschscholzia californica", group: "Flowers", detail: "UC IPM shows it in an insectary strip planted beside a tomato field.", helps: ["bi"], src: ["ucipm-insectary"], caution: "UC lists the whole plant as toxic if eaten, affecting the nervous system.", cautionSrc: ["ucanr-8560"] },
						{ id: "buckwheat-ca", name: "California buckwheat", latin: "Eriogonum fasciculatum", group: "Shrubs", detail: "Evergreen shrub about 90 cm (3 ft); drought tolerant; creamy blooms that age to rust; deer resistant. Birds use it too.", helps: ["bi", "pol"], src: ["ucmg-natives"] },
						{ id: "sage-cl", name: "Cleveland sage", latin: "Salvia clevelandii", group: "Shrubs", detail: "Shrub 90 cm to 1.5 m (3 to 5 ft); low water; purple flowers. Butterflies and birds visit too.", helps: ["pol"], src: ["ucmg-natives"] },
						{ id: "redbud", name: "Western redbud", latin: "Cercis occidentalis", group: "Shrubs and small trees", detail: "Shrub or small tree up to 6 m (20 ft); low water; spring bloom. Leafcutter bees cut its leaves to line their nests.", helps: ["pol"], src: ["ucmg-natives"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: warm season",
					rec: "salsa",
					recipes: [
						{
							id: "salsa", name: "Salsa and sauce",
							when: "Tomato plants: coastal March to July, inland April to June. Peppers: coastal April to July, inland April to June. Cucumbers: coastal mid-March to July, inland April to July.",
							plants: [
								{ plant: "Tomato", count: 2, spacing: "45 to 120 cm (18 to 48\")", note: "North edge." },
								{ plant: "Pepper", count: 2, spacing: "30 to 60 cm (12 to 24\")" },
								{ plant: "Cucumber", count: 2, note: "On a trellis at one end." },
								{ plant: "Basil", count: 4, note: "Between the tomatoes (thrips)." },
								{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
							],
							src: ["ucsd-planting", "nmsu-cr457b", "umn-companion"]
						},
						{
							id: "corn", name: "Corn, beans and squash",
							when: "Snap beans: coastal mid-March to August, inland April to mid-August. Sweet corn: coastal mid-March to July, inland April to July. Summer squash: coastal mid-March to August, inland April to July.",
							plants: [
								{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
								{ plant: "Snap beans", count: "1 row" },
								{ plant: "Summer squash", count: 1 },
								{ plant: "Nasturtium", count: 2 }
							],
							src: ["ucsd-planting", "umn-companion"]
						},
						{
							id: "melons", name: "Melons and eggplant",
							when: "Cantaloupe, watermelon and eggplant plants: April to June, coastal and inland.",
							plants: [
								{ plant: "Eggplant", count: 2, note: "North edge." },
								{ plant: "Cantaloupe", count: 2 },
								{ plant: "Watermelon (small type)", count: 1, note: "Let it run over the edge." },
								{ plant: "Basil", count: 3 }
							],
							src: ["ucsd-planting"]
						}
					]
				},
				b: {
					label: "Bed B: cool season",
					rec: "roots",
					recipes: [
						{
							id: "roots", name: "Roots, greens and peas",
							when: "Lettuce, carrots, beets, kale and spinach from September. Peas: coastal September to March, inland January to March. Short-day bulb onions: October to December.",
							plants: [
								{ plant: "Kale", count: 3 },
								{ plant: "Leaf lettuce", count: 6, spacing: "20 to 30 cm (8 to 12\")" },
								{ plant: "Carrots and beets", count: "2 rows" },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Sage", count: 1, note: "Corner; snail-resistant perennial.", med: "sage" }
							],
							src: ["ucsd-planting", "ucmg-oc-snails"]
						},
						{
							id: "brassicas", name: "Brassicas",
							when: "Broccoli and cabbage plants September to February; kale September to April; radishes from September.",
							plants: [
								{ plant: "Broccoli", count: 3 },
								{ plant: "Cabbage", count: 2 },
								{ plant: "Kale", count: 3 },
								{ plant: "Radishes", count: "1 row" }
							],
							warn: "Watch fall brassica seedlings for Bagrada bug.",
							src: ["ucsd-planting", "ucipm-bagrada"]
						},
						{
							id: "salad", name: "Salad and onions",
							when: "Leaf lettuce, chard, green onions and radishes from September; short-day bulb onions October to December.",
							plants: [
								{ plant: "Leaf lettuce", count: 8, spacing: "20 to 30 cm (8 to 12\")" },
								{ plant: "Chard", count: 3 },
								{ plant: "Green onions", count: "1 row" },
								{ plant: "Bulb onions (short-day)", count: "1 row" },
								{ plant: "Radishes", count: "1 row" }
							],
							src: ["ucsd-planting"]
						}
					]
				}
			},
			pests: [
				{ pest: "Snails and slugs", what: "Night feeders on seedlings and soft leaves. Look for slime trails. In mild coastal areas they're active all year.", do: ["Handpick at night or after watering in the late afternoon.", "Lay boards raised about 2.5 cm (1\") off the ground as traps and scrape them off daily.", "Water by drip or in the morning so surfaces dry out.", "Copper barrier around a bed that's already snail-free.", "Baits only alongside removing hiding spots and moisture; iron phosphate is safer around pets and kids than metaldehyde."], src: ["ucipm-snails", "ucmg-oc-snails"] },
				{ pest: "Bagrada bug", what: "Shield bug on young brassicas (kale, broccoli, radish) in Southern California.", do: ["Watch fall brassica seedlings closely.", "Keep sweet alyssum, a mustard-family host, away from the brassicas."], src: ["ucipm-bagrada"] },
				{ pest: "HLB (citrus greening)", what: "A citrus disease spread by the Asian citrus psyllid. It affects all citrus, kumquats and mandarins included.", do: ["No citrus in this plan, per UC's advice for the Los Angeles area."], src: ["ucanr-citrus-alt"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Rosemary, sage, lavender and nasturtium near the beds", effect: "Plants snails skip, so they don't feed the snail population.", evidence: "Extension advice", src: ["ucmg-oc-snails"] },
				{ pair: "Sweet alyssum by the warm bed", effect: "Feeds hoverflies, whose larvae eat aphids. Keep it away from brassicas (Bagrada).", evidence: "Research-backed", src: ["ucipm-alyssum", "ucipm-bagrada"] },
				{ pair: "Marigolds dotted in against nematodes", effect: "Only works as a dense cover or trap crop before planting.", evidence: "Only as a cover crop", src: ["lsu-marigold"] }
			],
			medicine: [
				{ id: "sage", grow: "Snail-resistant perennial.", src: ["ucmg-oc-snails"] },
				{ id: "lavender", grow: "Mid-cover shrub; snail-resistant.", src: ["ucmg-oc-snails"] }
			]
		},
		hawaii: {
			name: "Hawaiʻi",
			zones: "9a to 13b",
			where: "All the main islands. Elevation and windward or leeward side matter more than the zone number.",
			summary: "Elevation sets the climate: citrus, mango and breadfruit want the lowlands, poha and cool-season vegetables do better upcountry. Wind and salt spray limit avocado, lychee and breadfruit, so give them shelter.",
			src: ["ctahr-fn14", "ctahr-hc3", "ctahr-breadfruit", "ctahr-hc4"],
			timing: "Tomatoes are grown year-round in most places. Lettuce and broccoli do best at 16 to 21 °C (60 to 70 °F); head lettuce rarely does well above 24 °C (75 °F), so grow leaf types in the warm lowlands. Peppers: dry lowlands plant in late fall or winter, uplands in spring or early summer.",
			timingSrc: ["ctahr-hgv5", "ctahr-hgv6", "ctahr-hgv2", "ctahr-hgv3"],
			tiers: {
				trees: {
					rec: ["mandarin-hi", "breadfruit", "lychee"],
					options: [
						{ id: "mandarin-hi", name: "Mandarin (Fairchild, Fremont, Lee or Nova)", group: "Citrus", detail: "Navels and tangerines do best at about 150 to 300 m (500 to 1,000 ft). Plant 4.6 to 6 m (15 to 20 ft) from other trees and buildings; leeward sites are preferred.", src: ["ctahr-fn14"] },
						{ id: "navel-hi", name: "Navel orange (Pera, Rarotonga Seedless, Rico No. 2 or Tabata)", group: "Citrus", detail: "Same elevation and spacing as mandarins.", src: ["ctahr-fn14"] },
						{ id: "meyer-hi", name: "Meyer lemon, Bearss lime or Key lime", group: "Citrus", detail: "Lemons and limes do best above about 300 m (1,000 ft). Same spacing as other citrus.", src: ["ctahr-fn14"] },
						{ id: "kumquat-hi", name: "Kumquat (Nagami, Meiwa or Marumi)", group: "Citrus", detail: "Small citrus; most citrus does best from sea level to about 150 m (500 ft).", src: ["ctahr-fn14"] },
						{ id: "breadfruit", name: "Breadfruit (ʻulu)", group: "Other", detail: "Canopy 10.7 to 15 m (35 to 50 ft). Grows from about 9 to 460 m (30 to 1,500 ft) with 1,020 to 3,680 mm (40 to 145 in) of rain a year, best 1,520 to 2,540 mm (60 to 100 in). Bears at 5 to 7 years, mid-summer to late fall. Doesn't take salt, and limbs break in wind.", src: ["ctahr-breadfruit"] },
						{ id: "lychee", name: "Lychee (Groff, Kaimana or Kwai Mi)", group: "Other", detail: "Up to 12 m (40 ft); Kaimana stays more compact. Plant 7.6 to 9 m (25 to 30 ft) from buildings. Sea level to about 610 m (2,000 ft) with 1,520 to 3,560 mm (60 to 140 in) of rain, sheltered from wind. Early kinds ripen May to June, late kinds mid-July to September. Bulbuls and white-eyes eat the fruit.", src: ["ctahr-hc1"] },
						{ id: "mango", name: "Mango (Fairchild, Gouveia, Harders, Keitt, Momi K, Pope or Rapoza)", group: "Other", detail: "Can reach 27 m (90 ft) tall and 24 m (80 ft) wide; plant 10.7 to 12 m (35 to 40 ft) apart. Best below about 365 m (1,200 ft) on the dry leeward side with under 1,520 mm (60 in) of rain; anthracnose is a problem in wet areas, and Fairchild resists it somewhat. Harvest June to September.", src: ["ctahr-hc2"] },
						{ id: "avocado-hi", name: "Avocado (Sharwil, Kahaluu, Murashige, Ohata or Greengold)", group: "Other", detail: "Trees reach 12 to 24 m (40 to 80 ft); plant 7.6 to 9 m (25 to 30 ft) apart. Keep it off the shoreline and out of the wind; soil pH 6.2 or higher. Pick mature but still hard, and cut the fruit off rather than pulling.", pollination: "Avocados flower as A or B types; both are usually growing nearby in residential areas.", src: ["ctahr-hc4"] }
					]
				},
				mid: {
					rec: ["banana", "papaya", "poha"],
					options: [
						{ id: "banana", name: "Banana (Williams, Grand Nain, Chinese dwarf or Dwarf Brazilian 'apple')", group: "Herbaceous", detail: "Space mats 2.4 to 3 m (8 to 10 ft) apart and keep 4 or 5 suckers per mat; shelter from wind. Flowers 9 to 12 months after planting; harvest 60 to 90 days after that. Bluefields is susceptible to Panama wilt.", src: ["ctahr-banana"] },
						{ id: "papaya", name: "Papaya", group: "Herbaceous", detail: "Plant 3 seedlings per spot: that gives about a 96% chance at least one is a hermaphrodite, which bears on its own. Female plants drop their fruit at golf-ball size if nothing pollinates them.", src: ["ctahr-fn5"] },
						{ id: "poha", name: "Poha (cape gooseberry)", group: "Shrubs", detail: "About 0.9 m (3 ft) tall; space 1.2 m (4 ft). Best at about 460 to 1,220 m (1,500 to 4,000 ft); fruit runs smaller lower down. Ready 3 to 5 months after transplanting; pick when the husk turns straw yellow.", src: ["ctahr-hc3"] }
					]
				},
				ground: {
					rec: ["basil-hi", "cilantro-hi", "buckwheat-hi"],
					options: [
						{ id: "basil-hi", name: "Basil", detail: "Let a few plants bolt: the flowers draw bees and other insects.", src: ["ctahr-floral"] },
						{ id: "cilantro-hi", name: "Cilantro", detail: "A row of it in flower draws lady beetles, hoverflies and parasitic wasps.", src: ["ctahr-uhmg-faq"] },
						{ id: "buckwheat-hi", name: "Buckwheat (cover row)", detail: "Draws lady beetles, hoverflies and parasitic wasps. Trim it before it sets seed.", src: ["ctahr-uhmg-faq", "ctahr-floral"] },
						{ id: "ilima-papa", name: "ʻIlima papa", latin: "Sida fallax", detail: "Native ground cover for pollinators.", src: ["ctahr-natives"] }
					]
				},
				flowers: {
					rec: ["marigold-hi", "cosmos-hi", "aalii"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the predators and parasitic wasps that eat pests.",
					noteSrc: ["ctahr-floral", "ctahr-natives"],
					options: [
						{ id: "marigold-hi", name: "Signet marigold", latin: "Tagetes tenuifolia", group: "Flowers", detail: "Draws bees, lady beetles, hover flies and parasitic wasps; with cosmos it also feeds minute pirate bugs.", helps: ["bi", "pol"], src: ["ctahr-floral", "ctahr-uhmg-faq"] },
						{ id: "cosmos-hi", name: "Cosmos", group: "Flowers", detail: "Feeds minute pirate bugs, which eat thrips and mites.", helps: ["bi"], src: ["ctahr-uhmg-faq"] },
						{ id: "sunflower-hi", name: "Sunflower", group: "Flowers", detail: "Draws bees and other floral visitors.", helps: ["pol"], src: ["ctahr-floral"] },
						{ id: "borage-hi", name: "Borage", group: "Flowers", detail: "Draws bees and other floral visitors.", helps: ["pol"], src: ["ctahr-floral"] },
						{ id: "aalii", name: "ʻAʻaliʻi", latin: "Dodonaea viscosa", group: "Native shrubs", detail: "Native shrub 0.6 to 1.8 m (2 to 6 ft); takes drought, wind and salt. Host plant for the native Blackburn butterfly.", helps: ["lh", "pol"], src: ["ctahr-natives"] },
						{ id: "mao", name: "Maʻo (Hawaiian cotton)", latin: "Gossypium tomentosum", group: "Native shrubs", detail: "Native shrub 0.6 to 1.8 m (2 to 6 ft).", helps: ["pol"], src: ["ctahr-natives"] },
						{ id: "pohinahina", name: "Pōhinahina", latin: "Vitex rotundifolia", group: "Native shrubs", detail: "Low native shrub under 0.6 m (2 ft) tall that spreads 1.8 to 2.4 m (6 to 8 ft).", helps: ["pol"], src: ["ctahr-natives"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: warm crops",
					rec: "tomato",
					recipes: [
						{ id: "tomato", name: "Tomatoes, peppers and pole beans", when: "Tomatoes any time of year in most places. Peppers: late fall or winter in the dry lowlands, spring or early summer upland. Pole beans are ready in about 6 weeks.", plants: [
							{ plant: "Tomato (N-63, N-65 or Anahu)", count: 2, spacing: "38 cm (15\") apart, rows 60 to 75 cm (24 to 30\")", note: "North edge, in cages 0.9 to 1.8 m (3 to 6 ft) tall." },
							{ plant: "Bell pepper (Keystone Resistant Giant, Yolo Wonder L or Bell Boy Hybrid)", count: 2, spacing: "30 cm (12\")" },
							{ plant: "Pole beans (Hawaiian Wonder, Poamoho or Manoa Wonder)", count: "1 row", note: "On a trellis." },
							{ plant: "Basil", count: 3, note: "Let one bolt for the bees." },
							{ plant: "Signet marigold", count: 2 }
						], src: ["ctahr-hgv5", "ctahr-hgv3", "ctahr-hgv8", "ctahr-floral"] },
						{ id: "corn-hi", name: "Sweet corn block", when: "Lowland corn silks in 50 to 65 days and is ready 16 to 18 days later; highland corn takes 95 to 110 days to silk.", plants: [
							{ plant: "Sweet corn (Hawaiian Supersweet #10 or #9)", count: "block", spacing: "About 0.19 m² (2 sq ft) per plant", note: "Run the rows parallel to the trade winds." },
							{ plant: "Bush beans (Greencrop or Magnum)", count: "1 row" }
						], src: ["ctahr-hgv4", "ctahr-hgv8"] }
					]
				},
				b: {
					label: "Bed B: cool crops",
					rec: "greens-hi",
					recipes: [
						{ id: "greens-hi", name: "Greens, carrots and peas", when: "Cool months in the lowlands; most of the year upcountry. Carrots take about 4 months.", plants: [
							{ plant: "Leaf lettuce (Green Mignonette, 'Manoa lettuce')", count: 6, note: "The low-elevation choice." },
							{ plant: "Carrots (Nantes type)", count: "2 rows", spacing: "Thin to 5 to 10 cm (2 to 4\")", note: "Roots run short above 24 °C (75 °F)." },
							{ plant: "Broccoli", count: 2, note: "Lowlands: Greenbud, DeCicco, Green Comet. Above 610 m (2,000 ft): Waltham 29, Atlantic, Premium Crop." },
							{ plant: "Edible-pod pea (Manoa Sugar)", count: "1 row", note: "North edge, on a trellis 1.2 to 1.5 m (4 to 5 ft). Does better at higher elevations." },
							{ plant: "Cilantro", count: "1 row", note: "Let it flower for beneficial insects." }
						], src: ["ctahr-hgv2", "ctahr-hgv1", "ctahr-hgv6", "ctahr-hgv11", "ctahr-uhmg-faq"] },
						{ id: "cauli-hi", name: "Cauliflower and broccoli", when: "Cool months; pick the variety by elevation.", plants: [
							{ plant: "Cauliflower", count: 3, spacing: "30 to 38 cm (12 to 15\")", note: "Pua Kea below 300 m (1,000 ft); Snow King or Snow Queen at 300 to 760 m (1,000 to 2,500 ft)." },
							{ plant: "Broccoli", count: 3 },
							{ plant: "Leaf lettuce", count: 4 }
						], src: ["ctahr-hgv7", "ctahr-hgv6"] }
					]
				}
			},
			pests: [
				{ pest: "Slugs and snails (rat lungworm)", what: "They carry rat lungworm, which can infect people who eat them by accident on raw produce. The semi-slug Parmarion martensi carries more of it.", do: ["Never handle them barehanded: use gloves or tongs.", "Kill collected snails and slugs in salt water for 48 hours; don't crush or compost them.", "Clear fallen fruit and hiding spots, don't leave pet food out overnight, and water early in the morning by drip.", "Copper bands at least 5 cm (2\") wide around beds. Iron phosphate bait is safe around pets; metaldehyde is poisonous to them.", "Wash all produce well before eating, especially leafy greens."], src: ["ctahr-rlw", "ctahr-fst35"] },
				{ pest: "Fruit flies", what: "Lay eggs in fruit and vegetables; the larvae ruin them.", do: ["Pick up infested fruit and seal it tightly in thick plastic bags, or bury it at least 46 cm (18\") deep.", "Only compost it in a covered pile that reaches 60 °C (140 °F).", "Protein bait sprays and male-lure traps help."], src: ["ctahr-fruitfly"] },
				{ pest: "Sprays and the bees", what: "Broad-spectrum sprays kill the beneficial insects the flowers bring in.", do: ["Avoid broad-spectrum insecticides.", "Neem can kill honey bees; don't spray it on blooms."], src: ["ctahr-uhmg-faq"] }
			],
			companions: [
				{ pair: "Buckwheat and cilantro rows near the beds", effect: "Draw lady beetles, hoverflies and parasitic wasps.", evidence: "Extension advice", src: ["ctahr-uhmg-faq"] },
				{ pair: "Marigold and cosmos near the beds", effect: "Feed minute pirate bugs, which eat thrips and mites.", evidence: "Extension advice", src: ["ctahr-uhmg-faq"] },
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		pnw: {
			name: "Pacific Northwest, west of the Cascades",
			zones: "8a to 9b",
			where: "Western Oregon and Washington: Portland, Salem, Eugene, Seattle, Tacoma, Olympia and the coast",
			summary: "Pick scab-resistant apples and leaf-curl-resistant peaches. Spotted wing drosophila hits soft fruit and slugs hit everything, so plan for both.",
			src: ["osu-ec819", "wsu-eb0937", "osu-swd", "osu-em9155"],
			timing: "Dates below are from OSU's chart: the first range is the coast, the second the inland valleys (Willamette, Puget lowlands). Warm crops (tomatoes, peppers, beans, squash) go out in May or June; many cool crops can be planted from late winter into summer, and garlic in fall.",
			timingSrc: ["osu-ec871"],
			tiers: {
				trees: {
					rec: ["liberty", "enterprise", "italianplum", "lapins"],
					options: [
						{ id: "liberty", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab-resistant, one of the picks for western Washington and Oregon.", pollination: "Needs a second apple variety in bloom at the same time.", src: ["wsu-eb0937", "osu-ec819"] },
						{ id: "akane", name: "Akane apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab-resistant apple on OSU's list.", pollination: "Needs a second apple variety in bloom at the same time.", src: ["osu-ec819"] },
						{ id: "enterprise", name: "Enterprise or Pristine apple", group: "Apples", kind: "apple", needs: "apple", detail: "Disease-resistant picks for western Washington. Skip Gravenstein and Jonagold as pollinators: their pollen is sterile.", pollination: "Needs a second apple variety in bloom at the same time.", src: ["wsu-eb0937"] },
						{ id: "orcas", name: "Orcas pear", group: "Pears", kind: "pear", needs: "pear", detail: "European pear on WSU's western Washington list.", pollination: "Plant a second pear variety.", src: ["wsu-eb0937", "osu-ec819"] },
						{ id: "rescue", name: "Rescue or Blake's Pride pear", group: "Pears", kind: "pear", needs: "pear", detail: "European pears on WSU's western Washington list.", pollination: "Plant a second pear variety.", src: ["wsu-eb0937", "osu-ec819"] },
						{ id: "asianpear-pnw", name: "Asian pear (Shinseiki, Chojuro or Hosui)", group: "Pears", detail: "Crisp, round pears.", pollination: "OSU suggests planting 2 or 3 varieties for pollination.", src: ["osu-ec819", "wsu-eb0937"] },
						{ id: "italianplum", name: "Italian or Stanley prune plum", group: "Plums", detail: "European plums for drying or fresh eating.", pollination: "Japanese and European plums bloom at different times and don't pollinate each other.", src: ["osu-ec819", "wsu-eb0937"] },
						{ id: "shiro", name: "Shiro or Methley plum", group: "Plums", detail: "Japanese plums.", pollination: "Japanese and European plums bloom at different times and don't pollinate each other.", src: ["wsu-eb0937"] },
						{ id: "lapins", name: "Lapins or Sweetheart sweet cherry", group: "Cherries", detail: "Bing cracks; these are self-fertile picks.", pollination: "Self-fertile.", src: ["wsu-eb0937", "osu-ec819"] },
						{ id: "montmorency-pnw", name: "Montmorency tart cherry", group: "Cherries", detail: "The pie cherry; Surefire is another choice.", src: ["wsu-eb0937", "osu-ec819"] },
						{ id: "frostpeach", name: "Frost peach", group: "Peaches", detail: "Resistant to peach leaf curl.", src: ["osu-ec819", "wsu-eb0937"] },
						{ id: "desertking", name: "Desert King fig", group: "Figs", detail: "WSU's pick: most figs' fall crops don't ripen in western Washington.", src: ["wsu-eb0937", "osu-ec819"] },
						{ id: "fuyu-pnw", name: "Fuyu persimmon", group: "Persimmons", detail: "Non-astringent persimmon on OSU's list.", src: ["osu-ec819"] }
					]
				},
				mid: {
					rec: ["blueberry", "raspberry-fall", "hardykiwi"],
					options: [
						{ id: "blueberry", name: "Blueberries (Duke, Bluecrop, Chandler or Aurora)", group: "Shrubs", detail: "Duke is early, Bluecrop and Chandler mid-season, Aurora late; mix them to spread the harvest. Bushes grow 1.5 to 2.7 m (5 to 9 ft).", pollination: "Planting more than one variety gives bigger berries.", src: ["pnw656"] },
						{ id: "raspberry-fall", name: "Fall-bearing raspberries (Autumn Bliss, Heritage or Caroline)", group: "Canes", detail: "Fall-bearers suit home gardens. Autumn Bliss has good root rot resistance.", src: ["pnw655"] },
						{ id: "hardykiwi", name: "Issai hardy kiwi", group: "Vines", detail: "Hardy kiwi vine on WSU's list.", pollination: "Self-fruitful. Other hardy kiwis need one male per up to 9 females.", src: ["wsu-eb0937"] },
						{ id: "grape-pnw", name: "Table grapes (Interlaken, Reliance, Canadice or Vanessa)", group: "Vines", detail: "WSU's picks for western Washington.", src: ["wsu-eb0937"] }
					]
				},
				ground: {
					rec: ["strawberry-jb-pnw", "strawberry-dn-pnw", "garlic-g"],
					options: [
						{ id: "strawberry-jb-pnw", name: "June-bearing strawberries", detail: "One big crop in early summer. One variety is enough; OSU doesn't recommend everbearers.", src: ["osu-ec1307", "osu-ec1618"] },
						{ id: "strawberry-dn-pnw", name: "Day-neutral strawberries", detail: "In the Willamette Valley they fruit from May to early October.", src: ["osu-ec1307"] },
						{ id: "garlic-g", name: "Garlic patch", detail: "Plant cloves September to October on the coast, September to February in the valleys.", src: ["osu-ec871"], med: "garlic" }
					]
				},
				flowers: {
					rec: ["yarrow-pnw", "dougaster", "alyssum-pnw"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the predators and parasitic wasps that eat pests. Don't spray anything while they're in bloom.",
					noteSrc: ["xerces-maritime", "pnw550"],
					options: [
						{ id: "yarrow-pnw", name: "Common yarrow", latin: "Achillea millefolium", group: "Native flowers", detail: "Native perennial; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-maritime", "pnw550"], caution: "UC rates yarrow as minor toxicity if eaten (class 2) and a skin irritant (class 4).", cautionSrc: ["ucanr-toxic-list"] },
						{ id: "dougaster", name: "Douglas aster", latin: "Symphyotrichum subspicatum", group: "Native flowers", detail: "Native perennial.", helps: ["sb", "bi"], src: ["xerces-maritime"] },
						{ id: "goldenrod-pnw", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Native flowers", detail: "Native perennial.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-maritime"] },
						{ id: "woollysun", name: "Common woolly sunflower", latin: "Eriophyllum lanatum", group: "Native flowers", detail: "Native perennial.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-maritime"] },
						{ id: "showymilkweed", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Native flowers", detail: "Native perennial.", helps: ["lh", "bi", "bb"], src: ["xerces-maritime"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "redcurrant-fl", name: "Red-flowering currant", latin: "Ribes sanguineum", group: "Native shrubs", detail: "Native shrub.", helps: ["lh", "bb"], src: ["xerces-maritime"] },
						{ id: "alyssum-pnw", name: "Sweet alyssum", latin: "Lobularia maritima", group: "Flowers from seed", detail: "Draws hover flies, tachinid flies and small wasps.", helps: ["bi"], src: ["pnw550"] },
						{ id: "cosmos-pnw", name: "Cosmos", latin: "Cosmos bipinnatus", group: "Flowers from seed", detail: "Draws hover flies, lacewings and minute pirate bugs.", helps: ["bi"], src: ["pnw550"] },
						{ id: "phacelia", name: "Phacelia", latin: "Phacelia tanacetifolia", group: "Flowers from seed", detail: "Insectary annual on the PNW 550 list.", helps: ["bi"], src: ["pnw550"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: warm season",
					rec: "summer-pnw",
					recipes: [
						{ id: "summer-pnw", name: "Tomatoes, beans and squash", when: "Tomatoes: May to June on the coast, May in the valleys. Peppers: May, or May to June in the valleys. Snap beans: May to June. Summer squash: May on the coast, May to June in the valleys.", plants: [
							{ plant: "Tomato", count: 2, spacing: "60 cm (24\")", note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Bush snap beans", count: "1 row" },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." },
							{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
						], src: ["osu-ec871", "umn-companion"] },
						{ id: "corn-pnw", name: "Corn and cucumbers", when: "Sweet corn: April to May on the coast, April to June in the valleys. Cucumbers: April to June coast, May to June valleys.", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
							{ plant: "Cucumber", count: 2, note: "On a trellis at one end." },
							{ plant: "Bush beans", count: "1 row" }
						], src: ["osu-ec871"] }
					]
				},
				b: {
					label: "Bed B: cool season",
					rec: "greens-pnw",
					recipes: [
						{ id: "greens-pnw", name: "Greens, roots and peas", when: "Valleys: peas February to May, carrots March to mid-July, beets March to June, leaf lettuce April to August. The coast can start most of these earlier (peas and carrots from January).", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Leaf lettuce", count: 6, spacing: "15 cm (6\")" },
							{ plant: "Kale", count: 2, spacing: "60 cm (24\")" },
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Broccoli", count: 2, spacing: "30 to 60 cm (12 to 24\")" }
						], src: ["osu-ec871"] },
						{ id: "winter-pnw", name: "Fall and winter bed", when: "Garlic in fall (September to October coast, September to February valleys). Spinach August to February on the coast, April and September in the valleys. Cabbage July to September on the coast.", plants: [
							{ plant: "Garlic", count: "2 rows", med: "garlic" },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Kale", count: 2, spacing: "60 cm (24\")" },
							{ plant: "Cabbage", count: 2 }
						], src: ["osu-ec871"] }
					]
				}
			},
			pests: [
				{ pest: "Slugs", what: "Night feeders on seedlings, berries and greens.", do: ["Lay boards as traps and scrape off what hides under them each morning; beer traps work too.", "Put your effort in during September to October and early spring.", "A barrier of diatomaceous earth about 2.5 cm (1\") deep and 7.5 cm (3\") wide around a bed.", "Iron phosphate bait is safer around pets and kids than metaldehyde."], src: ["osu-em9155", "ucipm-snails"] },
				{ pest: "Spotted wing drosophila", what: "A fruit fly that lays eggs in ripening soft fruit: berries, cherries, plums.", do: ["Pick fruit when it is nearly ripe.", "Bag infested fruit and leave it in the sun or put it in the trash; don't compost it.", "Netting with holes under 1 mm keeps them off; chill picked fruit at 1 to 2 °C (34 to 35 °F).", "Traps only tell you they've arrived; they don't control them."], src: ["osu-swd"] },
				{ pest: "Apple maggot", what: "A quarantine pest in parts of Washington.", do: ["Don't move homegrown apples, crabapples, cherries, pears, plums, hawthorn or quince out of a quarantine area unless they're processed first."], src: ["wsda-applemaggot"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Sweet alyssum and cosmos by the beds", effect: "Feed hover flies, lacewings and minute pirate bugs.", evidence: "Extension advice", src: ["pnw550"] }
			],
			medicine: [
				{ id: "garlic", grow: "Plant cloves in fall; see the dates in Bed B.", src: ["osu-ec871"], from: ["garlic-g"] }
			]
		},
		norcal: {
			name: "Northern California and the Central Valley",
			zones: "8a to 10b",
			where: "Sacramento, Fresno, the Bay Area, Redding, the North Coast and the rest of the Central Valley",
			summary: "Pick peaches that resist leaf curl or treat them after leaf fall, and start codling moth control in apples early in the season. Snails and slugs are the everyday pest.",
			src: ["ucipm-leafcurl", "ucipm-codling", "ucipm-snails"],
			timing: "Dates below are from UC's statewide table: the first range is the North and North Coast, the second the Interior Valleys. Tomatoes, peppers, eggplant, broccoli and cabbage go in as transplants.",
			timingSrc: ["ucmg-planting"],
			tiers: {
				trees: {
					rec: ["blenheim", "santarosa", "mission-nc"],
					options: [
						{ id: "blenheim", name: "Blenheim or Tilton apricot", group: "Apricots", detail: "On the Santa Clara list. Watch for brown rot, peach twig borer, shot hole and San Jose scale.", src: ["ucmg-sc-fruit"] },
						{ id: "santarosa", name: "Santa Rosa or Burgundy plum", group: "Plums", detail: "Japanese plums. Across the plum and pluot types, harvest runs June to October.", src: ["ucmg-sc-fruit"] },
						{ id: "prune-nc", name: "Italian Prune or D'Agen plum", group: "Plums", detail: "European plums for drying or fresh eating.", src: ["ucmg-sc-fruit"] },
						{ id: "pluot", name: "Flavor King or Dapple Dandy pluot", group: "Plums", detail: "Plum and apricot crosses on the Santa Clara list.", src: ["ucmg-sc-fruit"] },
						{ id: "fuji-nc", name: "Fuji or Gala apple", group: "Apples", kind: "apple", needs: "apple", detail: "Plant January to March. Watch for fire blight and codling moth.", pollination: "Most apples need a second variety for pollination.", src: ["ucmg-sc-fruit", "csu-771"] },
						{ id: "akane-nc", name: "Akane or Empire apple", group: "Apples", kind: "apple", needs: "apple", detail: "On the Santa Clara list.", pollination: "Most apples need a second variety for pollination.", src: ["ucmg-sc-fruit", "csu-771"] },
						{ id: "frost-nc", name: "Frost, Indian Free or Muir peach", group: "Peaches", detail: "Resistant to peach leaf curl. Frost still needs treatment for its first 2 to 3 years.", src: ["ucipm-leafcurl"] },
						{ id: "mission-nc", name: "Black Mission fig", group: "Figs", detail: "Osborn Prolific, White Adriatic and Panachée are also on the list. Gophers love fig roots.", src: ["ucmg-sc-fruit"] },
						{ id: "citrus-nc", name: "Citrus on Flying Dragon rootstock", group: "Citrus", detail: "Plant after the last frost (mid-March in Santa Clara County). Flying Dragon keeps trees about 1.2 to 2.4 m (4 to 8 ft). Parts of the region are under Asian citrus psyllid quarantine; check before moving citrus plants.", src: ["ucmg-sc-fruit"] },
						{ id: "quince", name: "Quince", group: "Other", detail: "Grows in many climates.", pollination: "Self-fruitful.", src: ["ucanr-quince"] }
					]
				},
				mid: {
					rec: ["feijoa", "pomegranate", "lavender"],
					options: [
						{ id: "feijoa", name: "Feijoa (pineapple guava)", group: "Shrubs", detail: "Evergreen shrub or hedge with edible petals. Drought tolerant once established, with some summer water for fruit; takes about −12 to −9 °C (10 to 15 °F). Pick fruit up after it drops.", src: ["ucanr-feijoa", "ucmg-pineapple-guava"] },
						{ id: "pomegranate", name: "Pomegranate (Wonderful, Eversweet or Parfianka)", group: "Shrubs", detail: "Usually about 4.6 m (15 ft); give it the sunniest spot. Drought tolerant but yields better with regular water; pest and disease resistant.", src: ["ucanr-citrus-alt"] },
						{ id: "rosemary", name: "Rosemary", group: "Herb shrubs", detail: "Stiff, scented leaves that snails leave alone.", src: ["ucmg-oc-snails"] },
						{ id: "lavender", name: "Lavender", group: "Herb shrubs", detail: "Snail-proof; doubles as a medicine plant.", src: ["ucmg-oc-snails"], med: "lavender" },
						{ id: "sage", name: "Sage", group: "Herb shrubs", detail: "Snail-proof perennial; doubles as a medicine plant.", src: ["ucmg-oc-snails"], med: "sage" }
					]
				},
				ground: {
					rec: ["strawberry-nc", "nasturtium", "alyssum-nc"],
					options: [
						{ id: "strawberry-nc", name: "Strawberries", detail: "Keep them off ground that just grew tomatoes or squash (Verticillium wilt).", src: ["ucipm-strawberry-tips"] },
						{ id: "nasturtium", name: "Nasturtium", detail: "Snail-proof, and draws squash bugs off squash.", src: ["ucmg-oc-snails", "umn-companion"] },
						{ id: "sage-g", name: "Sage (low patch)", detail: "Snail-proof herb that fills a sunny gap.", src: ["ucmg-oc-snails"], med: "sage" },
						{ id: "alyssum-nc", name: "Sweet alyssum", detail: "Feeds hoverflies, whose larvae eat aphids.", src: ["ucipm-alyssum"] }
					]
				},
				flowers: {
					rec: ["yarrow", "poppy", "buckwheat-ca"],
					options: [
						{ id: "yarrow", name: "Common yarrow", latin: "Achillea millefolium", group: "Flowers", detail: "Perennial, 30 to 60 cm (1 to 2 ft); low water; dies back in fall.", helps: ["bi", "pol"], src: ["ucmg-natives"], caution: "UC rates yarrow as minor toxicity if eaten (class 2) and a skin irritant (class 4).", cautionSrc: ["ucanr-toxic-list"] },
						{ id: "poppy", name: "California poppy", latin: "Eschscholzia californica", group: "Flowers", detail: "UC IPM shows it in an insectary strip planted beside a tomato field.", helps: ["bi"], src: ["ucipm-insectary"], caution: "UC lists the whole plant as toxic if eaten, affecting the nervous system.", cautionSrc: ["ucanr-8560"] },
						{ id: "buckwheat-ca", name: "California buckwheat", latin: "Eriogonum fasciculatum", group: "Shrubs", detail: "Evergreen shrub about 90 cm (3 ft); drought tolerant; creamy blooms that age to rust; deer resistant. Birds use it too.", helps: ["bi", "pol"], src: ["ucmg-natives"] },
						{ id: "sage-cl", name: "Cleveland sage", latin: "Salvia clevelandii", group: "Shrubs", detail: "Shrub 90 cm to 1.5 m (3 to 5 ft); low water; purple flowers. Butterflies and birds visit too.", helps: ["pol"], src: ["ucmg-natives"] },
						{ id: "redbud", name: "Western redbud", latin: "Cercis occidentalis", group: "Shrubs and small trees", detail: "Shrub or small tree up to 6 m (20 ft); low water; spring bloom. Leafcutter bees cut its leaves to line their nests.", helps: ["pol"], src: ["ucmg-natives"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: warm season",
					rec: "salsa-nc",
					recipes: [
						{ id: "salsa-nc", name: "Salsa and sauce", when: "Tomatoes: May in the north, April to May in the valleys. Peppers: May. Eggplant: May in the north, April to May in the valleys.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Eggplant", count: 1 },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." },
							{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
						], src: ["ucmg-planting", "umn-companion"] },
						{ id: "corn-nc", name: "Corn, beans and squash", when: "Sweet corn: May to July in the north, March to July and August in the valleys. Snap beans: May to June in the north, April to May and July to August in the valleys. Summer squash: May to July in the north, April to July in the valleys.", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
							{ plant: "Snap beans", count: "1 row" },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Nasturtium", count: 2 }
						], src: ["ucmg-planting", "umn-companion"] },
						{ id: "melons-nc", name: "Melons and cucumbers", when: "Melons and winter squash: May in the north, April to June in the valleys. Cucumbers: April to June in the north, April to July in the valleys.", plants: [
							{ plant: "Cantaloupe", count: 2 },
							{ plant: "Cucumber", count: 2, note: "On a trellis at one end." },
							{ plant: "Winter squash", count: 1, note: "Let it run over the edge." }
						], src: ["ucmg-planting"] }
					]
				},
				b: {
					label: "Bed B: cool season",
					rec: "roots-nc",
					recipes: [
						{ id: "roots-nc", name: "Roots, greens and garlic", when: "North: carrots January to May and July to August; lettuce February to August; kale February to April. Valleys: carrots February to April and August to September; lettuce August and November to March; kale August to September. Garlic October to December everywhere.", plants: [
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Leaf lettuce", count: 6 },
							{ plant: "Kale", count: 3 },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Garlic", count: "1 row", med: "garlic" },
							{ plant: "Sage", count: 1, note: "Corner; snail-resistant perennial.", med: "sage" }
						], src: ["ucmg-planting", "ucmg-oc-snails"] },
						{ id: "brassicas-nc", name: "Brassicas and onions", when: "Broccoli plants: February to April and July to September in the north, December to February and July in the valleys. Cabbage: January to April and July to September in the north, February and July in the valleys. Bulb onions: November to March in the north, October to November and January to March in the valleys.", plants: [
							{ plant: "Broccoli", count: 3 },
							{ plant: "Cabbage", count: 2 },
							{ plant: "Bulb onions", count: "1 row" },
							{ plant: "Leaf lettuce", count: 4 }
						], src: ["ucmg-planting"] }
					]
				}
			},
			pests: [
				{ pest: "Snails and slugs", what: "Night feeders on seedlings and soft leaves. Look for slime trails. In mild coastal areas they're active all year.", do: ["Handpick at night or after watering in the late afternoon.", "Lay boards raised about 2.5 cm (1\") off the ground as traps and scrape them off daily.", "Water by drip or in the morning so surfaces dry out.", "Copper barrier around a bed that's already snail-free.", "Baits only alongside removing hiding spots and moisture; iron phosphate is safer around pets and kids than metaldehyde."], src: ["ucipm-snails", "ucmg-oc-snails"] },
				{ pest: "Codling moth", what: "Its larvae tunnel into apples and pears; look for holes packed with frass.", do: ["From 6 to 8 weeks after bloom, check fruit every week or two and remove any with frass-filled holes.", "Pick up dropped fruit promptly, especially in May and June.", "Bag fruit 4 to 6 weeks after bloom, when it's 1.3 to 2.5 cm (1/2 to 1\") across: thin to one fruit per cluster, then use No. 2 paper bags with a 5 cm (2\") slit. Nylon bags don't work.", "Pheromone traps only time the moth flights; they don't cut damage."], src: ["ucipm-codling"] },
				{ pest: "Peach leaf curl", what: "A fungal disease of peach and nectarine leaves.", do: ["Plant resistant peaches (Frost, Indian Free, Muir) or Kreibich nectarine.", "Treat after leaves fall: late November in the cooler north, as late as early January in warmer areas. A second treatment as buds swell helps in wet winters.", "Sprays during the growing season don't work."], src: ["ucipm-leafcurl"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Sweet alyssum strip by the beds", effect: "Feeds hoverflies, whose larvae eat aphids.", evidence: "Research-backed", src: ["ucipm-alyssum"] },
				{ pair: "Marigolds against root-knot nematodes", effect: "Only works grown as a dense cover or trap crop before planting, not dotted between vegetables.", evidence: "Only as a cover crop", src: ["lsu-marigold"] }
			],
			medicine: [
				{ id: "garlic", grow: "Plant October to December.", src: ["ucmg-planting"] },
				{ id: "sage", grow: "Snail-resistant perennial.", src: ["ucmg-oc-snails"] },
				{ id: "lavender", grow: "Mid-cover shrub; snail-resistant.", src: ["ucmg-oc-snails"] }
			]
		},
		intermountain: {
			name: "Intermountain and Northern Rockies",
			zones: "3a to 7b",
			where: "Idaho, Montana, Wyoming, and Oregon and Washington east of the Cascades: Boise, Spokane, Missoula, Bozeman, Billings, Casper",
			summary: "Short seasons and spring frost. UI counts you as a short-season gardener above about 1,370 m (4,500 ft), in zone 4 or colder, or with 110 frost-free days or fewer. The tree fruits that handle it are apples, pears, pie cherries, plums and some late-blooming apricots. Open blossoms are damaged at −2 °C (28 °F) or colder.",
			src: ["ui-bul867"],
			timing: "Dates below are UI's, in three columns: zones 3 to 4, zones 5 to 6, and zone 7. Your microclimate can shift them 1 to 3 weeks. Cool-season crops grow best at 10 to 24 °C (50 to 75 °F), warm-season crops at 21 to 29 °C (70 to 85 °F); in short-season areas start the warm crops indoors.",
			timingSrc: ["ui-bul965"],
			tiers: {
				trees: {
					rec: ["honeycrisp-im", "haralson-im", "meteor", "montroyal"],
					options: [
						{ id: "honeycrisp-im", name: "Honeycrisp apple", group: "Apples", kind: "apple", needs: "apple", detail: "Ripens in late fall. UI wants apples ripe by early October, before nights stay in the low to mid −7 to −4 °C (20s °F). Rootstock: Bud 9 (dwarf, 3 to 3.7 m (10 to 12 ft), may need staking) or standard Antonovka; MSU says standard rootstock east of the Divide. Fruit in 4 to 6 years.", pollination: "Plant two varieties that pollinate each other.", src: ["ui-bul867", "msu-eb0222"] },
						{ id: "haralson-im", name: "Haralson or Haralred apple", group: "Apples", kind: "apple", needs: "apple", detail: "Ripens late September; Haralson is a cooking apple.", pollination: "Plant two varieties that pollinate each other.", src: ["ui-bul867"] },
						{ id: "zestar-im", name: "Zestar or Sweet Sixteen apple", group: "Apples", kind: "apple", needs: "apple", detail: "Did well at most of MSU's trial sites across Montana.", pollination: "Plant two varieties that pollinate each other.", src: ["msu-eb0222", "ui-bul867"] },
						{ id: "goodland-im", name: "Goodland apple", group: "Apples", kind: "apple", needs: "apple", detail: "A top performer at six of MSU's Montana trial sites.", pollination: "Plant two varieties that pollinate each other.", src: ["msu-eb0222", "ui-bul867"] },
						{ id: "liberty-im", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; ripens in September.", pollination: "Plant two varieties that pollinate each other.", src: ["ui-bul867"] },
						{ id: "meteor", name: "Meteor, Montmorency or North Star pie cherry", group: "Cherries", detail: "The only cherry type for short-season areas. Small trees; Meteor is hardy to about −46 °C (−50 °F), the others to −40 °C (−40 °F). Fruit in 2 to 3 years, in early summer. Early bloom can be lost to frost, and birds go for the ripening fruit.", pollination: "Self-fertile: one tree can bear.", src: ["ui-bul867"] },
						{ id: "parker-im", name: "Parker or Golden Spice pear", group: "Pears", kind: "pear", needs: "pear", detail: "MSU's best performers overall. Pears suit larger yards.", pollination: "Most pears need a second variety with similar hardiness and bloom time.", src: ["msu-eb0222", "ui-bul867"] },
						{ id: "patten-im", name: "Patten or Ure pear", group: "Pears", kind: "pear", needs: "pear", detail: "Patten did well at most MSU sites; UI rates Ure extremely hardy.", pollination: "Most pears need a second variety with similar hardiness and bloom time.", src: ["msu-eb0222", "ui-bul867"] },
						{ id: "montroyal", name: "Mount Royal or Stanley plum", group: "Plums", detail: "European plums: Mount Royal is very hardy and ripens late August, Stanley late September. Mount Royal was one of MSU's best at most sites.", pollination: "European plums are generally self-fertile.", src: ["ui-bul867", "msu-eb0222"] },
						{ id: "toka-im", name: "Toka or Pembina hybrid plum", group: "Plums", detail: "Hybrids with native plums are the hardiest and give the most consistent crops in the coldest mountain valleys, though quality varies.", pollination: "Hybrid plums are generally self-infertile: plant two.", src: ["ui-bul867", "msu-eb0222"] },
						{ id: "apricot-im", name: "Late-blooming apricot (Harcot, Westcot, Moongold or Sungold)", group: "Apricots", detail: "Hardy in zones 3 and 4, but spring frost often kills the blossoms. Plant near the house for shelter. Ripens July.", pollination: "Most are partly self-fertile; a second variety raises the yield.", src: ["ui-bul867"] }
					]
				},
				mid: {
					rec: ["raspberry-im", "currant-im", "gooseberry-im"],
					options: [
						{ id: "raspberry-im", name: "Summer-bearing raspberries (Boyne, Killarney, Nova or Festival)", group: "Canes", detail: "June-bearers are the hardiest and most common in Montana; the season is often too short for everbearers to ripen a fall crop. Plants about 60 cm (2 ft) apart in rows 1.5 m (5 ft) apart; fruit in the third year. Keep them away from tomatoes, potatoes, peppers and eggplant.", src: ["msu-raspberries"] },
						{ id: "currant-im", name: "Red Lake or Wilder currant", group: "Shrubs", detail: "Hardy almost anywhere in Montana. Space about 1.5 m (5 ft) apart. MSU notes a 1926 Montana law against black currants, which are highly susceptible to white pine blister rust; check current rules before buying any.", pollination: "Most are self-fertile; a second variety gives more and bigger fruit.", src: ["msu-currants"] },
						{ id: "gooseberry-im", name: "Pixwell or Welcome gooseberry", group: "Shrubs", detail: "Up to 1.5 m (5 ft). Both yielded well at Bozeman; Welcome has few short spines.", pollination: "Most are self-fertile; a second variety gives more and bigger fruit.", src: ["msu-currants"] },
						{ id: "blueelder", name: "Blue elderberry", latin: "Sambucus nigra ssp. cerulea", group: "Shrubs", detail: "Native shrub or small tree; blooms June to July. Berries only ripe and cooked (see the Medicine cabinet).", src: ["xerces-inland"], med: "elder" }
					]
				},
				ground: {
					rec: ["strawberry-im", "strawberry-dn-im", "woollysun-im"],
					options: [
						{ id: "strawberry-im", name: "Hardy strawberries (Fort Laramie, Honeoye or Ogallala)", detail: "Where snow doesn't stay all winter, mulch about 5 cm (2\") of straw once the soil freezes, and pull it off the plants when new leaves show in spring. Robins go for the fruit.", src: ["msu-strawberries"] },
						{ id: "strawberry-dn-im", name: "Day-neutral strawberries", detail: "MSU: these can be planted early in the far north if you can protect them from frost.", src: ["msu-strawberries"] },
						{ id: "woollysun-im", name: "Common woolly sunflower", latin: "Eriophyllum lanatum", detail: "Low native for dry soil; blooms May to August and feeds bees and beneficial insects.", src: ["xerces-inland"] }
					]
				},
				flowers: {
					rec: ["yarrow-im", "blanketflower-im", "goldenrod-im"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests.",
					noteSrc: ["xerces-inland"],
					options: [
						{ id: "yarrow-im", name: "Common yarrow", latin: "Achillea millefolium", group: "Flowers", detail: "Perennial; blooms May to July; dry to moist soil; deer resistant.", helps: ["sb", "bi", "bb"], src: ["xerces-inland"], caution: "UC rates yarrow as minor toxicity if eaten (class 2) and a skin irritant (class 4).", cautionSrc: ["ucanr-toxic-list"] },
						{ id: "blanketflower-im", name: "Blanketflower", latin: "Gaillardia aristata", group: "Flowers", detail: "Perennial; dry to moist soil.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-inland"] },
						{ id: "goldenrod-im", name: "Missouri goldenrod", latin: "Solidago missouriensis", group: "Flowers", detail: "Perennial; blooms July to September; dry soil.", helps: ["sb", "bi", "bb"], src: ["xerces-inland"] },
						{ id: "fleabane-im", name: "Aspen fleabane", latin: "Erigeron speciosus", group: "Flowers", detail: "Perennial; blooms July to September; moist soil; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-inland"] },
						{ id: "beeplant-im", name: "Rocky Mountain beeplant", latin: "Peritoma serrulata", group: "Flowers", detail: "Annual; blooms June to July; deer resistant.", helps: ["lh", "sb", "bb"], src: ["xerces-inland"] },
						{ id: "flax-im", name: "Lewis flax", latin: "Linum lewisii", group: "Flowers", detail: "Perennial; blooms May to September; deer resistant.", helps: ["bi"], src: ["xerces-inland"] },
						{ id: "showymilkweed", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Flowers", detail: "Perennial; blooms May to September; moist to wet soil; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-inland"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "rabbitbrush-im", name: "Rubber rabbitbrush", latin: "Ericameria nauseosa", group: "Shrubs", detail: "Shrub; blooms August to October; dry soil; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-inland"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "cool-im",
					recipes: [
						{ id: "cool-im", name: "Peas, greens and roots", when: "Zones 3 to 4: sow peas and spinach April 17 to May 8 and carrots April 24 to May 8; set out lettuce May 15 to June 12 and broccoli May 8 to 29. Zones 5 to 6: peas and spinach March 30 to April 20, carrots April 6 to 20, lettuce plants April 27 to May 25, broccoli April 13 to May 11. Zone 7: about 10 days earlier again.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: 6 },
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Broccoli", count: 2 }
						], src: ["ui-bul965"] }
					]
				},
				b: {
					label: "Bed B: warm crops, started indoors",
					rec: "warm-im",
					recipes: [
						{ id: "warm-im", name: "Tomatoes, beans and squash", when: "Tomato plants out: June 5 to 26 (zones 3 to 4), May 18 to June 8 (zones 5 to 6), May 8 to 29 (zone 7); start them indoors April 3 to 17 in zones 3 to 4. Peppers and squash plants: June 12 to July 3, May 25 to June 15, May 15 to June 5. Beans sown when tomatoes go out.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge; started indoors." },
							{ plant: "Pepper", count: 2, note: "Started indoors." },
							{ plant: "Bush beans", count: "1 row" },
							{ plant: "Summer squash", count: 1, note: "Started indoors." }
						], src: ["ui-bul965"] }
					]
				}
			},
			pests: [
				{ pest: "Deer, moose, rabbits and voles", what: "Few Montana sites escape wildlife damage. Rabbits and voles girdle young trunks; deer browse buds; moose break branches and trunks.", do: ["A fence 2.4 to 3 m (8 to 10 ft) high for deer and moose; UI found spray repellents didn't work.", "6 mm (1/4\") hardware cloth or trunk guards at least 30 cm (12\") up the trunk.", "Mulch hides mice and voles, so watch it and trap."], src: ["ui-bul867", "msu-eb0222"] },
				{ pest: "Spring frost on blossoms", what: "Open blooms are damaged at −2 °C (28 °F) or colder.", do: ["Plant early bloomers (apricots) near the house.", "On calm frost nights, a heat source under the tree helps."], src: ["ui-bul867"] },
				{ pest: "Fire blight and sunscald", what: "Overhead watering can spread fire blight; winter sun cracks young bark.", do: ["Water with a low sprinkler, in the morning or daytime.", "Wrap young trunks from fall through spring and take the wrap off in May or early June."], src: ["msu-eb0222"] },
				{ pest: "Spotted wing drosophila", what: "Shows up in raspberries in late July or August.", do: ["Pick ripe fruit promptly; don't leave overripe fruit, which also draws wasps."], src: ["msu-raspberries"] }
			],
			companions: [
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Raspberries away from tomatoes, potatoes, peppers and eggplant", effect: "MSU says never to plant raspberries where those grew.", evidence: "Extension advice", src: ["msu-raspberries"] }
			],
			medicine: [
				{ id: "elder", grow: "Blue elderberry is a native shrub here.", src: ["xerces-inland"], from: ["blueelder"] }
			]
		},
		nplains: {
			name: "Northern Plains",
			zones: "3a to 6a",
			where: "North Dakota, South Dakota and Nebraska: Fargo, Bismarck, Sioux Falls, Rapid City, Omaha, Lincoln",
			summary: "Cold winters, wind and a short season. In zone 3, dwarfing rootstocks aren't hardy: grow standard apple trees on Dolgo or Antonovka rootstock and prune them to 4.9 m (16 ft) or less. Nearly all hardy fruits, apples, pears and American plums included, need two varieties to bear; the Evans sour cherry doesn't.",
			src: ["ndsu-apples", "ndsu-evans"],
			timing: "Cool crops go in April to May, warm crops May to June. In southeast South Dakota the frost-free season averages May 1 to September 24 (147 days). Warm crops are hurt by frost and grow poorly below 10 °C (50 °F).",
			timingSrc: ["sdsu-p123"],
			tiers: {
				trees: {
					rec: ["evans", "dakotagold", "haralson-np"],
					options: [
						{ id: "evans", name: "Evans (Bali) sour cherry", group: "Cherries", detail: "No more than 4.6 m (15 ft) high and 3.7 m (12 ft) across, with clusters of white spring flowers. Among the sweetest sour cherries; good for pies and jam. No sweet cherries are hardy in North Dakota.", pollination: "One tree is enough.", src: ["ndsu-evans", "ndsu-crec"] },
						{ id: "dakotagold", name: "Dakota Gold apple", group: "Apples", kind: "apple", needs: "apple", detail: "Large yellow apple for eating, sauce and pies. Very hardy (zone 3), bears every year, tolerates fire blight. Ripens late August.", pollination: "Apples reject their own pollen: plant another apple or crabapple within about 30 m (100 ft).", src: ["ndsu-apples"] },
						{ id: "haralson-np", name: "Haralson apple", group: "Apples", kind: "apple", needs: "apple", detail: "The Upper Midwest's standard tart cooking apple. Easy to grow, stores well, some fire blight resistance. Zone 3.", pollination: "Apples reject their own pollen: plant another apple or crabapple within about 30 m (100 ft).", src: ["ndsu-apples"] },
						{ id: "hazen", name: "Hazen apple", group: "Apples", kind: "apple", needs: "apple", detail: "Large dark red apple for eating and cooking; a natural semi-dwarf of 3 to 4.6 m (10 to 15 ft) that does well unsprayed. Short storage. Zone 3.", pollination: "Apples reject their own pollen: plant another apple or crabapple within about 30 m (100 ft).", src: ["ndsu-apples", "ndsu-crec"] },
						{ id: "honeycrisp-np", name: "Honeycrisp or Zestar apple", group: "Apples", kind: "apple", needs: "apple", detail: "Both are only marginally hardy in zone 3. Honeycrisp ripens late September to early October and stores very well.", pollination: "Apples reject their own pollen: plant another apple or crabapple within about 30 m (100 ft).", src: ["ndsu-apples", "ndsu-crec"] },
						{ id: "reddiamond", name: "Red Diamond cherry plum", group: "Cherry plums", kind: "cherryplum", needs: "cherryplum", detail: "Small tree 1.8 to 2.4 m (6 to 8 ft); space 1.2 to 2.4 m (4 to 8 ft). Zone 3. Fruit in 1 to 2 years; sweet and juicy.", pollination: "Self-unfruitful: plant at least two cherry plum varieties.", src: ["ndsu-cherryplum"] },
						{ id: "sapalta", name: "Sapalta or Compass cherry plum", group: "Cherry plums", kind: "cherryplum", needs: "cherryplum", detail: "Same size and spacing as Red Diamond. Sapalta is very productive; Compass is good for jam and sauce.", pollination: "Self-unfruitful: plant at least two cherry plum varieties.", src: ["ndsu-cherryplum"] },
						{ id: "plum-np", name: "Pembina, Pipestone, Toka or Waneta plum", group: "Plums", detail: "NDSU recommends these with reservations: crops have been spotty.", pollination: "Try a wild plum nearby as a pollinizer.", src: ["ndsu-crec"] }
					]
				},
				mid: {
					rec: ["carminejewel", "juneberry", "haskap", "haskap-p"],
					options: [
						{ id: "carminejewel", name: "Dwarf sour cherry (Carmine Jewel, Romeo or Juliet)", group: "Shrubs", detail: "Zone 2-hardy shrubs about 1.5 × 2.1 m (5 × 7 ft) that can yield 9 to 14 kg (20 to 30 lb) each. Spotted wing drosophila goes after them.", src: ["ndsu-crec"] },
						{ id: "juneberry", name: "Juneberry (Martin, Thiessen or Honeywood)", group: "Shrubs", detail: "Native to the northern Great Plains; eat fresh, frozen or processed. Birds and disease can be problems.", src: ["ndsu-crec"] },
						{ id: "haskap", name: "Haskap (Indigo Gem, Tundra or Boreal Beauty)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Very hardy small shrub with early fruit.", pollination: "Needs a second type for cross-pollination, such as Berry Blue, Blue Belle or Aurora.", src: ["ndsu-crec"] },
						{ id: "haskap-p", name: "Haskap pollinizer (Berry Blue, Blue Belle or Aurora)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Plant with the main haskap so both set fruit.", pollination: "Pollinates the other haskaps.", src: ["ndsu-crec"] },
						{ id: "aronia", name: "Aronia (Viking or McKenzie)", group: "Shrubs", detail: "Very astringent off the bush, so it's for processing (juice, jam).", src: ["ndsu-crec"] },
						{ id: "currant-np", name: "Red currant (Rovada or Jonkheer van Tets)", group: "Shrubs", detail: "Late freezes can catch the flowers; powdery mildew can hit young plants. Near white pines, plant rust-resistant varieties.", src: ["ndsu-crec"] },
						{ id: "gooseberry-np", name: "Hinnomaki Red gooseberry", group: "Shrubs", detail: "NDSU's best gooseberry. Thorny; many gooseberries get leaf diseases.", src: ["ndsu-crec"] },
						{ id: "valiant", name: "Valiant grape", group: "Vines", detail: "The easiest and hardiest grape for North Dakota; Somerset Seedless has also done well.", src: ["ndsu-crec"] }
					]
				},
				ground: {
					rec: ["strawberry-np", "asparagus-np", "parsley"],
					options: [
						{ id: "strawberry-np", name: "Zone 3 strawberries (Honeoye, Fort Laramie, Cavendish or Wendy)", detail: "Where snow doesn't stay all winter, mulch about 5 cm (2\") of straw once the soil freezes and pull it back when new leaves show.", src: ["msu-strawberries"] },
						{ id: "asparagus-np", name: "Asparagus patch", detail: "Crowns in April, 45 cm (18\") apart in rows 90 cm (36\") apart. Frost hardy perennial.", src: ["sdsu-p123"] },
						{ id: "parsley", name: "Parsley", detail: "Frost hardy; sow April to May.", src: ["sdsu-p123"] }
					]
				},
				flowers: {
					rec: ["coneflower-np", "bergamot-np", "prairieclover-np"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests. SDSU adds that alyssum and dill flowers draw beneficial insects.",
					noteSrc: ["xerces-nplains", "sdsu-p123"],
					options: [
						{ id: "coneflower-np", name: "Narrowleaf prairie coneflower", latin: "Echinacea angustifolia", group: "Flowers", detail: "Perennial; blooms May to July. Doubles as a medicine plant (see the Medicine cabinet).", helps: ["sb", "bi", "bb"], src: ["xerces-nplains"], med: "echinacea" },
						{ id: "bergamot-np", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Perennial; blooms May to September; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-nplains"] },
						{ id: "prairieclover-np", name: "Purple prairie clover", latin: "Dalea purpurea", group: "Flowers", detail: "Perennial; blooms July to August; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-nplains"] },
						{ id: "hyssop-np", name: "Blue giant hyssop", latin: "Agastache foeniculum", group: "Flowers", detail: "Perennial; blooms July to October.", helps: ["bi", "bb"], src: ["xerces-nplains"] },
						{ id: "goldenrod-np", name: "Stiff goldenrod", latin: "Solidago rigida", group: "Flowers", detail: "Perennial; blooms August to September; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-nplains"] },
						{ id: "aster-np", name: "Smooth blue aster", latin: "Symphyotrichum laeve", group: "Flowers", detail: "Perennial; blooms August to September.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-nplains"] },
						{ id: "showymilkweed", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Flowers", detail: "Perennial; blooms May to September; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-nplains"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "americanplum", name: "American plum", latin: "Prunus americana", group: "Shrubs", detail: "Native shrub; blooms April to May; deer resistant. NDSU suggests a wild plum as a pollinizer for garden plums.", helps: ["lh", "bi", "bb"], src: ["xerces-nplains", "ndsu-crec"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "cool-np",
					recipes: [
						{ id: "cool-np", name: "Peas, greens and roots", when: "Peas, leaf lettuce, radishes and onions April to May; carrots April to June; beets April to July; broccoli plants April to May.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Leaf lettuce", count: "1 row" },
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Broccoli", count: 2, spacing: "45 to 60 cm (18 to 24\")" },
							{ plant: "Onions", count: "1 row" }
						], src: ["sdsu-p123"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "warm-np",
					recipes: [
						{ id: "warm-np", name: "Tomatoes, peppers and beans", when: "Tomato and pepper plants May to June; bush beans May to July; cucumbers and summer squash May to June.", plants: [
							{ plant: "Tomato", count: 2, spacing: "45 to 90 cm (18 to 36\")", note: "North edge." },
							{ plant: "Pepper", count: 2, spacing: "38 to 50 cm (15 to 20\")" },
							{ plant: "Bush beans", count: "1 row" },
							{ plant: "Cucumber", count: 1, note: "On a trellis at one end." }
						], src: ["sdsu-p123"] },
						{ id: "corn-np", name: "Sweet corn windbreak", when: "Sweet corn May to early July; summer squash May to June.", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "Along the windward side: SDSU suggests corn rows as a windbreak." },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Bush beans", count: "1 row" }
						], src: ["sdsu-p123"] }
					]
				}
			},
			pests: [
				{ pest: "Wind", what: "SDSU's advice for windy gardens.", do: ["Windbreaks: snow fence, rows of sweet corn, millet or sunflowers, or Sudan grass.", "Keep trees at least 15 m (50 ft) from the garden, and stay away from black walnut.", "Transplant on calm, cloudy days and wet the mulch so it doesn't blow."], src: ["sdsu-p123"] },
				{ pest: "Rabbits, deer, gophers and other animals", what: "Rabbits, raccoons, woodchucks, gophers, deer and pets.", do: ["Fencing with woven or chicken wire is the best protection."], src: ["sdsu-p123"] },
				{ pest: "Crop rotation", what: "SDSU's rotation rule for the garden.", do: ["Don't plant potatoes, eggplant, peppers or tomatoes where any of the four grew last year; same rule for cabbage-family crops and for squash and cucumbers."], src: ["sdsu-p123"] }
			],
			companions: [
				{ pair: "Alyssum and dill in flower near the beds", effect: "Draw beneficial insects.", evidence: "Extension advice", src: ["sdsu-p123"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Rye cover crop before the garden", effect: "Can increase cutworms and wireworms.", evidence: "Trade-off", src: ["sdsu-p123"] }
			],
			medicine: [
				{ id: "echinacea", grow: "Narrowleaf prairie coneflower is native here.", src: ["xerces-nplains"], from: ["coneflower-np"] }
			]
		},
		splains: {
			name: "Southern Plains",
			zones: "6a to 8b",
			where: "Kansas, Oklahoma and north and central Texas: Wichita, Tulsa, Oklahoma City, Amarillo, Lubbock, Dallas–Fort Worth",
			summary: "Late spring frosts often kill apricot blossoms, and Japanese plums bloom early and get caught too, so peaches, sour cherries, pears and blackberries are the steadier picks. Keep stone fruits and apples or pears apart, and cedars away from apples, to cut pests and rust.",
			src: ["okstate-hla6222", "okstate-treepests"],
			timing: "Dates below are OSU's: the early end is southeast Oklahoma, the late end the northwest. Sow cool-season crops when the soil at seed depth is at least 4 °C (40 °F), warm-season crops at 10 °C (50 °F) or more.",
			timingSrc: ["okstate-hla6004"],
			tiers: {
				trees: {
					rec: ["redhaven", "montmorency-sp", "liberty-sp", "stanley-sp"],
					options: [
						{ id: "redhaven", name: "Redhaven, Reliance or Ranger peach", group: "Peaches", detail: "Space 6 × 6 m (20 × 20 ft). Halford or Lovell rootstock; there's no good dwarfing rootstock. Watch for brown rot, scab, leaf curl and borers.", pollination: "Peaches are self-fertile.", src: ["okstate-hla6222", "okstate-treepests"] },
						{ id: "cresthaven", name: "Glohaven, Cresthaven or Ouachita Gold peach", group: "Peaches", detail: "Later peaches on OSU's list; same spacing.", pollination: "Peaches are self-fertile.", src: ["okstate-hla6222"] },
						{ id: "nectarine-sp", name: "Redchief or Sunglo nectarine", group: "Peaches", detail: "Space 6 × 6 m (20 × 20 ft).", pollination: "Self-fertile.", src: ["okstate-hla6222"] },
						{ id: "montmorency-sp", name: "Montmorency, North Star or Meteor sour cherry", group: "Cherries", detail: "Sour cherries are better suited to Oklahoma than sweet ones. Meteor resists leaf spot. Space 6 × 6 m (20 × 20 ft).", pollination: "Self-fertile.", src: ["okstate-hla6222"] },
						{ id: "liberty-sp", name: "Liberty or Freedom apple", group: "Apples", kind: "apple", detail: "Disease tolerant.", pollination: "Self-fertile, though OSU still recommends a second apple for steadier crops.", src: ["okstate-hla6222"] },
						{ id: "arkblack-sp", name: "Arkansas Black apple", group: "Apples", kind: "apple", detail: "Tolerates cedar-apple rust.", pollination: "Self-fertile, though a second apple helps.", src: ["okstate-hla6222"] },
						{ id: "gala-sp", name: "Gala, Fuji or Braeburn apple", group: "Apples", kind: "apple", needs: "apple", detail: "On OSU's list.", pollination: "Needs a second apple variety.", src: ["okstate-hla6222"] },
						{ id: "moonglow", name: "Moonglow pear", group: "Pears", kind: "pear", needs: "pear", detail: "Fire blight resistant. Space 7.6 × 7.6 m (25 × 25 ft).", pollination: "Needs a second pear. Magness has sterile pollen, so it can't be the partner.", src: ["okstate-hla6222"] },
						{ id: "maxine", name: "Maxine pear", group: "Pears", kind: "pear", needs: "pear", detail: "Fire blight resistant. Space 7.6 × 7.6 m (25 × 25 ft).", pollination: "Needs a second pear.", src: ["okstate-hla6222"] },
						{ id: "stanley-sp", name: "Stanley plum", group: "Plums", detail: "European prune plum. Space 6 × 6 m (20 × 20 ft).", pollination: "Self-fruitful. European and Japanese plums can't be counted on to pollinate each other.", src: ["okstate-hla6222"] },
						{ id: "bruce", name: "Bruce or Methley plum", group: "Plums", detail: "Japanese plums bloom earlier and take more late-frost damage.", pollination: "Bruce is self-fruitful; Methley partly.", src: ["okstate-hla6222"] },
						{ id: "persimmon-sp", name: "Fuyu or Tamopan persimmon", group: "Persimmons", detail: "Oriental persimmons, 3.7 to 4.6 m (12 to 15 ft). Fuyu is non-astringent, Tamopan astringent. May not be winter hardy in northern Oklahoma.", pollination: "Self-fertile.", src: ["okstate-hla6222"] },
						{ id: "jujube-sp", name: "Li or Lang jujube", group: "Other", detail: "Chinese date, 5.5 to 6 m (18 to 20 ft).", src: ["okstate-hla6222"] },
						{ id: "fig-sp", name: "Brown Turkey or Texas Everbearing fig", group: "Other", detail: "2.4 to 3 m (8 to 10 ft). Best in the milder southern counties; it has grown in sheltered spots in Tulsa and Oklahoma City.", src: ["okstate-hla6222"] },
						{ id: "tilton", name: "Tilton apricot", group: "Other", detail: "Late spring frosts often kill the blossoms. Space 6 × 6 m (20 × 20 ft).", pollination: "Self-fertile.", src: ["okstate-hla6222"] }
					]
				},
				mid: {
					rec: ["arapaho", "choctaw", "grape-sp"],
					options: [
						{ id: "arapaho", name: "Thornless blackberry (Arapaho or Navaho)", group: "Canes", detail: "Erect thornless type; space 0.9 × 2.4 m (3 × 8 ft).", src: ["okstate-hla6222"] },
						{ id: "choctaw", name: "Thorny blackberry (Choctaw, Cheyenne or Shawnee)", group: "Canes", detail: "Erect thorny type; space 0.9 × 2.4 m (3 × 8 ft). Brazos is for southern Oklahoma only.", src: ["okstate-hla6222"] },
						{ id: "grape-sp", name: "Bunch grapes (Reliance, Mars, Saturn or Himrod)", group: "Vines", detail: "On OSU's bunch grape list.", src: ["okstate-hla6222"] },
						{ id: "blueberry-sp", name: "Blueberries (highbush: Bluecrop, Blueray, Spartan)", group: "Shrubs", detail: "Needs soil around pH 5.0 to 5.2; best in northeastern Oklahoma. Space 1.2 × 1.8 m (4 × 6 ft). Rabbiteye types suit the southeast instead, and the two groups don't pollinate each other.", pollination: "A second highbush variety improves the crop.", src: ["okstate-hla6222"] }
					]
				},
				ground: {
					rec: ["strawberry-sp", "asparagus-sp", "poppymallow"],
					options: [
						{ id: "strawberry-sp", name: "June-bearing strawberries (Earliglow, Allstar or Cardinal)", detail: "June-bearers do best here; day-neutrals like Tribute and Tristar aren't recommended. Plant February 1 to March 20, or October to mid-November in southeast Oklahoma. Space 0.6 × 1.2 m (2 × 4 ft).", src: ["okstate-strawberry", "okstate-hla6222"] },
						{ id: "asparagus-sp", name: "Asparagus patch", detail: "Crowns in fall or spring, 60 cm (2 ft) apart in rows 1.2 m (4 ft) apart.", src: ["okstate-hla6004"] },
						{ id: "poppymallow", name: "Purple poppymallow", latin: "Callirhoe involucrata", detail: "Low native wildflower; blooms March to August; feeds bees and beneficial insects.", src: ["xerces-splains"] }
					]
				},
				flowers: {
					rec: ["coneflower-sp", "beebalm-sp", "indianblanket"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests. OSU: don't spray insecticides on fruit trees in bloom.",
					noteSrc: ["xerces-splains", "okstate-treepests"],
					options: [
						{ id: "coneflower-sp", name: "Narrow-leaved coneflower", latin: "Echinacea angustifolia", group: "Flowers", detail: "Perennial; blooms March to August. Doubles as a medicine plant (see the Medicine cabinet).", helps: ["sb", "bi", "bb"], src: ["xerces-splains"], med: "echinacea" },
						{ id: "beebalm-sp", name: "Lemon beebalm", latin: "Monarda citriodora", group: "Flowers", detail: "Blooms June to August; deer resistant.", helps: ["sb", "bi", "bb"], src: ["xerces-splains"] },
						{ id: "indianblanket", name: "Indian blanket", latin: "Gaillardia pulchella", group: "Flowers", detail: "Blooms March to August; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-splains"] },
						{ id: "partridgepea", name: "Partridge pea", latin: "Chamaecrista fasciculata", group: "Flowers", detail: "Annual; blooms June to October; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-splains"] },
						{ id: "crownbeard-sp", name: "Golden crownbeard", latin: "Verbesina encelioides", group: "Flowers", detail: "Blooms March to October; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-splains"] },
						{ id: "aster-sp", name: "Aromatic aster", latin: "Symphyotrichum oblongifolium", group: "Flowers", detail: "Perennial; blooms June to October.", helps: ["sb", "bi", "bb"], src: ["xerces-splains"] },
						{ id: "butterflymilkweed", name: "Butterfly milkweed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-splains"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "redbud-sp", name: "Eastern redbud", latin: "Cercis canadensis", group: "Small trees", detail: "Blooms March to May.", helps: ["lh", "sb", "bb"], src: ["xerces-splains"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season (late winter)",
					rec: "cool-sp",
					recipes: [
						{ id: "cool-sp", name: "Peas, greens and roots", when: "February 15 to March 10: peas, carrots, lettuce, spinach, onion sets and cabbage plants. Beets and broccoli plants in March.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Leaf lettuce", count: "1 row" },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Carrots", count: "1 row" },
							{ plant: "Broccoli", count: 2, spacing: "45 cm (18\")" },
							{ plant: "Onion sets", count: "1 row", spacing: "10 cm (4\")" }
						], src: ["okstate-hla6004"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "warm-sp",
					recipes: [
						{ id: "warm-sp", name: "Tomatoes, peppers and beans", when: "Tomato, pepper and eggplant plants April 10 to 30; green beans April 10 to 30; summer squash April 10 to 30 or later.", plants: [
							{ plant: "Tomato", count: 2, spacing: "60 to 90 cm (2 to 3 ft)", note: "North edge." },
							{ plant: "Pepper", count: 2, spacing: "60 cm (2 ft)" },
							{ plant: "Green beans", count: "1 row" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." },
							{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
						], src: ["okstate-hla6004", "umn-companion"] },
						{ id: "heat-sp", name: "Heat lovers", when: "Okra April 10 to 30 or later; southern peas and sweet potato plants May 1 to June 10.", plants: [
							{ plant: "Okra", count: 3, spacing: "45 cm (1 1/2 ft)", note: "North edge; it grows tall." },
							{ plant: "Southern peas", count: "1 row" },
							{ plant: "Sweet potato", count: 3, spacing: "30 cm (1 ft)" }
						], src: ["okstate-hla6004"] }
					]
				}
			},
			pests: [
				{ pest: "Peachtree borers", what: "Larvae tunnel into the base of peach, plum and cherry trunks.", do: ["On one or two trees, find the larvae at the trunk base and dig them out with a knife or flexible wire.", "Keep mowers and string trimmers off the trunks: wounds draw the adults.", "Remove dead or borer-killed branches before May 1."], src: ["okstate-treepests"] },
				{ pest: "Fire blight and cedar-apple rust", what: "The apple and pear diseases OSU names first.", do: ["Choose resistant varieties and plant on well-drained soil.", "Remove cedars near apples.", "Avoid overwatering and late-season nitrogen, which push lush, disease-prone growth."], src: ["okstate-treepests"] },
				{ pest: "Plum curculio and other fruit pests", what: "Stone fruits can raise plum curculio that moves to nearby apples and pears.", do: ["Don't plant stone and pome fruits together.", "Pick up and get rid of infested fruit, leaves and branches.", "No insecticides during bloom, to protect pollinators."], src: ["okstate-treepests"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Marigolds against root-knot nematodes", effect: "Only works grown as a dense cover or trap crop before planting, not dotted between vegetables.", evidence: "Only as a cover crop", src: ["lsu-marigold"] }
			],
			medicine: [
				{ id: "echinacea", grow: "Narrow-leaved coneflower is native here.", src: ["xerces-splains"], from: ["coneflower-sp"] }
			]
		},
		umidwest: {
			name: "Upper Midwest",
			zones: "3a to 6a",
			where: "Minnesota, Wisconsin, Michigan and Iowa: Minneapolis–St. Paul, Duluth, Madison, Milwaukee, Detroit, Grand Rapids, Des Moines",
			summary: "Cold winters and a short season. Every apple needs a second variety (a crabapple works) within about 30 m (100 ft). Dwarf trees bear in 2 to 3 years; standard trees can take up to 8.",
			src: ["umn-apples"],
			timing: "UMN's outdoor calendar: peas mid-April to early May; spinach, onions, head lettuce and broccoli mid-April; carrots mid-April to early June; tomatoes, squash and melons mid-May; peppers and eggplant early June. Sow peas, spinach, lettuce and radish when the soil is 4 to 10 °C (40 to 50 °F); warm crops need 10 to 16 °C (50 to 60 °F).",
			timingSrc: ["umn-vegplanting"],
			tiers: {
				trees: {
					rec: ["honeycrisp-um", "haralson-um", "northstar-um"],
					options: [
						{ id: "honeycrisp-um", name: "Honeycrisp apple", group: "Apples", kind: "apple", needs: "apple", detail: "Juicy and crisp; ripens late September and stores 7 months or more. Hardiness very good (zone 4) to good (zone 3).", pollination: "Needs a different apple, or a crabapple, within about 30 m (100 ft).", src: ["umn-apples"] },
						{ id: "haralson-um", name: "Haralson apple", group: "Apples", kind: "apple", needs: "apple", detail: "Eating, cooking and pie; late September to early October; stores 4 to 5 months.", pollination: "Needs a different apple, or a crabapple, within about 30 m (100 ft).", src: ["umn-apples"] },
						{ id: "frostbite", name: "Frostbite apple", group: "Apples", kind: "apple", needs: "apple", detail: "Extremely cold hardy; eating and cider; late September to mid-October; stores 3 to 4 months.", pollination: "Needs a different apple, or a crabapple, within about 30 m (100 ft).", src: ["umn-apples"] },
						{ id: "liberty-um", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "McIntosh-like but firmer; immune to scab and resistant to fire blight; early October.", pollination: "Needs a different apple, or a crabapple, within about 30 m (100 ft).", src: ["umn-apples"] },
						{ id: "zestar-um", name: "Zestar! apple", group: "Apples", kind: "apple", needs: "apple", detail: "Late August to early September; stores 6 to 8 weeks.", pollination: "Needs a different apple, or a crabapple, within about 30 m (100 ft).", src: ["umn-apples"] },
						{ id: "chestnut-crab", name: "Chestnut crabapple", group: "Apples", kind: "apple", needs: "apple", detail: "A large crab apple for eating and sauce, early to mid-September; also serves as the pollen partner for your other apples.", pollination: "Needs a different apple, or a crabapple, within about 30 m (100 ft).", src: ["umn-apples"] },
						{ id: "northstar-um", name: "North Star tart cherry", group: "Cherries", detail: "Compact, up to 3 m (10 ft); heavy producer; late June to early July.", pollination: "Self-compatible; a second variety improves fruit set.", src: ["umn-stonefruit"] },
						{ id: "evans-um", name: "Evans (Bali) tart cherry", group: "Cherries", detail: "Extremely cold hardy; up to 4.6 m (15 ft); large red fruit in mid-July.", pollination: "Self-compatible; a second variety improves fruit set.", src: ["umn-stonefruit"] },
						{ id: "alderman", name: "Alderman hybrid plum", group: "Plums", kind: "hybridplum", needs: "hybridplum", detail: "UMN's best-known plum: large, sweet, juicy fruit in mid-August. Up to 6 m (20 ft).", pollination: "Needs a partner such as Toka or a native plum.", src: ["umn-stonefruit"] },
						{ id: "toka-um", name: "Toka hybrid plum", group: "Plums", kind: "hybridplum", needs: "hybridplum", detail: "Rich, spicy-sweet fruit, mid to late August. Up to 6 m (20 ft).", pollination: "The recommended pollinizer for nearly all other hybrid plums; it needs a partner too.", src: ["umn-stonefruit"] },
						{ id: "montroyal-um", name: "Mount Royal plum", group: "Plums", detail: "European prune type, up to 4.6 m (15 ft); heavy producer for fresh eating, drying and preserves.", pollination: "Self-compatible; a second variety nearby improves the crop.", src: ["umn-stonefruit"] },
						{ id: "apricot-um", name: "Westcot or Scout apricot", group: "Apricots", detail: "The hardier apricots, up to 6 m (20 ft); early August. Apricots are more delicate than plums or tart cherries.", pollination: "Plant both: Westcot and Scout pollinate each other.", src: ["umn-stonefruit"] },
						{ id: "peach-um", name: "Reliance, Contender or Intrepid peach", group: "Peaches", detail: "Only for southern Minnesota or mild spots; Twin Cities growers report a moderate crop about every year or two.", src: ["umn-stonefruit"] }
					]
				},
				mid: {
					rec: ["raspberry-um", "raspberry-fall-um", "blueberry-um"],
					options: [
						{ id: "raspberry-um", name: "Summer raspberries (Boyne, Festival, Killarney or Nova)", group: "Canes", detail: "Very good to good hardiness. Space 0.6 to 0.9 m (2 to 3 ft) apart; plant bare-root in April or May.", src: ["umn-raspberries"] },
						{ id: "raspberry-fall-um", name: "Fall raspberries (Autumn Britten or Heritage)", group: "Canes", detail: "Fall-bearing reds with very good to good hardiness. Same spacing.", src: ["umn-raspberries"] },
						{ id: "blueberry-um", name: "Half-high blueberries (Northblue, Northcountry or Northland)", group: "Shrubs", detail: "Hardy in zone 3. Needs soil pH below 5.0. Space at least 1.2 m (4 ft) apart.", pollination: "Self-fertile, but two varieties that bloom together give better pollination and bigger berries.", src: ["cornell-fruit"] }
					]
				},
				ground: {
					rec: ["strawberry-um", "strawberry-dn-um", "geranium-um"],
					options: [
						{ id: "strawberry-um", name: "June-bearing strawberries (Cavendish, Allstar or Honeoye)", detail: "Hardy to zone 3 with a winter mulch. Cavendish and Allstar resist red stele and Verticillium wilt; Honeoye is susceptible to both. Plants 30 to 60 cm (12 to 24\") apart.", src: ["cornell-fruit"] },
						{ id: "strawberry-dn-um", name: "Day-neutral strawberries (Tribute, Tristar or Seascape)", detail: "Fruit through summer; sensitive to extreme heat. Plants 13 to 23 cm (5 to 9\") apart.", src: ["cornell-fruit"] },
						{ id: "geranium-um", name: "Spotted geranium", latin: "Geranium maculatum", detail: "Native; sun to full shade; blooms April to May for early bees.", src: ["xerces-greatlakes"] }
					]
				},
				flowers: {
					rec: ["bergamot-um", "neaster-um", "goldenrod-um"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests.",
					noteSrc: ["xerces-greatlakes"],
					options: [
						{ id: "bergamot-um", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Perennial; blooms June to September; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-greatlakes"] },
						{ id: "neaster-um", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "Perennial; blooms August to October.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-greatlakes"] },
						{ id: "goldenrod-um", name: "Showy goldenrod", latin: "Solidago speciosa", group: "Flowers", detail: "Perennial; blooms August to September; deer resistant.", helps: ["sb", "bi", "bb"], src: ["xerces-greatlakes"] },
						{ id: "prairieclover-um", name: "Purple prairie clover", latin: "Dalea purpurea", group: "Flowers", detail: "Perennial; blooms July to August; dry soil; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-greatlakes"] },
						{ id: "alexanders-um", name: "Golden Alexanders", latin: "Zizia aurea", group: "Flowers", detail: "Perennial; blooms April to June; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-greatlakes"] },
						{ id: "culvers-um", name: "Culver's root", latin: "Veronicastrum virginicum", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-greatlakes"] },
						{ id: "butterflymilkweed", name: "Butterfly milkweed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Perennial; blooms June to August; dry soil; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-greatlakes"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "ninebark-um", name: "Common ninebark", latin: "Physocarpus opulifolius", group: "Shrubs", detail: "Native shrub; blooms April to June.", helps: ["lh", "bi", "bb"], src: ["xerces-greatlakes"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-um",
					recipes: [
						{ id: "spring-um", name: "Spring greens, peas and roots", when: "Mid-April: spinach, onions, head lettuce and broccoli. Peas mid-April to early May; carrots mid-April to early June; beets and leaf lettuce mid-April to mid-June.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Leaf lettuce", count: "1 row" },
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Broccoli", count: 2 },
							{ plant: "Onions", count: "1 row" }
						], src: ["umn-vegplanting"] },
						{ id: "fall-um", name: "Fall replant", when: "Early August, after the spring crops: kohlrabi, leaf lettuce, radish, spinach and turnip.", plants: [
							{ plant: "Leaf lettuce", count: "1 row" },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Radishes", count: "1 row" },
							{ plant: "Kohlrabi or turnip", count: "1 row" }
						], src: ["umn-vegplanting"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-um",
					recipes: [
						{ id: "summer-um", name: "Tomatoes, peppers and beans", when: "Tomatoes and summer squash mid-May; peppers and eggplant early June; snap beans mid-May to early July. Basil goes out after the last frost.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Bush snap beans", count: "1 row" },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["umn-vegplanting", "umn-companion"] },
						{ id: "corn-um", name: "Corn and cucumbers", when: "Sweet corn mid-May to mid-June; cucumbers early May to early June.", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
							{ plant: "Cucumber", count: 2, note: "On a trellis at one end." },
							{ plant: "Nasturtium", count: 2 }
						], src: ["umn-vegplanting", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Rabbits, voles and winter sun", what: "Chew and scald young trunks over winter.", do: ["White tree guards that let air through, or tree wrap, from November.", "Fencing or cages from November through March where wildlife pressure is high.", "Keep mulch at least 7.5 cm (3\") back from the trunk."], src: ["umn-apples", "umn-stonefruit"] },
				{ pest: "Birds and cherry fruit flies", what: "Birds are the main wildlife pest on cherries; fruit fly larvae ruin the fruit.", do: ["Net the whole tree, securing the net above and below the canopy.", "Pick up dropped cherries so the flies can't finish their life cycle and return."], src: ["umn-stonefruit"] },
				{ pest: "Spotted wing drosophila and Japanese beetles", what: "Raspberry pests.", do: ["Hang traps and check them through the season; if SWD shows up, pick ripe berries promptly and get rid of infested fruit.", "Pick Japanese beetles off the leaves from mid-June through August."], src: ["umn-raspberries"] },
				{ pest: "Plum curculio", what: "A weevil that lays eggs soon after petal fall; the larvae tunnel into the fruit. Watch for holes, scars and fruit drop.", do: ["Pick up and destroy fallen fruit in early June."], src: ["umn-stonefruit", "cornell-fruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		ohio: {
			name: "Ohio Valley and Lower Midwest",
			zones: "5b to 7b",
			where: "Ohio, Indiana, Illinois, Kentucky and Missouri: Columbus, Cincinnati, Indianapolis, Chicago, Louisville, Lexington, St. Louis, Kansas City",
			summary: "Scab, cedar-apple rust and fire blight are the apple problems here, so start with disease-resistant apples. Apricots, pluots and almonds bloom too early and lose their flowers to frost, and Japanese plums suit only exceptional sites.",
			src: ["mu-g6022", "uky-hortfact3003"],
			timing: "Purdue times planting from your average last spring frost: hardy crops (peas, broccoli, cabbage, onions, spinach, potatoes) 4 to 6 weeks before; semi-hardy crops (beets, carrots, lettuce, chard) 2 to 4 weeks before; beans, sweet corn and tomatoes after it; peppers, eggplant, squash, cucumbers and melons at least 2 weeks after. Wait for 16 °C (60 °F) soil before the warm crops.",
			timingSrc: ["purdue-ho186"],
			tiers: {
				trees: {
					rec: ["liberty-ov", "goldrush", "redhaven-ov", "montmorency-ov"],
					options: [
						{ id: "liberty-ov", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab immune and very resistant to cedar-apple rust; productive McIntosh type. Early September.", pollination: "Needs a second apple, or a crabapple that blooms at the same time. Jonagold and Mutsu (Crispin) can't pollinate other apples.", src: ["mu-g6022", "uky-hortfact3003"] },
						{ id: "goldrush", name: "GoldRush apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab immune and resistant to fire blight; yellow, semi-tart; late October. The best keeper for long storage.", pollination: "Needs a second apple, or a crabapple that blooms at the same time. Jonagold and Mutsu (Crispin) can't pollinate other apples.", src: ["mu-g6022", "uky-hortfact3003"] },
						{ id: "enterprise-ov", name: "Enterprise apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab immune; large, red and spicy; mid-October.", pollination: "Needs a second apple, or a crabapple that blooms at the same time. Jonagold and Mutsu (Crispin) can't pollinate other apples.", src: ["mu-g6022", "uky-hortfact3003"] },
						{ id: "pristine-ov", name: "Pristine or Williams' Pride apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab-immune summer apples, July.", pollination: "Needs a second apple, or a crabapple that blooms at the same time. Jonagold and Mutsu (Crispin) can't pollinate other apples.", src: ["mu-g6022", "uky-hortfact3003"] },
						{ id: "redhaven-ov", name: "Redhaven, Contender or Madison peach", group: "Peaches", detail: "On Kentucky's list; Contender and Madison are very hardy. Redhaven ripens around late July (west) to early August (east).", pollination: "Peaches are self-fruitful.", src: ["uky-hortfact3003", "cornell-fruit"] },
						{ id: "montmorency-ov", name: "Montmorency, North Star or Balaton tart cherry", group: "Cherries", detail: "Kentucky's minimal-pesticide tart cherries. Sweet cherries don't survive well here.", pollination: "Tart cherries are self-fruitful.", src: ["uky-hortfact3003", "cornell-fruit"] },
						{ id: "honeysweet", name: "Honeysweet or Harvest Queen pear", group: "Pears", kind: "pear", needs: "pear", detail: "Fire-blight-resistant European pears. Avoid Bartlett.", pollination: "Any other European pear pollinates it; Magness can't be relied on.", src: ["uky-hortfact3003"] },
						{ id: "potomac", name: "Potomac or Shenandoah pear", group: "Pears", kind: "pear", needs: "pear", detail: "Fire-blight-resistant European pears, late August to early September.", pollination: "Any other European pear pollinates it.", src: ["uky-hortfact3003"] },
						{ id: "ny9", name: "NY9 or Stanley plum", group: "Plums", detail: "Self-fruitful prune plums. NY9 is more disease resistant; Stanley gets black knot.", pollination: "Self-fruitful.", src: ["uky-hortfact3003"] },
						{ id: "pawpaw-a", name: "Pawpaw (Shenandoah or Susquehanna)", group: "Native fruit", kind: "pawpaw", needs: "pawpaw", detail: "Native fruit tree on Kentucky's minimal-pesticide list.", pollination: "Needs a second pawpaw variety.", src: ["uky-hortfact3003"] },
						{ id: "pawpaw-b", name: "Pawpaw (KSU-Atwood or Sunflower)", group: "Native fruit", kind: "pawpaw", needs: "pawpaw", detail: "Plant with another pawpaw variety.", pollination: "Needs a second pawpaw variety.", src: ["uky-hortfact3003"] },
						{ id: "persimmon-ov", name: "American persimmon (Early Golden, Prok or Morris Burton)", group: "Native fruit", detail: "Minimal-pesticide native. Most Asian persimmons aren't hardy in Kentucky.", src: ["uky-hortfact3003"] },
						{ id: "fig-ov", name: "Chicago Hardy fig", group: "Other", detail: "The in-ground fig on Kentucky's list; Celeste is for containers only.", src: ["uky-hortfact3003"] }
					]
				},
				mid: {
					rec: ["natchez", "elderberry-ov", "blueberry-ov"],
					options: [
						{ id: "natchez", name: "Thornless blackberry (Natchez, Ouachita or Osage)", group: "Canes", detail: "Erect thornless; minimal-pesticide picks for Kentucky.", src: ["uky-hortfact3003"] },
						{ id: "chickasaw", name: "Thorny blackberry (Chickasaw or Kiowa)", group: "Canes", detail: "Erect thorny types.", src: ["uky-hortfact3003"] },
						{ id: "blackrasp-ov", name: "Black raspberry (Bristol or Jewel)", group: "Canes", detail: "June-bearing. Kentucky doesn't recommend fall-bearing raspberries because of spotted wing drosophila.", src: ["uky-hortfact3003"] },
						{ id: "elderberry-ov", name: "Elderberry (Ranch, Adams II, Bob Gordon or Wyldewood)", group: "Shrubs", detail: "Ripe berries only, cooked (see the Medicine cabinet).", pollination: "Plant two varieties.", src: ["uky-hortfact3003"], med: "elder" },
						{ id: "blueberry-ov", name: "Blueberries (Duke, Patriot, Bluecrop or Chandler)", group: "Shrubs", detail: "Minimal-pesticide picks; mix early and late kinds.", pollination: "Plant two varieties.", src: ["uky-hortfact3003"] },
						{ id: "aronia-ov", name: "Aronia (Nero, Viking or McKenzie)", group: "Shrubs", detail: "Black chokeberry, on Kentucky's list.", src: ["uky-hortfact3003"] },
						{ id: "currant-ov", name: "Black currant (Titania or Consort)", group: "Shrubs", detail: "Both resist white pine blister rust. Red currants Jonkheer van Tets and Rovada also do well; white currants struggle with powdery mildew.", src: ["uky-hortfact3003"] },
						{ id: "grape-ov", name: "Seedless grapes (Mars, Jupiter or Vanessa)", group: "Vines", detail: "Mars has some black rot resistance. Grapes generally need more spraying than the other fruits here.", src: ["uky-hortfact3003"] }
					]
				},
				ground: {
					rec: ["strawberry-ov", "asparagus-ov", "geranium-ov"],
					options: [
						{ id: "strawberry-ov", name: "June-bearing strawberries (Earliglow, Allstar or Jewel)", detail: "Kentucky doesn't recommend everbearers (Seascape, Albion, Tribute) because of spotted wing drosophila.", src: ["uky-hortfact3003"] },
						{ id: "asparagus-ov", name: "Asparagus patch", detail: "Crowns go in 4 to 6 weeks before the last spring frost.", src: ["purdue-ho186"] },
						{ id: "geranium-ov", name: "Spotted geranium", latin: "Geranium maculatum", detail: "Native; blooms April to May; feeds early bees.", src: ["xerces-midwest"] }
					]
				},
				flowers: {
					rec: ["bergamot-ov", "beardtongue-ov", "mountainmint-ov"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests. MU: no insecticide sprays while fruit trees bloom.",
					noteSrc: ["xerces-midwest", "mu-g6022"],
					options: [
						{ id: "bergamot-ov", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Perennial; blooms May to September; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midwest"] },
						{ id: "beardtongue-ov", name: "Foxglove beardtongue", latin: "Penstemon digitalis", group: "Flowers", detail: "Perennial; blooms June to July; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midwest"] },
						{ id: "mountainmint-ov", name: "Virginia mountainmint", latin: "Pycnanthemum virginianum", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-midwest"] },
						{ id: "palecone-ov", name: "Pale purple coneflower", latin: "Echinacea pallida", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["sb", "bi", "bb"], src: ["xerces-midwest"] },
						{ id: "grayhead-ov", name: "Gray-headed coneflower", latin: "Ratibida pinnata", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midwest"] },
						{ id: "neaster-ov", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "Perennial; blooms August to October.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midwest"] },
						{ id: "butterflymilkweed", name: "Butterfly milkweed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-midwest"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "njtea-ov", name: "New Jersey tea", latin: "Ceanothus americanus", group: "Shrubs", detail: "Small native shrub; blooms June to July.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midwest"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-ov",
					recipes: [
						{ id: "spring-ov", name: "Spring greens, peas and roots", when: "4 to 6 weeks before the last frost: peas, spinach, onions and broccoli plants. 2 to 4 weeks before: lettuce, carrots, beets and chard.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Broccoli", count: 2 },
							{ plant: "Onions", count: "1 row" }
						], src: ["purdue-ho186"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-ov",
					recipes: [
						{ id: "summer-ov", name: "Tomatoes, peppers and beans", when: "Tomatoes and beans after the last frost; peppers and eggplant at least 2 weeks after.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Bush beans", count: "1 row" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." },
							{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
						], src: ["purdue-ho186", "umn-companion"] },
						{ id: "squash-ov", name: "Corn, squash and cucumbers", when: "Sweet corn after the last frost; squash and cucumbers at least 2 weeks after, once the soil is 16 °C (60 °F).", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Cucumber", count: 1, note: "On a trellis at one end." },
							{ plant: "Nasturtium", count: 2 }
						], src: ["purdue-ho186", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Scab, cedar-apple rust and fire blight", what: "The main apple diseases; many supermarket apples (Gala, Jonathan, Granny Smith) are very susceptible here.", do: ["Plant the scab-immune apples on MU's list: Enterprise, GoldRush, Jonafree, Liberty, Pristine, Redfree, Williams' Pride.", "For pears, plant only fire-blight-resistant varieties and skip Bartlett."], src: ["mu-g6022", "uky-hortfact3003"] },
				{ pest: "Spotted wing drosophila", what: "A fruit fly that infests soft fruit; Kentucky flags fall crops and later-ripening berries.", do: ["Grow June-bearing strawberries and raspberries; Kentucky doesn't recommend everbearing strawberries or fall raspberries because of SWD."], src: ["uky-hortfact3003"] },
				{ pest: "Spring frost on early bloomers", what: "Apricots, pluots, almonds and Japanese plums bloom early and lose their flowers.", do: ["Skip them, or keep Japanese plums for exceptional sites. Among apples, Empire blooms early and Law Rome blooms late."], src: ["uky-hortfact3003"] },
				{ pest: "Plum curculio and apple maggot", what: "Larvae in the fruit.", do: ["Early June: pick up and destroy all dropped fruit (plum curculio).", "Apples: pick up drops weekly from early August through harvest (apple maggot).", "Red sticky ball traps show when apple maggot flies are out."], src: ["cornell-fruit"] }
			],
			companions: [
				{ pair: "Pick dandelion flowers while apples bloom", effect: "Steers bees to the apple blossoms.", evidence: "Extension advice", src: ["mu-g6022"] },
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: [
				{ id: "elder", grow: "Elderberry varieties on Kentucky's list; plant two.", src: ["uky-hortfact3003"], from: ["elderberry-ov"] }
			]
		},
		northeast: {
			name: "New England and New York",
			zones: "3b to 7b",
			where: "Maine, New Hampshire, Vermont, Massachusetts, Rhode Island, Connecticut and New York: Boston, Providence, Hartford, Burlington, Portland, Albany, Buffalo, New York City",
			summary: "Apple scab is a major disease here and takes several fungicide sprays on ordinary apples, so start with scab-resistant ones. Peach flower buds die around −26 °C (−15 °F), so peaches are generally for zone 6 and warmer; plums and tart cherries aren't reliably hardy past zone 5a.",
			src: ["uvm-scab", "cornell-fruit"],
			timing: "Time everything from your last frost date (in central New Hampshire, Memorial Day is a conservative guess). Peas go in as soon as the soil thaws; cabbage, kale and onion plants 4 weeks before the frost; lettuce 3 to 4 weeks before; broccoli 2 to 4 weeks before; beans at the frost date; tomatoes 1 to 2 weeks after; peppers, eggplant, squash and melons 2 weeks or more after. Carrots and corn wait for 16 °C (60 °F) soil, squash and cucumber seed for 21 °C (70 °F).",
			timingSrc: ["unh-vegtiming"],
			tiers: {
				trees: {
					rec: ["liberty-ne", "redfree", "montmorency-ne", "stanley-ne"],
					options: [
						{ id: "liberty-ne", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "Arguably the premier scab-resistant apple and consistently high in taste tests. Picked just before Empire; extremely productive; keeps several months; good for pie.", pollination: "Needs a second apple variety (or a crabapple) blooming at the same time.", src: ["uvm-scab", "mu-g6022"] },
						{ id: "redfree", name: "Redfree apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; ripens late August, best picked just before September 1. Bears every year.", pollination: "Needs a second apple variety (or a crabapple) blooming at the same time.", src: ["uvm-scab", "mu-g6022"] },
						{ id: "williamspride-ne", name: "Williams' Pride apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; late summer; productive every year and easy to grow.", pollination: "Needs a second apple variety (or a crabapple) blooming at the same time.", src: ["uvm-scab", "mu-g6022"] },
						{ id: "novaeasygro", name: "Nova Easygro apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; mid to late September; sweet, crunchy and keeps several months.", pollination: "Needs a second apple variety (or a crabapple) blooming at the same time.", src: ["uvm-scab", "mu-g6022"] },
						{ id: "freedom-ne", name: "Freedom apple", group: "Apples", kind: "apple", needs: "apple", detail: "Fully immune to scab and highly resistant to other apple diseases. Early October; best for baking, juice or cider. Very vigorous.", pollination: "Needs a second apple variety (or a crabapple) blooming at the same time.", src: ["uvm-scab", "mu-g6022"] },
						{ id: "montmorency-ne", name: "Montmorency or Balaton tart cherry", group: "Cherries", detail: "Not reliably hardy past zone 5a.", pollination: "Self-fruitful.", src: ["cornell-fruit"] },
						{ id: "stella", name: "Stella sweet cherry", group: "Cherries", detail: "Sweet cherries usually succeed only in zone 5 and warmer.", pollination: "Self-fruitful, and it pollinates most other sweet cherries.", src: ["cornell-fruit"] },
						{ id: "stanley-ne", name: "Stanley or Richards Early Italian plum", group: "Plums", detail: "European prune plums; not reliably hardy past zone 5a.", pollination: "Partly self-fruitful; two or more varieties set better.", src: ["cornell-fruit"] },
						{ id: "redhaven-ne", name: "Redhaven, Harrow Diamond or Madison peach", group: "Peaches", detail: "Zone 6 and warmer. Thin fruit to 10 to 20 cm (4 to 8\") apart.", pollination: "Peaches are self-fruitful.", src: ["cornell-fruit"] },
						{ id: "seckel", name: "Seckel pear", group: "Pears", kind: "pear", needs: "pear", detail: "The one pear on Cornell's list that isn't very susceptible to fire blight. Pears take winter lows to about −32 °C (−25 °F) (zone 4b).", pollination: "Needs a compatible pear nearby.", src: ["cornell-fruit"] },
						{ id: "gorham", name: "Gorham or Bosc pear", group: "Pears", kind: "pear", needs: "pear", detail: "On Cornell's list, but very susceptible to fire blight.", pollination: "Needs a compatible pear nearby.", src: ["cornell-fruit"] }
					]
				},
				mid: {
					rec: ["blueberry-ne", "raspberry-ne", "raspberry-fall-ne"],
					options: [
						{ id: "blueberry-ne", name: "Highbush blueberries (Patriot, Bluecrop, Blueray or Jersey)", group: "Shrubs", detail: "For southern New Hampshire and warmer; avoid wet sites for Bluecrop. Soil pH 4.5 to 5.0. Space at least 1.2 m (4 ft) apart. Expect a harvest about 5 years after planting; pick blossoms off the first year.", pollination: "Self-fertile, but two varieties that bloom together give bigger berries.", src: ["unh-blueberries", "cornell-fruit"] },
						{ id: "blueberry-north-ne", name: "Half-high blueberries (Northland, North Country or Northblue)", group: "Shrubs", detail: "For northern areas: hardy in zone 3.", pollination: "Self-fertile, but two varieties that bloom together give bigger berries.", src: ["unh-blueberries", "cornell-fruit"] },
						{ id: "raspberry-ne", name: "Summer raspberries (Prelude or Killarney)", group: "Canes", detail: "Reliable in zones 5 to 7. At least 75 cm (30\") apart. Pull out wild brambles nearby: they carry disease and cane borers.", src: ["cornell-fruit"] },
						{ id: "raspberry-fall-ne", name: "Fall raspberries (Heritage or Autumn Bliss)", group: "Canes", detail: "May fruit the year you plant them; peaks around year three.", src: ["cornell-fruit"] },
						{ id: "royalty", name: "Royalty purple raspberry", group: "Canes", detail: "Immune to the aphid that spreads mosaic virus.", src: ["cornell-fruit"] },
						{ id: "blackberry-ne", name: "Thornless blackberry (Triple Crown or Chester)", group: "Canes", detail: "Canes are injured around −23 to −26 °C (−10 to −15 °F), so these suit the milder parts of the region.", src: ["cornell-fruit"] }
					]
				},
				ground: {
					rec: ["strawberry-ne", "strawberry-dn-ne", "geranium-ne"],
					options: [
						{ id: "strawberry-ne", name: "June-bearing strawberries (Earliglow, Jewel or Allstar)", detail: "Hardy to zone 3 with mulch. Earliglow has the best flavor; Allstar resists red stele and Verticillium wilt. Plants 30 to 60 cm (12 to 24\") apart; they bear for about 3 years.", src: ["cornell-fruit"] },
						{ id: "strawberry-dn-ne", name: "Day-neutral strawberries (Tribute, Tristar or Seascape)", detail: "Fruit through summer; sensitive to extreme heat. Plants 13 to 23 cm (5 to 9\") apart.", src: ["cornell-fruit"] },
						{ id: "geranium-ne", name: "Wild geranium", latin: "Geranium maculatum", detail: "Native; shade tolerant; spring food for many native bees.", src: ["xerces-northeast"] }
					]
				},
				flowers: {
					rec: ["alexanders-ne", "mountainmint-ne", "neaster-ne"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests.",
					noteSrc: ["xerces-northeast"],
					options: [
						{ id: "alexanders-ne", name: "Golden Alexanders", latin: "Zizia aurea", group: "Flowers", detail: "Perennial, about 0.9 m (3 ft). Black swallowtail host; its shallow flowers feed small beneficial wasps, bees and flies.", helps: ["lh", "bi", "pol"], src: ["xerces-northeast"] },
						{ id: "mountainmint-ne", name: "Mountain mint", latin: "Pycnanthemum tenuifolium", group: "Flowers", detail: "Perennial, about 0.9 m (3 ft); low to medium water; nectar-rich.", helps: ["pol"], src: ["xerces-northeast"] },
						{ id: "neaster-ne", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "Late fall bloomer, up to 1.8 m (6 ft); feeds bumble bee queens before winter.", helps: ["bb", "pol"], src: ["xerces-northeast"] },
						{ id: "bergamot-ne", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Perennial, about 1.2 m (4 ft); long-tongued bumble bees and hummingbirds visit.", helps: ["bb", "pol"], src: ["xerces-northeast"] },
						{ id: "vervain-ne", name: "Blue vervain", latin: "Verbena hastata", group: "Flowers", detail: "Perennial for wet soil, up to 1.8 m (6 ft); bees, butterflies and hover flies.", helps: ["bi", "pol"], src: ["xerces-northeast"] },
						{ id: "goldenrod-ne", name: "Wrinkleleaf goldenrod", latin: "Solidago rugosa", group: "Flowers", detail: "Perennial, about 0.9 m (3 ft); beneficial solitary wasps, soldier beetles and bumble bees.", helps: ["bi", "bb"], src: ["xerces-northeast"] },
						{ id: "swampmilkweed", name: "Swamp milkweed", latin: "Asclepias incarnata", group: "Flowers", detail: "Perennial for wet soil, up to 1.5 m (5 ft); monarch host.", helps: ["lh", "pol"], src: ["xerces-northeast"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "ninebark-ne", name: "Ninebark", latin: "Physocarpus opulifolius", group: "Shrubs", detail: "Native shrub up to 2.4 m (8 ft); low water.", helps: ["pol"], src: ["xerces-northeast"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-ne",
					recipes: [
						{ id: "spring-ne", name: "Peas, greens and brassicas", when: "Peas as soon as the soil thaws. Spinach 3 to 6 weeks before the last frost; kale, cabbage and onion plants 4 weeks before; lettuce 3 to 4 weeks before; broccoli 2 to 4 weeks before. Beets when the soil reaches 7 °C (45 °F).", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Kale", count: 2 },
							{ plant: "Broccoli", count: 2 },
							{ plant: "Beets", count: "1 row" }
						], src: ["unh-vegtiming"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-ne",
					recipes: [
						{ id: "summer-ne", name: "Tomatoes, peppers and beans", when: "Beans at the last frost date; tomatoes 1 to 2 weeks after; peppers and basil 2 weeks after.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge; started indoors 6 to 8 weeks earlier." },
							{ plant: "Pepper", count: 2, note: "Started indoors 8 to 10 weeks earlier." },
							{ plant: "Bush beans", count: "1 row" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["unh-vegtiming", "umn-companion"] },
						{ id: "squash-ne", name: "Squash, cucumbers and corn", when: "Cucumber plants 1 to 2 weeks after the frost, squash plants 2 weeks after; or sow both once the soil is 21 °C (70 °F). Corn when the soil is 16 °C (60 °F).", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Cucumber", count: 1, note: "On a trellis at one end." }
						], src: ["unh-vegtiming"] }
					]
				}
			},
			pests: [
				{ pest: "Apple maggot", what: "Cornell's home controls for this apple pest.", do: ["Hang red sticky ball traps to see when the flies are out.", "Pick up and destroy fallen fruit weekly from early August through harvest."], src: ["cornell-fruit"] },
				{ pest: "Plum curculio", what: "Worse near woods and sheltered spots.", do: ["Pick up and destroy all dropped fruit in early June."], src: ["cornell-fruit"] },
				{ pest: "Black knot and brown rot", what: "Plum and cherry diseases.", do: ["Cut out black knot at least 20 cm (8\") below each knot in winter or early spring, and destroy it.", "Remove and destroy rotting fruit."], src: ["cornell-fruit"] },
				{ pest: "Tarnished plant bug", what: "A strawberry pest; worse near woods and weedy fencerows.", do: ["Tap flower clusters over a white dish: several small green nymphs means it's worth acting."], src: ["cornell-fruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		midatlantic: {
			name: "Mid-Atlantic and Appalachia",
			zones: "6a to 8a",
			where: "Pennsylvania, New Jersey, Delaware, Maryland, Washington DC, Virginia and West Virginia: Philadelphia, Pittsburgh, Newark, Baltimore, Washington, Richmond, Norfolk, Charleston (WV)",
			summary: "Hot, humid summers bring apple diseases, so pick resistant apples (Antietam Blush was bred for exactly these summers) and fire-blight-resistant pears. Avoid very early-blooming kinds, and cover small trees during spring frosts.",
			src: ["umd-apples"],
			timing: "Dates below are Virginia's, for zone 6a and zone 7a; zones 6b and 7b run about 10 days earlier in the same table. Row cover or a cold frame stretches the windows 2 to 4 weeks in spring and fall.",
			timingSrc: ["vce-426331"],
			tiers: {
				trees: {
					rec: ["antietamblush", "enterprise-ma", "seckel-ma", "potomac-ma"],
					options: [
						{ id: "antietamblush", name: "Antietam Blush apple", group: "Apples", kind: "apple", needs: "apple", detail: "Bred by UMD for hot, humid Mid-Atlantic summers; sweet-tart. Some disease resistance.", pollination: "Most apples need a second variety blooming at the same time for full-size fruit.", src: ["umd-apples"] },
						{ id: "enterprise-ma", name: "Enterprise apple", group: "Apples", kind: "apple", needs: "apple", detail: "Red and crisp; blooms late; keeps well. Some disease resistance.", pollination: "Most apples need a second variety blooming at the same time for full-size fruit.", src: ["umd-apples"] },
						{ id: "goldrush-ma", name: "GoldRush apple", group: "Apples", kind: "apple", needs: "apple", detail: "Deep yellow and firm; stores well. Some disease resistance.", pollination: "Most apples need a second variety blooming at the same time for full-size fruit.", src: ["umd-apples"] },
						{ id: "redfree-ma", name: "Redfree apple", group: "Apples", kind: "apple", needs: "apple", detail: "Early; resists scab and rust, with some fire blight resistance. Ripens mid to late August.", pollination: "Most apples need a second variety blooming at the same time for full-size fruit.", src: ["umd-apples"] },
						{ id: "crimsoncrisp-ma", name: "Crimson Crisp apple", group: "Apples", kind: "apple", needs: "apple", detail: "Deep red, crisp; scab resistant; broad tree.", pollination: "Most apples need a second variety blooming at the same time for full-size fruit.", src: ["umd-apples"] },
						{ id: "seckel-ma", name: "Seckel pear", group: "Pears", kind: "pear", needs: "pear", detail: "Very sweet small fruit on a small tree; excellent fire blight resistance.", pollination: "Plant two different pears. Asian and European pears can pollinate each other when their bloom overlaps.", src: ["umd-apples"] },
						{ id: "potomac-ma", name: "Potomac pear", group: "Pears", kind: "pear", needs: "pear", detail: "Aromatic; bears young; fire blight resistant.", pollination: "Plant two different pears. Asian and European pears can pollinate each other when their bloom overlaps.", src: ["umd-apples"] },
						{ id: "blakespride-ma", name: "Blake's Pride pear", group: "Pears", kind: "pear", needs: "pear", detail: "Resists fire blight and pear scab.", pollination: "Plant two different pears. Asian and European pears can pollinate each other when their bloom overlaps.", src: ["umd-apples"] },
						{ id: "olympic-ma", name: "Olympic or Shinko Asian pear", group: "Pears", kind: "pear", needs: "pear", detail: "Large Asian pears; Olympic is fire blight resistant and stores well, Shinko is fire blight tolerant.", pollination: "Plant two different pears. Asian and European pears can pollinate each other when their bloom overlaps.", src: ["umd-apples"] },
						{ id: "peach-ma", name: "Redhaven, Contender or Cresthaven peach", group: "Peaches", detail: "Peaches need a regular spray program and skip the higher elevations.", pollination: "Self-fruitful.", src: ["ncsu-treefruit"] },
						{ id: "plum-ma", name: "Stanley or Methley plum", group: "Plums", detail: "Pick later-blooming kinds to dodge spring frost; plums need a spray program in the growing season.", pollination: "Methley is self-fruitful; NC State still recommends planting two varieties.", src: ["ncsu-treefruit"] }
					]
				},
				mid: {
					rec: ["blueberry-ma", "blackberry-ma", "raspberry-ma"],
					options: [
						{ id: "blueberry-ma", name: "Highbush blueberries (Duke, Bluecrop, Patriot or Blueray)", group: "Shrubs", detail: "Space 1.2 to 1.5 m (4 to 5 ft) apart.", pollination: "Plant at least two varieties.", src: ["ncsu-smallfruit"] },
						{ id: "blackberry-ma", name: "Erect blackberries (Arapaho, Navaho or Ouachita)", group: "Canes", detail: "Space 0.9 m (3 ft) apart in the row.", src: ["ncsu-smallfruit"] },
						{ id: "raspberry-ma", name: "Red raspberries (Caroline, Joan J or Dormanred)", group: "Canes", detail: "Space 0.6 to 0.9 m (2 to 3 ft) apart.", src: ["ncsu-smallfruit"] },
						{ id: "blackrasp-ma", name: "Black raspberries (Bristol or Jewel)", group: "Canes", detail: "Space about 75 cm (2 1/2 ft) apart.", src: ["ncsu-smallfruit"] }
					]
				},
				ground: {
					rec: ["strawberry-ma", "albion-ma", "ragwort-ma"],
					options: [
						{ id: "strawberry-ma", name: "June-bearing strawberries (Galletta, Chandler or Jewel)", detail: "One spring crop. Jewel is for piedmont and mountain areas and resists rot.", src: ["ncsu-smallfruit"] },
						{ id: "albion-ma", name: "Albion everbearing strawberry", detail: "Fruits spring through fall; grown mainly in the mountains.", src: ["ncsu-smallfruit"] },
						{ id: "ragwort-ma", name: "Golden ragwort", latin: "Packera aurea", detail: "Native ground cover blooming March to April, early food for bees.", src: ["xerces-midatlantic"] }
					]
				},
				flowers: {
					rec: ["coneflower-ma", "bergamot-ma", "mountainmint-ma"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests.",
					noteSrc: ["xerces-midatlantic"],
					options: [
						{ id: "coneflower-ma", name: "Purple coneflower", latin: "Echinacea purpurea", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant. Doubles as a medicine plant (see the Medicine cabinet).", helps: ["lh", "bi", "bb"], src: ["xerces-midatlantic"], med: "echinacea" },
						{ id: "bergamot-ma", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Perennial; blooms May to September; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midatlantic"] },
						{ id: "mountainmint-ma", name: "Narrowleaf mountain mint", latin: "Pycnanthemum tenuifolium", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["bi", "bb"], src: ["xerces-midatlantic"] },
						{ id: "beardtongue-ma", name: "Smooth beard tongue", latin: "Penstemon digitalis", group: "Flowers", detail: "Perennial; blooms June to July; deer resistant.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midatlantic"] },
						{ id: "neaster-ma", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "Perennial; blooms August to October.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midatlantic"] },
						{ id: "butterflymilkweed", name: "Butterfly milkweed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bi", "bb"], src: ["xerces-midatlantic"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "redbud-ma", name: "Eastern redbud", latin: "Cercis canadensis", group: "Small trees", detail: "Blooms March to April.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midatlantic"] },
						{ id: "njtea-ma", name: "New Jersey tea", latin: "Ceanothus americanus", group: "Shrubs", detail: "Small native shrub; blooms June to July.", helps: ["lh", "sb", "bi", "bb"], src: ["xerces-midatlantic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-ma",
					recipes: [
						{ id: "spring-ma", name: "Peas, greens and roots", when: "Zone 7a: peas March 1 to April 1, spinach March 1 to April 10, carrots March 10 to April 20, cabbage and broccoli plants March 20 to May 1, lettuce March 20 to May 10. Zone 6a: peas March 20 to April 10, spinach March 20 to May 1, carrots April 1 to May 10, cabbage and broccoli plants and lettuce from April 10.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Carrots and beets", count: "2 rows" },
							{ plant: "Broccoli", count: 2 },
							{ plant: "Onion sets", count: "1 row" }
						], src: ["vce-426331"] },
						{ id: "fall-ma", name: "Fall greens", when: "Zone 7a: kale and collards August 1 to September 10, head lettuce August 10 to September 20, spinach September 1 to October 10. Zone 6a: kale and collards from July 20, spinach August 20 to October 1.", plants: [
							{ plant: "Kale or collards", count: 3 },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Swiss chard", count: 2 }
						], src: ["vce-426331"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-ma",
					recipes: [
						{ id: "summer-ma", name: "Tomatoes, peppers and beans", when: "Tomato and pepper plants: zone 7a April 20 to June 20, zone 6a from May 10. Snap beans: zone 7a April 20 to June 10, zone 6a May 15 to June 15. Summer squash: zone 7a April 20 to June 20, zone 6a May 10 to June 20.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Snap beans", count: "1 row" },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["vce-426331", "umn-companion"] },
						{ id: "heat-ma", name: "Okra and sweet potatoes", when: "Okra: zone 7a May 1 to July 20, zone 6a May 20 to July 10. Sweet potatoes: zone 7a May 1 to July 10, zone 6a May 20 to July 1.", plants: [
							{ plant: "Okra", count: 3, note: "North edge; it grows tall." },
							{ plant: "Sweet potato", count: 3 },
							{ plant: "Nasturtium", count: 2 }
						], src: ["vce-426331", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Frost cracks, sunscald and spring frost", what: "Winter sun and late frosts hurt young trees and blossoms.", do: ["Paint young trunks and large limbs with white latex paint.", "Skip late-summer pruning and fertilizing, which raise frost injury.", "Avoid very early-blooming kinds; cover small or espaliered trees during spring frosts."], src: ["umd-apples"] },
				{ pest: "Apple and pear diseases", what: "Fire blight, cedar-apple rust, scab, summer rots, sooty blotch and flyspeck.", do: ["Plant the resistant varieties above.", "Prune in late winter (February or March) to open the canopy; never prune young trees during or after bloom.", "Take pruning debris away, since dead wood can spread disease."], src: ["umd-apples"] },
				{ pest: "Birds and spotted wing drosophila", what: "Both go after blueberries and other soft fruit.", do: ["Drape nylon netting over the bushes or on a frame.", "NC State reports SWD at most blueberry sites since 2009."], src: ["ncsu-smallfruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: [
				{ id: "echinacea", grow: "Purple coneflower is native here.", src: ["xerces-midatlantic"], from: ["coneflower-ma"] }
			]
		},
		southeast: {
			name: "Southeast",
			zones: "7a to 8b",
			where: "North Carolina, South Carolina, Georgia, Alabama, Mississippi, Tennessee, Arkansas and Louisiana away from the coast: Charlotte, Raleigh, Atlanta, Nashville, Memphis, Birmingham, Jackson, Little Rock",
			summary: "Figs, Asian persimmons and pecans are the low-maintenance trees here; peaches and plums need a regular spray program. Plant only fire-blight-resistant pears, on higher ground, since they bloom early.",
			src: ["ncsu-treefruit"],
			timing: "Dates below are UGA's for middle Georgia (the Columbus–Macon–Augusta belt). Further north, plant about 2 weeks later in spring and earlier in fall; further south, about 2 weeks earlier in spring and a bit later in fall.",
			timingSrc: ["uga-b577"],
			tiers: {
				trees: {
					rec: ["fig-se", "persimmon-se", "moonglow-se", "kieffer-se"],
					options: [
						{ id: "fig-se", name: "Celeste or Brown Turkey fig", group: "Figs", detail: "Only figs that set fruit without pollination grow here. No serious diseases except nematodes; drought, shade or too much water or fertilizer can make fruit drop.", src: ["ncsu-treefruit"] },
						{ id: "persimmon-se", name: "Fuyu or Jiro Asian persimmon", group: "Persimmons", detail: "No serious diseases. Large-fruited Oriental types are the ones recommended.", pollination: "Not needed for fruit, but recommended; Hanagosho is a strong pollen source.", src: ["ncsu-treefruit"] },
						{ id: "moonglow-se", name: "Moonglow pear", group: "Pears", kind: "pear", needs: "pear", detail: "Fire blight resistant. Pears bloom early, so plant on higher ground.", pollination: "Plant at least two varieties; Magness can't be the pollen source.", src: ["ncsu-treefruit"] },
						{ id: "kieffer-se", name: "Kieffer or Harvest Queen pear", group: "Pears", kind: "pear", needs: "pear", detail: "On NC State's list of fire-blight-resistant pears.", pollination: "Plant at least two varieties.", src: ["ncsu-treefruit"] },
						{ id: "asianpear-se", name: "Shinseiki or Twentieth Century Asian pear", group: "Pears", detail: "Fire blight is the main worry.", pollination: "Plant at least two varieties; Nititaka is a pollen source.", src: ["ncsu-treefruit"] },
						{ id: "apple-se", name: "Liberty, Redfree or Jonafree apple", group: "Apples", kind: "apple", needs: "apple", detail: "Resist some diseases (scab, powdery mildew, cedar-apple rust or fire blight). Summer rots are the worst apple problem here, and no variety resists them fully.", pollination: "Some apples set fruit alone; others need a pollinizer with overlapping bloom.", src: ["ncsu-treefruit"] },
						{ id: "apple2-se", name: "Ginger Gold or Gala apple", group: "Apples", kind: "apple", needs: "apple", detail: "On NC State's list.", pollination: "Some apples set fruit alone; others need a pollinizer with overlapping bloom.", src: ["ncsu-treefruit"] },
						{ id: "peach-se", name: "Redhaven, Contender or Carolina Belle peach", group: "Peaches", detail: "Choose kinds needing 750 chill hours; not for the higher elevations. Needs a regular spray program.", pollination: "Self-fruitful.", src: ["ncsu-treefruit"] },
						{ id: "plum-se", name: "Methley or Byrongold plum", group: "Plums", detail: "Pick later-blooming kinds to avoid spring frost; plums need a spray program.", pollination: "Methley is self-fruitful; two varieties are still recommended.", src: ["ncsu-treefruit"] },
						{ id: "pecan1-se", name: "Pecan, Type I (Cape Fear or Pawnee)", group: "Nuts", kind: "pecan1", needs: "pecan2", detail: "Eastern and southern areas. Scab is the worst disease and spraying big trees is rarely practical, so variety choice matters.", pollination: "Plant one Type I and one Type II.", src: ["ncsu-treefruit"] },
						{ id: "pecan2-se", name: "Pecan, Type II (Stuart, Kiowa or Sumner)", group: "Nuts", kind: "pecan2", needs: "pecan1", detail: "Pairs with a Type I pecan.", pollination: "Plant one Type I and one Type II.", src: ["ncsu-treefruit"] }
					]
				},
				mid: {
					rec: ["rabbiteye-se", "muscadine-se", "blackberry-se"],
					options: [
						{ id: "rabbiteye-se", name: "Rabbiteye blueberries (Climax, Premier, Tifblue or Powderblue)", group: "Shrubs", detail: "Space 1.8 m (6 ft) apart.", pollination: "Plant at least two varieties.", src: ["ncsu-smallfruit"] },
						{ id: "shbb-se", name: "Southern highbush blueberries (O'Neal, Duke or Legacy)", group: "Shrubs", detail: "Space 1.2 to 1.5 m (4 to 5 ft) apart.", pollination: "Plant at least two varieties.", src: ["ncsu-smallfruit"] },
						{ id: "muscadine-se", name: "Muscadine grape (Nesbitt, Triumph or Granny Val)", group: "Vines", detail: "On Texas A&M's list of muscadines for east Texas.", pollination: "Some muscadines (Fry, Summit, Higgins) are female and need a self-fertile vine nearby; Texas A&M suggests one self-fertile vine for every six females.", src: ["tamu-smith", "uf-mg248"] },
						{ id: "blackberry-se", name: "Erect blackberries (Arapaho, Navaho or Ouachita)", group: "Canes", detail: "Space 0.9 m (3 ft) apart in the row.", src: ["ncsu-smallfruit"] }
					]
				},
				ground: {
					rec: ["strawberry-se", "asparagus-se", "coreopsis-se"],
					options: [
						{ id: "strawberry-se", name: "June-bearing strawberries (Galletta or Chandler)", detail: "One spring crop; Galletta was bred in North Carolina.", src: ["ncsu-smallfruit"] },
						{ id: "asparagus-se", name: "Asparagus patch", detail: "Crowns January 15 to March 15, or November 1 to December 1; 45 to 60 cm (1 1/2 to 2 ft) apart.", src: ["uga-b577"] },
						{ id: "coreopsis-se", name: "Lanceleaf coreopsis", latin: "Coreopsis lanceolata", detail: "Low native flower, March to August; deer resistant.", src: ["xerces-southeast"] }
					]
				},
				flowers: {
					rec: ["coneflower-se", "bergamot-se", "mistflower-se"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests.",
					noteSrc: ["xerces-southeast"],
					options: [
						{ id: "coneflower-se", name: "Purple coneflower", latin: "Echinacea purpurea", group: "Flowers", detail: "Perennial; blooms March to August; deer resistant. Doubles as a medicine plant (see the Medicine cabinet).", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"], med: "echinacea" },
						{ id: "bergamot-se", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "sb", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "mistflower-se", name: "Blue mistflower", latin: "Conoclinium coelestinum", group: "Flowers", detail: "Perennial; blooms June to November.", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "blackeyed-se", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "Blooms June to August; deer resistant.", helps: ["lh", "sb", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "mountainmint-se", name: "Narrowleaf mountainmint", latin: "Pycnanthemum tenuifolium", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["bb", "bi"], src: ["xerces-southeast"] },
						{ id: "aster-se", name: "Smooth blue aster", latin: "Symphyotrichum laeve", group: "Flowers", detail: "Perennial; blooms June to November.", helps: ["lh", "sb", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "butterflymilkweed", name: "Butterfly milkweed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "sweetspire-se", name: "Virginia sweetspire", latin: "Itea virginica", group: "Shrubs", detail: "Native shrub; blooms March to May.", helps: ["bb"], src: ["xerces-southeast"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-se",
					recipes: [
						{ id: "spring-se", name: "Late-winter greens and roots", when: "Peas January 15 to February 15; cabbage, spinach and carrots from January 15 (into mid-March); lettuce January 15 to March 1; broccoli February 15 to March 15; onions January 1 to March 15.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Lettuce", count: 4, spacing: "25 to 30 cm (10 to 12\")" },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Carrots", count: "1 row" },
							{ plant: "Broccoli", count: 2, spacing: "35 to 45 cm (14 to 18\")" },
							{ plant: "Onions", count: "1 row" }
						], src: ["uga-b577"] },
						{ id: "fall-se", name: "Fall greens", when: "Collards August 1 to October 1; kale August 10 to 30; turnips August 10 to September 15; lettuce September 1 to October 1; spinach September 1 to October 15.", plants: [
							{ plant: "Collards", count: 3, spacing: "20 to 40 cm (8 to 16\")" },
							{ plant: "Kale", count: 2 },
							{ plant: "Turnips", count: "1 row" },
							{ plant: "Lettuce", count: 4 },
							{ plant: "Spinach", count: "1 row" }
						], src: ["uga-b577"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-se",
					recipes: [
						{ id: "summer-se", name: "Tomatoes, peppers and beans", when: "Tomatoes March 25 to May 1; peppers April 1 to June 1; bush beans April 1 to May 1; squash April 1 to May 15.", plants: [
							{ plant: "Tomato", count: 2, spacing: "75 to 90 cm (2 1/2 to 3 ft)", note: "North edge." },
							{ plant: "Pepper", count: 2, spacing: "45 to 60 cm (1 1/2 to 2 ft)" },
							{ plant: "Bush beans", count: "1 row" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." },
							{ plant: "French marigold (Tagetes)", count: 2, note: "With the tomatoes (thrips)." }
						], src: ["uga-b577", "umn-companion"] },
						{ id: "heat-se", name: "Okra, southern peas and sweet potatoes", when: "Okra April 1 to June 1; southern peas April 1 to August 1; sweet potatoes April 15 to June 15.", plants: [
							{ plant: "Okra", count: 3, spacing: "15 cm (6\")", note: "North edge; it grows tall." },
							{ plant: "Southern peas", count: "1 row" },
							{ plant: "Sweet potato", count: 3, spacing: "30 cm (12\")" }
						], src: ["uga-b577"] }
					]
				}
			},
			pests: [
				{ pest: "Summer rots and fire blight", what: "Summer rots can take a whole apple crop; fire blight is the main pear and Asian pear problem.", do: ["Plant the resistant apples and only fire-blight-resistant pears.", "Put pears on higher ground, since they bloom early."], src: ["ncsu-treefruit"] },
				{ pest: "Spring frost on plums and peaches", what: "Early bloom gets frosted.", do: ["Pick later-blooming plums; choose peaches needing 750 chill hours and keep them off the high elevations."], src: ["ncsu-treefruit"] },
				{ pest: "Birds and spotted wing drosophila", what: "Both go after blueberries.", do: ["Drape nylon netting over the bushes or on a frame.", "NC State reports SWD at most blueberry sites since 2009."], src: ["ncsu-smallfruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Marigolds against root-knot nematodes", effect: "Only works grown as a dense cover or trap crop before planting, not dotted between vegetables.", evidence: "Only as a cover crop", src: ["lsu-marigold"] }
			],
			medicine: [
				{ id: "echinacea", grow: "Purple coneflower is native here.", src: ["xerces-southeast"], from: ["coneflower-se"] }
			]
		},
		gulf: {
			name: "Florida and the Gulf Coast",
			zones: "8b to 11b",
			where: "All of Florida, plus zone 9 and warmer along the Gulf and south Atlantic coasts: Houston, New Orleans, Mobile, Savannah, Jacksonville, Orlando, Tampa, Miami",
			summary: "Vegetables grow all year if you follow the planting dates. Frosts and freezes hit north Florida, occasionally central and rarely south Florida. Every citrus is susceptible to HLB (citrus greening), which has no cure; UF has bred some mandarins that tolerate it, and suggests considering other trees too.",
			src: ["uf-sp103", "uf-mg248", "uf-homecitrus"],
			timing: "UF splits Florida at State Roads 40 and 70: dates below go north / central / south. Haven Food uses the north Florida column for the rest of the Gulf Coast.",
			timingSrc: ["uf-sp103"],
			tiers: {
				trees: {
					rec: ["sugarbelle", "loquat-gulf", "fig-gulf", "persimmon-gulf"],
					options: [
						{ id: "sugarbelle", name: "Sugar Belle or Marathon mandarin", group: "Citrus", detail: "UF-bred and HLB tolerant: they keep producing good fruit for several years after infection. Sugar Belle's first harvest runs mid-November to late December. Buy a tree with a certified USDA nursery tag and check the leaves for insects and ants.", src: ["uf-homecitrus", "uf-mg248"] },
						{ id: "satsuma", name: "Satsuma mandarin or kumquat", group: "Citrus", detail: "The citrus for warm, protected spots in north Florida; most other citrus is for central and south.", src: ["uf-mg248"] },
						{ id: "meyer-gulf", name: "Meyer lemon", group: "Citrus", detail: "Central and south Florida; other lemons and limes are for the south only.", src: ["uf-mg248"] },
						{ id: "avocado-gulf", name: "Avocado (Duke, Mexicola or Winter Mexican)", group: "Avocados", detail: "The cold-hardier avocados, for central Florida. South Florida can grow Booth 7, Brogdon, Lula or Monroe.", src: ["uf-mg248"] },
						{ id: "mango-gulf", name: "Mango (Irwin, Keitt, Kent or Palmer)", group: "Tropical", detail: "South Florida (protected coastal central sites at most). Good anthracnose resistance; takes only brief dips to about −4 °C (25 °F).", src: ["uf-mg248"] },
						{ id: "loquat-gulf", name: "Loquat (Wolfe, Oliver or Tanaka)", group: "Other", detail: "Good cold tolerance; north and central Florida.", src: ["uf-mg248"] },
						{ id: "fig-gulf", name: "Fig (Brown Turkey, Celeste or Magnolia)", group: "Figs", detail: "All three Florida zones. Avoid 'California Brown Turkey'.", src: ["uf-mg248"] },
						{ id: "persimmon-gulf", name: "Persimmon (Fuyu, Jiro, Hachiya or Saijo)", group: "Persimmons", detail: "Fuyu and Jiro suit north and central Florida; Hachiya and Saijo grow in all three zones.", src: ["uf-mg248"] },
						{ id: "peach-gulf", name: "Low-chill peach (Flordaking, Gulfking or UFSun)", group: "Peaches", detail: "Flordaking and Gulfking for north Florida, UFSun for central and south. Peaches here need Flordaguard rootstock.", src: ["uf-mg248"] },
						{ id: "plum-gulf", name: "Flordagrand and Oklawaha plums", group: "Plums", detail: "For central and south Florida. North Florida uses Early Bruce, Excelsior or Kelsey.", pollination: "Self-unfruitful: plant Flordagrand and Oklawaha together.", src: ["uf-mg248"] },
						{ id: "pear-gulf", name: "Ayers, Kieffer or Orient pear", group: "Pears", detail: "North Florida pears.", src: ["uf-mg248"] },
						{ id: "anna-gulf", name: "Anna apple", group: "Apples", kind: "apple", needs: "apple", detail: "Low-chill apple for north and central Florida.", pollination: "Needs a pollinizer such as Dorsett Golden.", src: ["uf-mg248"] },
						{ id: "dorsett-gulf", name: "Dorsett Golden apple", group: "Apples", kind: "apple", needs: "apple", detail: "Low-chill apple for north and central Florida.", pollination: "Needs a pollinizer such as Anna.", src: ["uf-mg248"] }
					]
				},
				mid: {
					rec: ["shbb-gulf", "shbb2-gulf", "muscadine-gulf"],
					options: [
						{ id: "shbb-gulf", name: "Southern highbush blueberry (Emerald or Jewel)", group: "Shrubs", kind: "shbb", needs: "shbb", detail: "Grows in north, central and south Florida.", pollination: "Plant two or more southern highbush varieties.", src: ["uf-mg248"] },
						{ id: "shbb2-gulf", name: "Southern highbush blueberry (Windsor, Springhigh or Farthing)", group: "Shrubs", kind: "shbb", needs: "shbb", detail: "North and central Florida.", pollination: "Plant two or more southern highbush varieties.", src: ["uf-mg248"] },
						{ id: "rabbiteye-gulf", name: "Rabbiteye blueberries (Climax, Brightwell or Powderblue)", group: "Shrubs", detail: "North Florida.", pollination: "Plant two or more rabbiteye varieties.", src: ["uf-mg248"] },
						{ id: "muscadine-gulf", name: "Muscadine grape (Southern Home, Carlos or Granny Val)", group: "Vines", detail: "Southern Home grows in all three zones; Carlos and Granny Val in north and central.", pollination: "Fry, Higgins and Summit are female and need a non-female vine nearby.", src: ["uf-mg248"] },
						{ id: "blackberry-gulf", name: "Brazos blackberry", group: "Canes", detail: "Grows in all three Florida zones; north Florida can also grow Kiowa, Natchez or Ouachita.", src: ["uf-mg248"] },
						{ id: "banana-gulf", name: "Banana (Gold Finger, Mona Lisa or FHIA-17)", group: "Tropical", detail: "South Florida only; best in the far south and on the southeast and southwest coasts.", src: ["uf-mg248"] },
						{ id: "papaya-gulf", name: "Papaya", group: "Tropical", detail: "South Florida only; grown from seedlings, since named varieties aren't sold.", src: ["uf-mg248"] }
					]
				},
				ground: {
					rec: ["sweetpotato-gulf", "coreopsis-gulf", "beebalm-gulf"],
					options: [
						{ id: "sweetpotato-gulf", name: "Sweet potato patch", detail: "North March to June, central February to June, south December to September. Plants 25 to 30 cm (10 to 12\") apart.", src: ["uf-sp103"] },
						{ id: "coreopsis-gulf", name: "Lanceleaf coreopsis", latin: "Coreopsis lanceolata", detail: "Low native flower; deer resistant.", src: ["xerces-southeast"] },
						{ id: "beebalm-gulf", name: "Spotted beebalm", latin: "Monarda punctata", detail: "Native; deer resistant; feeds specialist bees.", src: ["xerces-southeast"] }
					]
				},
				flowers: {
					rec: ["mistflower-gulf", "coneflower-gulf", "blackeyed-gulf"],
					note: "Not for eating. These feed the bees that pollinate your fruit and the insects that eat pests.",
					noteSrc: ["xerces-southeast"],
					options: [
						{ id: "mistflower-gulf", name: "Blue mistflower", latin: "Conoclinium coelestinum", group: "Flowers", detail: "Perennial; blooms June to November.", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "coneflower-gulf", name: "Purple coneflower", latin: "Echinacea purpurea", group: "Flowers", detail: "Perennial; deer resistant. Doubles as a medicine plant (see the Medicine cabinet).", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"], med: "echinacea" },
						{ id: "blackeyed-gulf", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "Blooms June to August; deer resistant.", helps: ["lh", "sb", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "swampsunflower", name: "Swamp sunflower", latin: "Helianthus angustifolius", group: "Flowers", detail: "Perennial; blooms June to November.", helps: ["lh", "sb", "bi"], src: ["xerces-southeast"] },
						{ id: "partridgepea-gulf", name: "Partridge pea", latin: "Chamaecrista fasciculata", group: "Flowers", detail: "Blooms June to November; deer resistant.", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "frostweed-gulf", name: "Frostweed", latin: "Verbesina virginica", group: "Flowers", detail: "Blooms June to November; deer resistant.", helps: ["lh", "sb", "bb", "bi"], src: ["xerces-southeast"] },
						{ id: "butterflymilkweed", name: "Butterfly milkweed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Perennial; blooms June to August; deer resistant.", helps: ["lh", "bb", "bi"], src: ["xerces-southeast"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "honeysuckle-gulf", name: "Coral honeysuckle", latin: "Lonicera sempervirens", group: "Vines", detail: "Native vine; blooms March to November.", helps: ["lh", "bb"], src: ["xerces-southeast"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season (fall to spring)",
					rec: "cool-gulf",
					recipes: [
						{ id: "cool-gulf", name: "Greens, broccoli and roots", when: "Broccoli: north August to February, central September to February, south October to January. Lettuce: north January to February and September to October, central and south September to February. Carrots: north and central August to March, south September to March. Snow and English peas: north January to March, central and south November to February.", plants: [
							{ plant: "Broccoli", count: 2, spacing: "25 to 38 cm (10 to 15\")" },
							{ plant: "Kale or collards", count: 2 },
							{ plant: "Lettuce", count: 4, spacing: "20 to 30 cm (8 to 12\")" },
							{ plant: "Carrots", count: "1 row" },
							{ plant: "Snow peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Bulbing onions", count: "1 row", note: "North mid-September to mid-November; central and south in October." }
						], src: ["uf-sp103"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "warm-gulf",
					recipes: [
						{ id: "warm-gulf", name: "Tomatoes, peppers and beans", when: "Tomatoes: north February to April and July to August, central January to February and August to September, south August to February. Peppers: north February to March and July to August, central January to March and August to September, south August to February. Bush beans: north March to April and August to September, central February to April and August to September, south September to April.", plants: [
							{ plant: "Tomato (staked)", count: 2, spacing: "45 to 80 cm (18 to 32\")", note: "North edge." },
							{ plant: "Pepper", count: 2, spacing: "23 to 38 cm (9 to 15\")" },
							{ plant: "Bush beans", count: "1 row" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["uf-sp103", "umn-companion"] },
						{ id: "summer-gulf", name: "Summer heat crops", when: "Okra: north March to June, central February to August, south January to March and August to October. Southern peas: north March to July, central February to August, south September to April. Sweet potatoes: north March to June, central February to June, south December to September.", plants: [
							{ plant: "Okra", count: 3, note: "North edge; it grows tall." },
							{ plant: "Southern peas", count: "1 row" },
							{ plant: "Sweet potato", count: 3, spacing: "25 to 30 cm (10 to 12\")" }
						], src: ["uf-sp103"] }
					]
				}
			},
			pests: [
				{ pest: "HLB (citrus greening)", what: "Every citrus is susceptible and there's no cure. No variety is resistant; some UF varieties are tolerant.", do: ["Plant HLB-tolerant Sugar Belle or Marathon, or consider other fruit trees.", "Buy a tree with a certified USDA nursery tag; check the leaves for insects, disease and ants."], src: ["uf-mg248", "uf-homecitrus"] },
				{ pest: "Frost and freezes", what: "Damage or kill warm-season vegetables; north Florida is most exposed.", do: ["Note your area's late frost dates and adjust the planting times."], src: ["uf-sp103"] },
				{ pest: "Birds and spotted wing drosophila", what: "Both go after blueberries.", do: ["Drape nylon netting over the bushes or on a frame."], src: ["ncsu-smallfruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Marigolds against root-knot nematodes", effect: "Only works grown as a dense cover or trap crop before planting, not dotted between vegetables.", evidence: "Only as a cover crop", src: ["lsu-marigold"] }
			],
			medicine: [
				{ id: "echinacea", grow: "Purple coneflower is native to the Southeast.", src: ["xerces-southeast"], from: ["coneflower-gulf"] }
			]
		},
		alaska: {
			name: "Alaska",
			zones: "1a to 8a",
			where: "All of Alaska: the Interior (Fairbanks), Southcentral (Anchorage, Mat-Su, Kenai, Homer, Seward, Valdez) and Southeast (Juneau, Sitka, Ketchikan)",
			summary: "Short, cool seasons and long summer days. UAF puts most of the Interior in zone 1 (favored Fairbanks sites zone 2), Anchorage, the Kenai and the lower Mat-Su in zones 3 to 4, Seward, Homer and Valdez in zones 4 to 6, and Southeast in zones 6 to 7. Short-season varieties do better, and warm crops do much better under plastic tunnels and clear plastic mulch.",
			src: ["uaf-hga38", "uaf-hga31", "uaf-hga134"],
			timing: "Count from your last killing frost. Peas, beets, potatoes, carrots, radishes, chard, kale, spinach, lettuce and turnips can be seeded up to 2 weeks before it. Start indoors ahead of setting out: celery 10 to 12 weeks, Brussels sprouts 8, peppers and outdoor tomatoes 6, cabbage, cauliflower and broccoli 4 to 6, summer squash and cucumbers 3.",
			timingSrc: ["uaf-hga134"],
			bedBuild: "Build mounds with sides 25 to 30 cm (10 to 12\") high and at least 30 cm (12\") across the top to warm the soil, run rows north to south, and shelter the garden with a three-sided windbreak 1.2 to 1.8 m (4 to 6 ft) high of heavy clear polyethylene on a wood frame, open on the downwind side.",
			bedBuildSrc: ["uaf-hga134"],
			tiers: {
				trees: {
					rec: ["rescue-ak", "norland-ak", "crab-ak"],
					note: "Buy trees on hardy rootstock (Siberian crab, Dolgo or Ranetka), not Malling stocks such as M.26 or MM111. Space standard apples 9 m (30 ft), semidwarfs 4.6 m (15 ft) and dwarfs 3 m (10 ft). Plant on a gentle south-facing slope, out of low spots where cold air settles; soil pH 6 to 6.5.",
					noteSrc: ["uaf-hga38"],
					options: [
						{ id: "rescue-ak", name: "Rescue apple", group: "Apples", kind: "apple", detail: "Hardy enough for Interior zones 1 and 2, and on the Southcentral list. Ripens early September in Southcentral.", pollination: "Highly self-fertile.", src: ["uaf-hga38", "uaf-hga31"] },
						{ id: "norland-ak", name: "Norland apple", group: "Apples", kind: "apple", needs: "apple", detail: "On UAF's lists for both the Interior (zones 1 and 2) and Southcentral.", pollination: "Plant two or more varieties; white-blossomed crabapples are excellent pollinators.", src: ["uaf-hga38"] },
						{ id: "scapple-ak", name: "Southcentral apples (Parkland, Norkent, Yellow Transparent, Mantet or Chinese Golden Early)", group: "Apples", kind: "apple", needs: "apple", detail: "Southcentral picks. Chinese Golden Early ripens late August; Yellow Transparent is highly self-fertile.", pollination: "Plant two or more varieties; white-blossomed crabapples are excellent pollinators.", src: ["uaf-hga38", "uaf-hga31"] },
						{ id: "crab-ak", name: "Crabapple (Quality or Jacques)", group: "Apples", kind: "apple", detail: "Recommended crabapples for Southcentral. White-blossomed crabapples are excellent pollinators for apples.", src: ["uaf-hga31", "uaf-hga38"] },
						{ id: "cherry-ak", name: "Tart cherry (North Star Dwarf, Meteor or Montmorency)", group: "Cherries", detail: "Montmorency is hardy to zone 4, possibly 3. No sweet cherry is hardy in Southcentral.", pollination: "Self-fertile.", src: ["uaf-hga38"] },
						{ id: "plum-ak", name: "Manchurian plum", group: "Plums", detail: "The only plum proven hardy in Southcentral. Hybrid plums such as Toka, Pembina and Underwood are experimental there.", src: ["uaf-hga38"] },
						{ id: "mtroyal-ak", name: "Mount Royal plum", group: "Plums", detail: "Has ripened fruit in Juneau.", pollination: "Self-fertile.", src: ["uaf-hga38"] },
						{ id: "apricot-ak", name: "Manchurian apricot", group: "Other", detail: "Moongold and Sungold apricots are experimental.", pollination: "Self-fertile.", src: ["uaf-hga38"] },
						{ id: "pear-ak", name: "Ussurian pear", group: "Pears", detail: "The only reliably hardy pear; the fruit is small and very sour. Other pears are experimental.", src: ["uaf-hga38"] }
					]
				},
				mid: {
					rec: ["raspberry-ak", "currant-ak", "gooseberry-ak"],
					options: [
						{ id: "raspberry-ak", name: "Raspberry (Latham, Boyne, Festival or Kiska)", group: "Canes", detail: "Southcentral picks; Kiska is very hardy.", src: ["uaf-hga31"] },
						{ id: "currant-ak", name: "Currant (Red Lake, Holland Long Bunch or Swedish Black)", group: "Shrubs", detail: "Southcentral picks.", src: ["uaf-hga31"] },
						{ id: "gooseberry-ak", name: "Pixwell gooseberry", group: "Shrubs", detail: "Southcentral pick.", src: ["uaf-hga31"] }
					]
				},
				ground: {
					rec: ["strawberry-ak", "potato-ak", "kale-ak"],
					options: [
						{ id: "strawberry-ak", name: "Strawberries (Matared, Susitna or Pioneer)", detail: "Matared and Susitna are hardy with winter mulch; Pioneer often survives without it.", src: ["uaf-hga31"] },
						{ id: "potato-ak", name: "Potato patch (Alaska Red, Yukon Gold or Alaska Frostless)", detail: "Seed up to 2 weeks before your last killing frost. Plants 25 to 35 cm (10 to 14\") apart, rows 76 cm (30\") apart.", src: ["uaf-hga31", "uaf-hga134"] },
						{ id: "kale-ak", name: "Kale", detail: "Nearly every variety does well in Southcentral.", src: ["uaf-hga31"] },
						{ id: "beachstraw-ak", name: "Beach strawberry", latin: "Fragaria chiloensis", detail: "Native; spring bloomer for pollinators.", src: ["usfws-pollinator"] }
					]
				},
				flowers: {
					rec: ["geranium-ak", "sweetvetch-ak", "fireweed-ak"],
					note: "Not for eating. These feed the bees that pollinate your fruit; native flowers in Southcentral supported more pollinator species than invasive ones. Don't buy bumble or mason bees online: none sold are native to Alaska, and they can't legally be imported.",
					noteSrc: ["uaf-hga501"],
					options: [
						{ id: "willow-ak", name: "Willow", latin: "Salix", group: "Shrubs", detail: "Native; early bloomer. Clark's mining bee, an early native bee, strongly prefers willows.", helps: ["pol"], src: ["uaf-hga501", "usfws-pollinator"] },
						{ id: "geranium-ak", name: "Woolly geranium", latin: "Geranium erianthum", group: "Flowers", detail: "Native; early bloomer.", helps: ["pol"], src: ["uaf-hga501", "usfws-pollinator"] },
						{ id: "jacobs-ak", name: "Tall Jacob's ladder", latin: "Polemonium acutiflorum", group: "Flowers", detail: "Native; summer bloomer.", helps: ["pol"], src: ["usfws-pollinator"] },
						{ id: "sweetvetch-ak", name: "Alpine sweetvetch", latin: "Hedysarum alpinum", group: "Flowers", detail: "Native; midsummer bloomer.", helps: ["pol"], src: ["uaf-hga501", "usfws-pollinator"] },
						{ id: "bluebells-ak", name: "Tall bluebells", latin: "Mertensia paniculata", group: "Flowers", detail: "Native; summer bloomer.", helps: ["pol"], src: ["usfws-pollinator"] },
						{ id: "fireweed-ak", name: "Fireweed", latin: "Chamerion angustifolium", group: "Flowers", detail: "Native; late bloomer.", helps: ["pol"], src: ["uaf-hga501", "usfws-pollinator"] },
						{ id: "goldenrod-ak", name: "Arctic goldenrod", latin: "Solidago multiradiata", group: "Flowers", detail: "Native; fall bloomer.", helps: ["pol"], src: ["usfws-pollinator"] },
						{ id: "yarrow-ak", name: "Yarrow", latin: "Achillea millefolium", group: "Flowers", detail: "Native; late bloomer.", helps: ["pol"], src: ["uaf-hga501", "usfws-pollinator"], caution: "UC rates yarrow as minor toxicity if eaten (class 2) and a skin irritant (class 4).", cautionSrc: ["ucanr-toxic-list"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool crops",
					rec: "cool-ak",
					recipes: [
						{ id: "cool-ak", name: "Peas, roots and greens", when: "Seed up to 2 weeks before your last killing frost. Broccoli goes out as a 4- to 6-week-old transplant.", plants: [
							{ plant: "Peas (Sugar Ann needs no trellis; Green Arrow or Sparkle)", count: "1 row", spacing: "5 cm (2\")" },
							{ plant: "Carrots (Nantes Coreless)", count: "1 row", spacing: "5 to 10 cm (2 to 4\")" },
							{ plant: "Leaf lettuce (Salad Bowl or Grand Rapids)", count: 4, spacing: "8 to 15 cm (3 to 6\")" },
							{ plant: "Spinach (Melody)", count: "1 row", spacing: "20 to 25 cm (8 to 10\")" },
							{ plant: "Broccoli (Packman)", count: 2, spacing: "45 to 60 cm (18 to 24\")", note: "Protect from root maggots and cutworms." },
							{ plant: "Kale", count: 2, spacing: "25 cm (10\")" }
						], src: ["uaf-hga134", "uaf-hga31"] }
					]
				},
				b: {
					label: "Bed B: warm crops under plastic",
					rec: "tunnel-ak",
					recipes: [
						{ id: "tunnel-ak", name: "Tunnel tomatoes, zucchini and beans", when: "Set out after your last killing frost under a high or low plastic tunnel, through clear plastic mulch. Start tomatoes indoors 6 weeks ahead and squash 3 weeks ahead.", warnSrc: ["uaf-hga31"], plants: [
							{ plant: "Tomato (Early Girl or Vendor)", count: 2, spacing: "60 to 90 cm (24 to 36\")", note: "North edge." },
							{ plant: "Zucchini (Elite or Black Jack)", count: 1, spacing: "76 cm (30\")" },
							{ plant: "Bush beans (Contender or Provider)", count: "1 row", spacing: "15 to 20 cm (6 to 8\")" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], warn: "Unprotected, beans and tomatoes struggle in Southcentral.", src: ["uaf-hga134", "uaf-hga31", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Moose", what: "Browse and break fruit trees.", do: ["Cage each tree with 2x2 boards and chicken wire, or fence an orchard 2.4 m (8 ft) high.", "Keep it up from late summer to early spring."], src: ["uaf-hga38"] },
				{ pest: "Sunscald", what: "Winter sun damages young trunks, October to early May.", do: ["Wrap young trunks for at least 3 winters.", "Or paint them with white interior latex paint mixed 1:1 with water; not exterior paint."], src: ["uaf-hga38"] },
				{ pest: "Root maggots", what: "Attack turnips, radishes, cabbage, cauliflower, broccoli, Brussels sprouts and rutabagas from late May through the summer.", do: ["If you have room, split the garden in two and alternate sides each year.", "Ask your local UAF Extension office for the current control."], src: ["uaf-hga134"] },
				{ pest: "Cutworms", what: "One of Alaska's two common garden insects; most damage is late May to mid-June.", do: ["Protect cabbage and broccoli; ask your local UAF Extension office for the current control."], src: ["uaf-hga134"] },
				{ pest: "Slugs", what: "A problem in coastal areas.", do: ["Ask your local UAF Extension office for the current control."], src: ["uaf-hga134"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		goldenhorseshoe: {
			name: "Southern Ontario: Toronto, Niagara and the southwest",
			country: "CA",
			zones: "Canadian 6b to 7b",
			where: "Ontario south of the P postal codes at Canadian zone 6b and warmer: Toronto, Mississauga, Brampton, Vaughan, Markham, Oakville, Burlington, Hamilton, St. Catharines, Niagara Falls, Oshawa, Brantford, London, Sarnia, Chatham-Kent, Leamington, Windsor",
			summary: "Canada's zones weigh several climate measures, not just the coldest night, so they don't match USDA zones number for number. Stone fruit (peach, sweet cherry, plum) does best in the warmest spots: winter lows below about −25 °C (−13 °F) can kill it, and spring frost can kill its early blossom. Apples and pears take a wider range, but lows below −30 °C (−22 °F) can harm them. Ask a garden centre that sells home fruit trees what suits your area.",
			src: ["nrcan-phz", "omafra-homefruit"],
			places: [
				{ place: "Toronto, Mississauga, Oakville, Burlington, Hamilton", zone: "7a" },
				{ place: "St. Catharines, Niagara Falls, Niagara-on-the-Lake, Grimsby, Lincoln, Fort Erie", zone: "7a" },
				{ place: "Brampton, Vaughan, Markham, Richmond Hill, Milton", zone: "6b" },
				{ place: "Pickering, Ajax, Whitby, Oshawa", zone: "6b" },
				{ place: "Windsor", zone: "7b" },
				{ place: "Chatham-Kent, Leamington, Kingsville, Amherstburg", zone: "7a" },
				{ place: "London, Sarnia, Brantford, St. Thomas", zone: "6b" }
			],
			placesSrc: ["nrcan-municipality"],
			frost: [
				{ zone: "A (Essex, parts of Kent)", last: "April 25 (first fall frost October 20)", days: "170 to 190" },
				{ zone: "B", last: "April 30 (first fall frost October 13)", days: "160 to 170" },
				{ zone: "C", last: "May 3 (first fall frost October 8)", days: "150 to 170" },
				{ zone: "D", last: "May 11 (first fall frost October 1)", days: "130 to 165" },
				{ zone: "E", last: "May 17 (first fall frost September 26)", days: "125 to 145" }
			],
			frostSrc: ["omafra-vegzones"],
			frostHead: "Ontario climate zone",
			frostNote: "Ontario's climate zones (letters, from frost-free days) are a different map from hardiness zones: find your letter on Figure 1 of the OMAFA page. There's no frost after these dates one year in two; the risk is still 25% a week later and 10% two weeks later.",
			timing: "Count from your zone's last frost. OMAFA's first field dates (for farms) in zone C: asparagus, broccoli, cabbage, lettuce, onions, radishes, peas, spinach, parsnips and early potatoes April 15 to 25; beets, carrots, cauliflower and celery April 25 to May 10; snap beans, sweet corn and tomatoes May 15 to 25; cucumbers, peppers, eggplant, squash, pumpkins and melons May 25 to June 5. The same table has the dates for zones A and E. Hardier crops usually take no damage until it drops below −2 °C (28 °F).",
			timingSrc: ["omafra-vegzones"],
			tiers: {
				trees: {
					rec: ["liberty-gh", "goldrus-gh", "macfree-gh", "montmorency-gh"],
					note: "Plant in spring, early April to early May, in full sun, away from wet spots, windy corners and places snow piles up. Apple rootstocks set the size: M.9 about 25% of a full tree, M.26 about 35%, MM106 about 50 to 60%; set dwarf trees with 2 to 3 cm (1\") of rootstock above the soil. M.9 and M.26 are both susceptible to fire blight. No dwarfing rootstock is commercially acceptable for plum, peach or apricot.",
					noteSrc: ["omafra-homefruit", "omafra-fireblight"],
					options: [
						{ id: "liberty-gh", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-homefruit"] },
						{ id: "goldrus-gh", name: "Goldrus apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-homefruit"] },
						{ id: "macfree-gh", name: "MacFree apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-homefruit"] },
						{ id: "classic-gh", name: "McIntosh, Spartan, Empire or Cortland apple", group: "Apples", kind: "apple", needs: "apple", detail: "On OMAFA's home garden list.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-homefruit"] },
						{ id: "spy-gh", name: "Northern Spy, Golden Russet or Idared apple", group: "Apples", kind: "apple", needs: "apple", detail: "On OMAFA's home garden list. Crispin (Mutsu), also on the list, can't pollinate anything, so it needs two other apples that pollinate each other.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-homefruit"] },
						{ id: "crab-gh", name: "Crabapple", group: "Apples", kind: "apple", detail: "Can pollinate your apples.", src: ["omafra-homefruit"] },
						{ id: "montmorency-gh", name: "Montmorency tart cherry", group: "Cherries", detail: "On OMAFA's home garden list. Wants well-drained ground, best a sandy loam.", pollination: "Self-fruitful. Tart cherry pollen doesn't work for sweet cherries.", src: ["omafra-homefruit"] },
						{ id: "stella-gh", name: "Stella sweet cherry", group: "Cherries", detail: "Sweet cherries are stone fruit: lows below about −25 °C (−13 °F) can kill them. Wants well-drained ground.", pollination: "Self-fruitful (so are Tehranivee and Vandalay); most other sweet cherries need a partner.", src: ["omafra-homefruit"] },
						{ id: "pearbart-gh", name: "Bartlett or Clapp pear", group: "Pears", kind: "pear", needs: "pear", detail: "On OMAFA's home garden list. Pears get fire blight; OMAFA says to choose less susceptible kinds.", pollination: "Plant two or three pear varieties; pears don't cross with plums or cherries.", src: ["omafra-homefruit", "omafra-fireblight"] },
						{ id: "pearflem-gh", name: "Flemish Beauty or Harrow Crisp pear", group: "Pears", kind: "pear", needs: "pear", detail: "On OMAFA's home garden list. Pears get fire blight; OMAFA says to choose less susceptible kinds.", pollination: "Plant two or three pear varieties; pears don't cross with plums or cherries.", src: ["omafra-homefruit", "omafra-fireblight"] },
						{ id: "eplum1-gh", name: "Stanley or Vanette plum (European)", group: "Plums", kind: "eplum", needs: "eplum", detail: "On OMAFA's home garden list. Stone fruit: lows below about −25 °C (−13 °F) can kill it.", pollination: "Three European plum varieties generally ensure good pollination; Japanese plum pollen doesn't work for them.", src: ["omafra-homefruit"] },
						{ id: "eplum2-gh", name: "Valor, Victory or Damson plum (European)", group: "Plums", kind: "eplum", needs: "eplum", detail: "On OMAFA's home garden list.", pollination: "Three European plum varieties generally ensure good pollination; Japanese plum pollen doesn't work for them.", src: ["omafra-homefruit"] },
						{ id: "jplum1-gh", name: "Shiro or Burbank plum (Japanese)", group: "Plums", kind: "jplum", needs: "jplum", detail: "On OMAFA's home garden list.", pollination: "Burbank and Shiro pollinate each other and Early Golden.", src: ["omafra-homefruit"] },
						{ id: "jplum2-gh", name: "Pipestone or Toka plum (Japanese)", group: "Plums", kind: "jplum", needs: "jplum", detail: "OMAFA notes both for superior winter hardiness.", pollination: "Japanese plums need a second Japanese plum blooming at the same time.", src: ["omafra-homefruit"] },
						{ id: "peach-gh", name: "Harrow Diamond, Redhaven or Harcrest peach", group: "Peaches", detail: "OMAFA says peaches suit only Ontario's mildest climates. All three are noted as winter hardy; Harrow Diamond needs early, thorough thinning, and Redhaven's heavy crops need thinning too. Wants well-drained ground, best a sandy loam.", pollination: "Self-fruitful.", src: ["omafra-peach", "omafra-homefruit"] },
						{ id: "apricot-gh", name: "Harojoy or Haroblush apricot", group: "Other", detail: "Both hardier than Veecot and canker tolerant; Harojoy is very tolerant of bacterial spot and brown rot. Apricots are very sensitive to spring frost, so OMAFA doesn't recommend them for general planting even in Niagara.", pollination: "Self-fruitful (Vivagold is the exception).", src: ["omafra-apricot"] }
					]
				},
				mid: {
					rec: ["blueberry-gh", "raspberry-fall-gh", "currant-gh"],
					options: [
						{ id: "blueberry-gh", name: "Highbush blueberries (Bluecrop, Duke, Patriot, Blueray or Jersey)", group: "Shrubs", detail: "On Ontario's berry variety list.", src: ["omafra-berryvar"] },
						{ id: "raspberry-fall-gh", name: "Fall raspberries (Autumn Britten or Polana)", group: "Canes", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "raspberry-gh", name: "Boyne summer raspberry", group: "Canes", detail: "Rated for limited or regional planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "blackraspberry-gh", name: "Jewel black raspberry", group: "Canes", detail: "Rated for limited or regional planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "blackberry-gh", name: "Chester Thornless blackberry", group: "Canes", detail: "On Ontario's berry variety list.", src: ["omafra-berryvar"] },
						{ id: "currant-gh", name: "Red Lake red currant", group: "Shrubs", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "blackcurrant-gh", name: "Black currant (Ben Sarek, Ben Alder or Titania)", group: "Shrubs", detail: "Rated for limited or regional planting in Ontario.", src: ["omafra-berryvar"] }
					]
				},
				ground: {
					rec: ["strawberry-gh", "strawberry-dn-gh", "geranium-gh"],
					options: [
						{ id: "strawberry-gh", name: "June-bearing strawberries (Annapolis or Jewel)", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "strawberry-dn-gh", name: "Seascape day-neutral strawberry", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "cranberry-gh", name: "Cranberry", latin: "Vaccinium macrocarpon", detail: "Native; white to pink flowers April to June for bees, and a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "geranium-gh", name: "Wild geranium", latin: "Geranium maculatum", detail: "Native; purple to pink flowers April to June for butterflies and bees, and a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] }
					]
				},
				flowers: {
					rec: ["alexanders-gh", "bergamot-gh", "neaster-gh"],
					note: "Not for eating. These feed the bees that pollinate your fruit. All are from Pollinator Partnership Canada's guide for the Lake Erie Lowlands, which takes in the GTA, the Golden Horseshoe, Niagara, London, Sarnia and Windsor; milkweed is the monarch's host plant.",
					noteSrc: ["p2-lakeerie"],
					options: [
						{ id: "spicebush-gh", name: "Northern spicebush", latin: "Lindera benzoin", group: "Shrubs", detail: "Early bloomer, March to May; bees and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "chokeberry-gh", name: "Black chokeberry", latin: "Aronia melanocarpa", group: "Shrubs", detail: "White flowers May to June for bees, beetles and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "ninebark-gh", name: "Eastern ninebark", latin: "Physocarpus opulifolius", group: "Shrubs", detail: "White flowers May to June for bees, butterflies and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "alexanders-gh", name: "Golden Alexanders", latin: "Zizia aurea", group: "Flowers", detail: "Yellow, May to July; flies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "bergamot-gh", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "Lavender pink, July to September; butterflies, hummingbirds, bees and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "blackeyed-gh", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "Yellow, June to September; bees, butterflies, beetles and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-lakeerie"] },
						{ id: "goldenrod-gh", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "Yellow, July to October; butterflies and bees.", helps: ["pol"], src: ["p2-lakeerie"] },
						{ id: "neaster-gh", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "Purple, September to October; bees, butterflies and flies.", helps: ["pol"], src: ["p2-lakeerie"] },
						{ id: "swampmilkweed-gh", name: "Swamp milkweed", latin: "Asclepias incarnata", group: "Flowers", detail: "Purple to pink, June to August; butterflies and bees; monarch host.", helps: ["lh", "pol"], src: ["p2-lakeerie"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "butterflyweed-gh", name: "Butterfly weed", latin: "Asclepias tuberosa", group: "Flowers", detail: "Yellow to orange, June to September; hummingbirds, butterflies and bees; monarch host.", helps: ["lh", "pol"], src: ["p2-lakeerie"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-gh",
					recipes: [
						{ id: "spring-gh", name: "Peas, greens, onions and brassicas", when: "Zone C: April 15 to 25 for peas, spinach, lettuce, onions, radishes, broccoli and cabbage; beets and carrots April 25 to May 10. Zone A runs earlier and zone E later; OMAFA's table has both.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Onions", count: "1 row" },
							{ plant: "Broccoli", count: 2 },
							{ plant: "Cabbage", count: 2 },
							{ plant: "Beets or carrots", count: "1 row" }
						], src: ["omafra-vegzones"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-gh",
					recipes: [
						{ id: "summer-gh", name: "Tomatoes, peppers and beans", when: "Zone C: snap beans and tomatoes May 15 to 25; peppers May 25 to June 5.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Snap beans", count: "1 row" },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["omafra-vegzones", "umn-companion"] },
						{ id: "squash-gh", name: "Squash, cucumbers and corn", when: "Zone C: sweet corn May 15 to 25; cucumbers and squash May 25 to June 5.", plants: [
							{ plant: "Sweet corn", count: "2 rows", note: "North half, as a block." },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Cucumber", count: 1, note: "On a trellis at one end." }
						], src: ["omafra-vegzones"] }
					]
				}
			},
			pests: [
				{ pest: "Spotted wing drosophila", what: "An invasive vinegar fly that lays its eggs in healthy, ripening fruit, not just overripe fruit; it can do serious damage to cherries and most berries.", do: ["Pick often and get rid of fruit you won't use.", "Check a handful of ripe fruit in salt water: larvae inside float out."], src: ["omafra-swd", "omafra-swd-monitor", "omafra-swd-baggie"] },
				{ pest: "Fire blight", what: "A bacterial disease of pears and apples that also infects quince, crabapple, hawthorn, cotoneaster, mountain ash and firethorn. Every apple variety can get it.", do: ["Cut infected limbs about 30 cm (12\") past the visible damage, into wood two years old or older.", "Clean your pruners between cuts while blight is present.", "Prune out cankers while the tree is dormant, and snap off water sprouts in June.", "Go easy on nitrogen."], src: ["omafra-fireblight"] },
				{ pest: "Apple maggot", what: "Flies move into apple trees from early July through harvest, peaking in August. Egg stings look like pinpricks that darken and dimple; the larvae tunnel and rot the fruit.", do: ["Hang red sphere traps by mid to late June to see when the females arrive.", "Get rid of culled and fallen fruit (destroy or bury it).", "Remove hawthorn and wild apples within 100 m (330 ft) where you can.", "Apples kept below 5 °C (41 °F) for eight weeks: any larvae inside die."], src: ["omafra-applemaggot"] },
				{ pest: "Mice", what: "OMAFA lists rodents among fruit tree pests; the answer is a trunk guard.", do: ["Wrap the trunk in 6 mm (1/4\") galvanized mesh from 5 to 8 cm (2 to 3\") below ground to at least 30 cm (12\") above.", "Check the guard several times a year."], src: ["omafra-homefruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "Nasturtium by squash", effect: "Draws squash bugs off the squash.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		ontariocentral: {
			name: "Central and Eastern Ontario",
			country: "CA",
			zones: "Canadian 4b to 6a",
			where: "Ontario south of the P postal codes and colder than Canadian zone 6b: Ottawa, Kingston, Belleville, Peterborough, Barrie, Orillia, Owen Sound, Kitchener, Waterloo, Guelph, Stratford",
			summary: "Colder winters than the lakeshore. Apples and pears take lows to about −30 °C (−22 °F); stone fruit (sweet cherry, plum, peach) can die below about −25 °C (−13 °F), and spring frost kills early blossom. McIntosh and Honeycrisp prefer cooler growing areas. Ask a garden centre that sells home fruit trees what suits your spot.",
			src: ["omafra-homefruit", "omafra-neworchard"],
			places: [
				{ place: "Ottawa", zone: "5a" },
				{ place: "Kingston, Belleville, Quinte West", zone: "6a" },
				{ place: "Kitchener, Waterloo, Guelph, Cambridge, Stratford", zone: "6a" },
				{ place: "Peterborough, Barrie, Cornwall", zone: "5b" },
				{ place: "Petawawa", zone: "4b" }
			],
			placesSrc: ["nrcan-municipality"],
			frost: [
				{ zone: "C", last: "May 3 (first fall frost October 8)", days: "150 to 170" },
				{ zone: "D", last: "May 11 (first fall frost October 1)", days: "130 to 165" },
				{ zone: "E", last: "May 17 (first fall frost September 26)", days: "125 to 145" },
				{ zone: "F", last: "May 24 (first fall frost September 22)", days: "115 to 125" }
			],
			frostSrc: ["omafra-vegzones"],
			frostHead: "Ontario climate zone",
			frostNote: "Ontario's climate zones (letters, from frost-free days) are a different map from hardiness zones: find your letter on Figure 1 of the OMAFA page. There's no frost after these dates one year in two; the risk is still 25% a week later and 10% two weeks later.",
			timing: "Count from your zone's last frost. OMAFA's first field dates (for farms) in zone E: asparagus, broccoli, cabbage, lettuce, onions, radishes, peas, spinach, parsnips and early potatoes April 25 to May 10; beets, carrots, cauliflower and celery May 5 to 15; snap beans, sweet corn and tomatoes May 25 to June 5; cucumbers, peppers, eggplant, squash, pumpkins and melons June 5 to 15. Zone C runs earlier. Hardier crops usually take no damage until it drops below −2 °C (28 °F).",
			timingSrc: ["omafra-vegzones"],
			tiers: {
				trees: {
					rec: ["belmac-onc", "liberty-onc", "montmorency-onc"],
					note: "Plant in spring, early April to early May, in full sun, away from wet spots, windy corners and places snow piles up. In colder areas, mulch dwarfing apple rootstocks for winter. Apple rootstocks set the size: M.9 about 25% of a full tree, M.26 about 35%, MM106 about 50 to 60%; M.9 and M.26 are susceptible to fire blight.",
					noteSrc: ["omafra-homefruit", "omafra-fireblight"],
					options: [
						{ id: "belmac-onc", name: "Belmac apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant and cold hardy; dessert apple, harvest late September.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "liberty-onc", name: "Liberty apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; dessert apple, harvest late September.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "easygro-onc", name: "Nova Easygro apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; noted for home gardens; harvest late September.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "mcintosh-onc", name: "McIntosh or Honeycrisp apple", group: "Apples", kind: "apple", needs: "apple", detail: "Both prefer cooler growing areas.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-neworchard", "omafra-homefruit"] },
						{ id: "classic-onc", name: "Spartan, Cortland or Empire apple", group: "Apples", kind: "apple", needs: "apple", detail: "On OMAFA's home garden list.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-homefruit"] },
						{ id: "crab-onc", name: "Crabapple", group: "Apples", kind: "apple", detail: "Can pollinate your apples.", src: ["omafra-homefruit"] },
						{ id: "montmorency-onc", name: "Montmorency tart cherry", group: "Cherries", detail: "On OMAFA's home garden list. Wants well-drained ground, best a sandy loam.", pollination: "Self-fruitful.", src: ["omafra-homefruit"] },
						{ id: "pearbart-onc", name: "Bartlett or Clapp pear", group: "Pears", kind: "pear", needs: "pear", detail: "On OMAFA's home garden list; pears take lows to about −30 °C (−22 °F).", pollination: "Plant two or three pear varieties.", src: ["omafra-homefruit"] },
						{ id: "pearflem-onc", name: "Flemish Beauty or Harrow Crisp pear", group: "Pears", kind: "pear", needs: "pear", detail: "On OMAFA's home garden list.", pollination: "Plant two or three pear varieties.", src: ["omafra-homefruit"] },
						{ id: "eplum1-onc", name: "Stanley or Vanette plum (European)", group: "Plums", kind: "eplum", needs: "eplum", detail: "Stone fruit: lows below about −25 °C (−13 °F) can kill it, so give it your warmest, most sheltered spot.", pollination: "Three European plum varieties generally ensure good pollination.", src: ["omafra-homefruit"] },
						{ id: "eplum2-onc", name: "Valor, Victory or Damson plum (European)", group: "Plums", kind: "eplum", needs: "eplum", detail: "On OMAFA's home garden list; same cold limit as other stone fruit.", pollination: "Three European plum varieties generally ensure good pollination.", src: ["omafra-homefruit"] }
					]
				},
				mid: {
					rec: ["raspberry-fall-onc", "currant-onc", "blueberry-onc"],
					options: [
						{ id: "blueberry-onc", name: "Highbush blueberries (Bluecrop, Duke, Patriot, Blueray or Jersey)", group: "Shrubs", detail: "On Ontario's berry variety list.", src: ["omafra-berryvar"] },
						{ id: "raspberry-fall-onc", name: "Fall raspberries (Autumn Britten or Polana)", group: "Canes", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "raspberry-onc", name: "Boyne summer raspberry", group: "Canes", detail: "Rated for limited or regional planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "currant-onc", name: "Red Lake red currant", group: "Shrubs", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "blackcurrant-onc", name: "Black currant (Ben Sarek, Ben Alder or Titania)", group: "Shrubs", detail: "Rated for limited or regional planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "elder-onc", name: "Common elderberry", latin: "Sambucus canadensis", group: "Shrubs", detail: "Native; white flowers June to July for bees, beetles and flies; a host plant. See the medicine card for the ⚠.", helps: ["pol", "lh"], src: ["p2-manitoulin"] }
					]
				},
				ground: {
					rec: ["strawberry-onc", "strawberry-dn-onc", "geranium-onc"],
					options: [
						{ id: "strawberry-onc", name: "June-bearing strawberries (Annapolis or Jewel)", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "strawberry-dn-onc", name: "Seascape day-neutral strawberry", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "geranium-onc", name: "Wild geranium", latin: "Geranium maculatum", detail: "Native; purple to pink flowers April to June for butterflies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] },
						{ id: "kinnikinnick-onc", name: "Kinnikinnick", latin: "Arctostaphylos uva-ursi", detail: "Native low shrub; flowers May to July for hummingbirds and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] }
					]
				},
				flowers: {
					rec: ["alexanders-onc", "bergamot-onc", "neaster-onc"],
					note: "Not for eating. These feed the bees that pollinate your fruit. All are from Pollinator Partnership Canada's Manitoulin–Lake Simcoe guide (Barrie, Kitchener, Waterloo, Guelph, Stratford, Peterborough, Owen Sound, the Kawarthas, Kingston and Belleville).",
					noteSrc: ["p2-manitoulin"],
					options: [
						{ id: "njtea-onc", name: "New Jersey tea", latin: "Ceanothus americanus", group: "Shrubs", detail: "June to August; bees, flies, beetles and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] },
						{ id: "ninebark-onc", name: "Eastern ninebark", latin: "Physocarpus opulifolius", group: "Shrubs", detail: "May to June; bees, butterflies and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] },
						{ id: "alexanders-onc", name: "Golden Alexanders", latin: "Zizia aurea", group: "Flowers", detail: "May to July; flies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] },
						{ id: "bergamot-onc", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "July to September; butterflies, hummingbirds, bees and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] },
						{ id: "blackeyed-onc", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "June to September; bees, butterflies, beetles and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-manitoulin"] },
						{ id: "goldenrod-onc", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "July to October; butterflies and bees.", helps: ["pol"], src: ["p2-manitoulin"] },
						{ id: "neaster-onc", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "September to October; bees, butterflies and flies.", helps: ["pol"], src: ["p2-manitoulin"] },
						{ id: "swampmilkweed-onc", name: "Swamp milkweed", latin: "Asclepias incarnata", group: "Flowers", detail: "June to August; butterflies and bees; a host plant.", helps: ["lh", "pol"], src: ["p2-manitoulin"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-onc",
					recipes: [
						{ id: "spring-onc", name: "Peas, greens, onions and brassicas", when: "Zone E: April 25 to May 10 for peas, spinach, lettuce, onions, radishes, broccoli and cabbage; beets and carrots May 5 to 15.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Onions", count: "1 row" },
							{ plant: "Broccoli", count: 2 },
							{ plant: "Cabbage", count: 2 },
							{ plant: "Beets or carrots", count: "1 row" }
						], src: ["omafra-vegzones"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-onc",
					recipes: [
						{ id: "summer-onc", name: "Tomatoes, beans and squash", when: "Zone E: snap beans and tomatoes May 25 to June 5; squash and cucumbers June 5 to 15.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Snap beans", count: "1 row" },
							{ plant: "Summer squash", count: 1 },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["omafra-vegzones", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Apple scab", what: "The disease scab-resistant apples were bred for: OMAFA's \"R\" rating means no scab control is needed. Resistance to black rot, sooty blotch, fly speck and quince rust wasn't bred for, so those may still need attention.", do: ["Plant scab-resistant apples (Belmac, Liberty, Nova Easygro).", "Try a few trees before planting many: growing conditions vary widely across Ontario."], src: ["omafra-disease-apples"] },
				{ pest: "Spotted wing drosophila", what: "An invasive vinegar fly found in all of Ontario's fruit-growing regions; it lays its eggs in healthy, ripening fruit and can do serious damage to cherries and most berries.", do: ["Pick often and get rid of fruit you won't use.", "Check a handful of ripe fruit in salt water: larvae inside float out."], src: ["omafra-swd", "omafra-swd-monitor", "omafra-swd-baggie"] },
				{ pest: "Apple maggot", what: "Flies move into apple trees from early July through harvest, peaking in August. Egg stings look like pinpricks that darken and dimple.", do: ["Hang red sphere traps by mid to late June to see when the females arrive.", "Get rid of culled and fallen fruit (destroy or bury it).", "Remove hawthorn and wild apples within 100 m (330 ft) where you can."], src: ["omafra-applemaggot"] },
				{ pest: "Mice", what: "OMAFA lists rodents among fruit tree pests; the answer is a trunk guard.", do: ["Wrap the trunk in 6 mm (1/4\") galvanized mesh from 5 to 8 cm (2 to 3\") below ground to at least 30 cm (12\") above.", "Check the guard several times a year."], src: ["omafra-homefruit"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] },
				{ pair: "A few extra brassicas at the bed end", effect: "Trap crop that pulls flea beetles off the main brassicas.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: [
				{ id: "elder", grow: "Common elderberry (Sambucus canadensis) is native here; it's in the mid cover.", src: ["p2-manitoulin"], from: ["elder-onc"] }
			]
		},
		ontarionorth: {
			name: "Northern Ontario",
			country: "CA",
			zones: "Canadian 2a to 5b",
			where: "Ontario's P postal codes: Sudbury, North Bay, Sault Ste. Marie, Timmins, Thunder Bay, Kenora, and Muskoka and Parry Sound (Huntsville, Bracebridge, Gravenhurst)",
			summary: "Long, cold winters and a short season. Apples and pears take lows to about −30 °C (−22 °F), and McIntosh prefers cooler areas; tender stone fruit is out. Shrub fruit bred for cold carries the load: haskap is rated for Canadian zones 1 to 4, and the U of S dwarf sour cherries are grown as shrubs because tree forms are less hardy.",
			src: ["omafra-homefruit", "omafra-neworchard", "usask-haskap", "usask-sourcherry"],
			places: [
				{ place: "Sault Ste. Marie, Bracebridge, Gravenhurst", zone: "5a" },
				{ place: "North Bay, Huntsville, Elliot Lake, Espanola", zone: "4b" },
				{ place: "Thunder Bay, Kenora", zone: "3b" },
				{ place: "Kirkland Lake, Sioux Lookout", zone: "3a" },
				{ place: "Timmins", zone: "2b" },
				{ place: "Kapuskasing", zone: "2a" }
			],
			placesSrc: ["nrcan-municipality"],
			frost: [
				{ zone: "E", last: "May 17 (first fall frost September 26)", days: "125 to 145" },
				{ zone: "F", last: "May 24 (first fall frost September 22)", days: "115 to 125" },
				{ zone: "G", last: "May 27 (first fall frost September 17)", days: "100 to 115" },
				{ zone: "H", last: "June 3 (first fall frost September 16)", days: "100 to 110" },
				{ zone: "I", last: "June 7 (first fall frost September 9)", days: "90 to 100" }
			],
			frostSrc: ["omafra-vegzones"],
			frostHead: "Ontario climate zone",
			frostNote: "Ontario's climate zones (letters, from frost-free days) are a different map from hardiness zones: find your letter on Figure 1 of the OMAFA page. There's no frost after these dates one year in two; the risk is still 25% a week later and 10% two weeks later.",
			timing: "Count from your zone's last frost (table below). OMAFA's coldest planting column, zone E, puts the hardy crops (peas, spinach, lettuce, onions, radishes, broccoli, cabbage, early potatoes) at April 25 to May 10 and tomatoes and snap beans at May 25 to June 5; zones F to I have later frosts, so shift by the difference. Hardier crops usually take no damage until it drops below −2 °C (28 °F).",
			timingSrc: ["omafra-vegzones"],
			tiers: {
				trees: {
					rec: ["belmac-onn", "mcintosh-onn", "sourcherry-onn"],
					note: "Full sun, out of wet spots, windy corners and places snow piles up. Mulch dwarfing apple rootstocks for winter in colder areas.",
					noteSrc: ["omafra-homefruit"],
					options: [
						{ id: "belmac-onn", name: "Belmac apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant and cold hardy; harvest late September.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "mcintosh-onn", name: "McIntosh apple", group: "Apples", kind: "apple", needs: "apple", detail: "Prefers cooler growing areas.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-neworchard", "omafra-homefruit"] },
						{ id: "crab-onn", name: "Crabapple", group: "Apples", kind: "apple", detail: "Can pollinate your apples.", src: ["omafra-homefruit"] },
						{ id: "sourcherry-onn", name: "Dwarf sour cherry (Carmine Jewel, Juliet or Crimson Passion)", group: "Cherries", detail: "U of S shrub cherries about 1.75 to 2 m (6 to 7 ft) tall, ripening in August. Grow them as shrubs: tree forms are less cold hardy. Space 1.5 to 2 m (5 to 7 ft).", pollination: "Self-compatible: one plant sets fruit.", src: ["usask-sourcherry"] },
						{ id: "cutiepie-onn", name: "Cutie Pie dwarf sour cherry", group: "Cherries", detail: "About 1.2 m (4 ft), very compact and extremely hardy; suckers a lot, so good as a hedge.", pollination: "Self-compatible.", src: ["usask-sourcherry"] },
						{ id: "canadaplum-onn", name: "Canada plum", latin: "Prunus nigra", group: "Plums", detail: "Native tree or shrub; blooms March to May for bees.", helps: ["pol"], src: ["p2-algonquin"] },
						{ id: "pear-onn", name: "Flemish Beauty pear", group: "Pears", kind: "pear", needs: "pear", detail: "On OMAFA's home garden list; pears take lows to about −30 °C (−22 °F).", pollination: "Plant two or three pear varieties.", src: ["omafra-homefruit"] },
						{ id: "pear2-onn", name: "Clapp pear", group: "Pears", kind: "pear", needs: "pear", detail: "On OMAFA's home garden list.", pollination: "Plant two or three pear varieties.", src: ["omafra-homefruit"] }
					]
				},
				mid: {
					rec: ["haskap-onn", "saskatoon-onn", "currant-onn"],
					options: [
						{ id: "haskap-onn", name: "Haskap (two of Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4, no winter protection needed. The first shrub to bloom and the first fruit to ripen (late June to early July). 1.2 to 2 m (4 to 6.5 ft) tall; space at least 1 m (3 ft). Net before the berries colour: birds strip them.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "haskap2-onn", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first one; some nurseries sell matched pairs in one pot.", pollination: "Needs a different, compatible haskap blooming at the same time.", src: ["usask-haskap"] },
						{ id: "saskatoon-onn", name: "Saskatoon (Thiessen, Honeywood or Smoky)", group: "Shrubs", detail: "Ripens mid to late July; starts bearing in 3 to 5 years. Space 1 to 1.5 m (3 to 5 ft). Keep it at least 2 km from native junipers (juniper rust).", pollination: "Self-fruitful; bees give more fruit.", src: ["usask-saskatoon"] },
						{ id: "currant-onn", name: "Red Lake red currant", group: "Shrubs", detail: "Rated for general planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "raspberry-onn", name: "Boyne summer raspberry", group: "Canes", detail: "Rated for limited or regional planting in Ontario.", src: ["omafra-berryvar"] },
						{ id: "chokecherry-onn", name: "Chokecherry", latin: "Prunus virginiana", group: "Shrubs", detail: "Native; blooms in June for bees; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] }
					]
				},
				ground: {
					rec: ["strawberry-onn", "wildstraw-onn", "cranberry-onn"],
					options: [
						{ id: "strawberry-onn", name: "June-bearing strawberries (Annapolis or Jewel)", detail: "Rated for general planting in Ontario. Cover the patch with loose straw for winter.", src: ["omafra-berryvar", "usask-strawberry"] },
						{ id: "wildstraw-onn", name: "Wild strawberry", latin: "Fragaria virginiana", detail: "Native; blooms April to June for bees and flies.", helps: ["pol"], src: ["p2-algonquin"] },
						{ id: "cranberry-onn", name: "Cranberry", latin: "Vaccinium macrocarpon", detail: "Native; flowers April to June for bees; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] }
					]
				},
				flowers: {
					rec: ["fireweed-onn", "bergamot-onn", "neaster-onn"],
					note: "Not for eating. From Pollinator Partnership Canada's Algonquin–Lake Nipissing guide (Sault Ste. Marie, Sudbury, North Bay, Parry Sound, Muskoka, the Ottawa Valley). Thunder Bay and the northwest aren't in that ecoregion.",
					noteSrc: ["p2-algonquin"],
					options: [
						{ id: "chokeberry-onn", name: "Black chokeberry", latin: "Aronia melanocarpa", group: "Shrubs", detail: "May to June; bees, beetles and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] },
						{ id: "bushhoney-onn", name: "Northern bush honeysuckle", latin: "Diervilla lonicera", group: "Shrubs", detail: "June to July; bees and moths; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] },
						{ id: "fireweed-onn", name: "Fireweed", latin: "Chamerion angustifolium", group: "Flowers", detail: "July to September; hummingbirds, butterflies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] },
						{ id: "bergamot-onn", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "July to September; butterflies, hummingbirds, bees and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] },
						{ id: "blackeyed-onn", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "June to September; bees, butterflies, beetles and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-algonquin"] },
						{ id: "goldenrod-onn", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "July to October; butterflies and bees.", helps: ["pol"], src: ["p2-algonquin"] },
						{ id: "neaster-onn", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "September to October; bees, butterflies and flies.", helps: ["pol"], src: ["p2-algonquin"] },
						{ id: "swampmilkweed-onn", name: "Swamp milkweed", latin: "Asclepias incarnata", group: "Flowers", detail: "June to August; butterflies and bees; a host plant.", helps: ["lh", "pol"], src: ["p2-algonquin"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-onn",
					recipes: [
						{ id: "spring-onn", name: "Peas, greens, roots and brassicas", when: "Zone E: April 25 to May 10 for peas, spinach, lettuce, onions, radishes, broccoli and cabbage; beets and carrots May 5 to 15. Later in zones F to I.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Radishes", count: "1 row" },
							{ plant: "Cabbage", count: 2 },
							{ plant: "Beets or carrots", count: "1 row" }
						], src: ["omafra-vegzones"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-onn",
					recipes: [
						{ id: "summer-onn", name: "Potatoes, beans and tomatoes", when: "Early potatoes with the hardy crops; snap beans and tomatoes May 25 to June 5 in zone E, later in zones F to I.", plants: [
							{ plant: "Early potatoes", count: "1 row" },
							{ plant: "Snap beans", count: "1 row" },
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["omafra-vegzones", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Birds on haskaps and saskatoons", what: "Birds strongly favour haskaps and can strip a bush, unripe berries included.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\").", "Prop the net on poles and weigh the bottom edge down so birds can't get under."], src: ["usask-haskap", "usask-saskatoon"] },
				{ pest: "Rabbits, mice and sunscald", what: "Rabbit damage can girdle a young tree's trunk and kill it; guards also stop mice and winter sunscald.", do: ["Put spiral guards on in fall, before damage starts.", "Or paint the lower trunk with diluted white latex paint against sunscald."], src: ["usask-apples"] },
				{ pest: "Spotted wing drosophila", what: "Found in all of Ontario's fruit-growing regions; lays eggs in healthy, ripening berries and cherries.", do: ["Pick often and get rid of fruit you won't use.", "Check a handful of ripe fruit in salt water: larvae inside float out."], src: ["omafra-swd", "omafra-swd-monitor", "omafra-swd-baggie"] },
				{ pest: "Apple maggot", what: "Flies move into apple trees from early July through harvest.", do: ["Get rid of culled and fallen fruit (destroy or bury it).", "Hang red sphere traps by mid to late June."], src: ["omafra-applemaggot"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		quebecsouth: {
			name: "Southern Quebec",
			country: "CA",
			zones: "Canadian 4b to 5b",
			where: "Quebec at Canadian zone 4b and up: Montréal, Laval, Longueuil, Gatineau, Québec City, Lévis, Trois-Rivières, Sherbrooke, Saint-Hyacinthe, Granby, Drummondville, Rimouski, Rivière-du-Loup",
			summary: "Quebec's urban farming guide: the warmer south is better for pears and European cherries, and the higher the zone, the wider the choice. McIntosh is Quebec's most-grown apple (more than a third of the crop), then Spartan, Cortland and Empire. Quebec's crop-protection law asks owners to control harmful organisms on their trees and not spread them to commercial crops.",
			src: ["qc-fruittrees", "qc-apples"],
			places: [
				{ place: "Montréal, Laval, Longueuil, Saint-Jean-sur-Richelieu, Saint-Hyacinthe, Granby", zone: "5b" },
				{ place: "Québec City, Lévis, Trois-Rivières, Sherbrooke, Gatineau, Drummondville, Saint-Jérôme, Joliette", zone: "5a" },
				{ place: "Rimouski, Rivière-du-Loup, Victoriaville, Thetford Mines, Shawinigan, La Malbaie", zone: "4b" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "Espace pour la vie's calendar for the Montréal area: onions, leeks, parsley and potatoes go out in early May; peas, spinach, carrots, beets and turnips are sown outdoors in mid-May; broccoli and cabbage (started indoors mid-April) go out in May; beans are sown from late May to late June; tomatoes (started late March to mid-April), peppers and eggplant go out in early June. Shift the dates later in colder zones. Quebec's guide: start tomatoes, peppers, ground cherries and eggplant indoors; sow root crops, peas, corn and lettuce straight into the garden; buy cold-tolerant transplants (lettuce, cabbage, kale) first and heat-lovers (tomatoes, peppers, squash) on a second trip.",
			timingSrc: ["epv-semis", "qc-veg"],
			tiers: {
				trees: {
					rec: ["mcintosh-qcs", "spartan-qcs", "sourcherry-qcs"],
					note: "Most fruit trees need plenty of sun and well-drained soil; partial shade means smaller crops and more disease. Stake a new tree for two years (dwarfs for good). Guard the trunk base from rodents as high as the winter snow. Expect first fruit in 3 to 5 years; pick off earlier fruit so the tree builds roots.",
					noteSrc: ["qc-fruittrees"],
					options: [
						{ id: "mcintosh-qcs", name: "McIntosh apple", group: "Apples", kind: "apple", needs: "apple", detail: "Quebec's most-grown apple: more than a third of the province's crop.", pollination: "Needs a different apple variety nearby; or buy a tree grafted with two compatible varieties.", src: ["qc-apples", "qc-fruittrees"] },
						{ id: "spartan-qcs", name: "Spartan apple", group: "Apples", kind: "apple", needs: "apple", detail: "Quebec's second most-grown apple.", pollination: "Needs a different apple variety nearby; or buy a tree grafted with two compatible varieties.", src: ["qc-apples", "qc-fruittrees"] },
						{ id: "cortland-qcs", name: "Cortland apple", group: "Apples", kind: "apple", needs: "apple", detail: "Third among Quebec's apples.", pollination: "Needs a different apple variety nearby; or buy a tree grafted with two compatible varieties.", src: ["qc-apples", "qc-fruittrees"] },
						{ id: "empire-qcs", name: "Empire apple", group: "Apples", kind: "apple", needs: "apple", detail: "Fourth among Quebec's apples.", pollination: "Needs a different apple variety nearby; or buy a tree grafted with two compatible varieties.", src: ["qc-apples", "qc-fruittrees"] },
						{ id: "primevere-qcs", name: "Primevère apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; bred at Agriculture and Agri-Food Canada in Saint-Jean, Quebec (1997).", pollination: "Needs a different apple variety nearby; or buy a tree grafted with two compatible varieties.", src: ["omafra-disease-apples", "qc-fruittrees"] },
						{ id: "pear-qcs", name: "Pear", group: "Pears", kind: "pear", needs: "pear", detail: "Quebec's guide puts pears in the warmer southern zones.", pollination: "Many need a different tree of the same species nearby; some cultivars are self-fertile.", src: ["qc-fruittrees"] },
						{ id: "sourcherry-qcs", name: "Dwarf sour cherry (Carmine Jewel, Juliet or Crimson Passion)", group: "Cherries", detail: "U of S shrub cherries about 1.75 to 2 m (6 to 7 ft) tall, ripening in August. Grow them as shrubs: tree forms are less cold hardy. Space 1.5 to 2 m (5 to 7 ft).", pollination: "Self-compatible: one plant sets fruit.", src: ["usask-sourcherry"] },
						{ id: "pincherry-qcs", name: "Pin cherry", latin: "Prunus pensylvanica", group: "Cherries", detail: "Native, 7.5 to 12 m (25 to 40 ft); blooms May to June for bees; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] }
					]
				},
				mid: {
					rec: ["haskap-qcs", "haskap2-qcs", "raspberry-qcs"],
					note: "Short on space? Quebec's guide suggests self-fertile, dwarf or shrub fruit such as kiwi, blueberry, raspberry or elderberry.",
					noteSrc: ["qc-fruittrees"],
					options: [
						{ id: "haskap-qcs", name: "Haskap (two of Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4, no winter protection needed. The first shrub to bloom and the first fruit to ripen (late June to early July). 1.2 to 2 m (4 to 6.5 ft) tall; space at least 1 m (3 ft). Net before the berries colour: birds strip them.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "haskap2-qcs", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first one; some nurseries sell matched pairs in one pot.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "raspberry-qcs", name: "Raspberries", group: "Canes", detail: "Easy to grow, even in a pot on the balcony.", src: ["qc-veg", "qc-fruittrees"] },
						{ id: "blueberry-qcs", name: "Blueberry", group: "Shrubs", detail: "A shrub fruit for small spaces.", src: ["qc-fruittrees"] },
						{ id: "elder-qcs", name: "Elderberry", group: "Shrubs", detail: "A shrub fruit for small spaces.", src: ["qc-fruittrees"] },
						{ id: "kiwif-qcs", name: "Hardy kiwi (female)", group: "Vines", kind: "kiwi-f", needs: "kiwi-m", detail: "A climbing fruit for small spaces. Grape-sized fruit that tastes like kiwi; the vine reaches about 5 m (16 ft).", pollination: "Needs a male plant to fruit.", src: ["qc-fruittrees", "mun-fruit"] },
						{ id: "kiwim-qcs", name: "Hardy kiwi (male)", group: "Vines", kind: "kiwi-m", needs: "kiwi-f", detail: "Pollinator only: no fruit.", pollination: "Plant with a female kiwi.", src: ["mun-fruit"] },
						{ id: "chokeberry-qcs", name: "Black chokeberry", latin: "Aronia melanocarpa", group: "Shrubs", detail: "Native, about 2 m (6.5 ft); blooms May to June for bees, beetles and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] }
					]
				},
				ground: {
					rec: ["strawberry-qcs", "mint-qcs", "nasturtium-qcs"],
					options: [
						{ id: "strawberry-qcs", name: "Strawberries", detail: "Easy to grow, even in pots on the balcony. Quebec's guide pairs them with basil and tomatoes.", src: ["qc-veg"] },
						{ id: "mint-qcs", name: "Mint (in a pot)", detail: "Easy in a pot; Quebec's guide grows it that way.", src: ["qc-veg"] },
						{ id: "sage-qcs", name: "Sage", detail: "Deters slugs.", src: ["qc-veg"] },
						{ id: "nasturtium-qcs", name: "Nasturtium", detail: "Draws aphids and keeps stink bugs off zucchini and pumpkins; its flowers also draw pest predators.", src: ["qc-veg"] },
						{ id: "marigold-qcs", name: "Marigold", detail: "Helps control nematodes, aphids and flea beetles.", src: ["qc-veg"] },
						{ id: "dwarfbramble-qcs", name: "Dwarf red blackberry", latin: "Rubus pubescens", detail: "Native, 10 to 40 cm (4 to 16\"); blooms May to July for butterflies and bees.", helps: ["pol"], src: ["p2-stlawrence"] }
					]
				},
				flowers: {
					rec: ["bergamot-qcs", "neaster-qcs", "alexanders-qcs"],
					note: "Not for eating. From Pollinator Partnership Canada's St. Lawrence Lowlands guide (Québec City, Montréal, Trois-Rivières, Saint-Hyacinthe, Gatineau).",
					noteSrc: ["p2-stlawrence"],
					options: [
						{ id: "njtea-qcs", name: "New Jersey tea", latin: "Ceanothus americanus", group: "Shrubs", detail: "June to August; bees, flies, beetles and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] },
						{ id: "bergamot-qcs", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "July to September; butterflies, hummingbirds, bees and wasps; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] },
						{ id: "neaster-qcs", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "September to October; bees, butterflies and flies.", helps: ["pol"], src: ["p2-stlawrence"] },
						{ id: "alexanders-qcs", name: "Golden Alexanders", latin: "Zizia aurea", group: "Flowers", detail: "May to July; flies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] },
						{ id: "blazingstar-qcs", name: "Blazing star", latin: "Liatris spicata", group: "Flowers", detail: "June to July; bees, butterflies and hummingbirds; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] },
						{ id: "joepye-qcs", name: "Joe-pye weed", latin: "Eupatorium maculatum", group: "Flowers", detail: "July to September; butterflies and bees.", helps: ["pol"], src: ["p2-stlawrence"] },
						{ id: "sneezeweed-qcs", name: "Sneezeweed", latin: "Helenium autumnale", group: "Flowers", detail: "July to September; bees, wasps, flies and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"] },
						{ id: "goldenrod-qcs", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "July to October; butterflies and bees.", helps: ["pol"], src: ["p2-stlawrence"] },
						{ id: "swampmilkweed-qcs", name: "Swamp milkweed", latin: "Asclepias incarnata", group: "Flowers", detail: "June to October; flies, butterflies and hummingbirds; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] },
						{ id: "butterflyweed-qcs", name: "Butterfly weed", latin: "Asclepias tuberosa", group: "Flowers", detail: "May to August; bees, butterflies and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-stlawrence"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-qcs",
					recipes: [
						{
							id: "spring-qcs",
							name: "Peas, greens, roots and brassicas",
							when: "Montréal area: onions out in early May; peas, spinach, carrots and beets sown outdoors in mid-May; lettuce sown outdoors from early May; cabbage (started indoors mid-April) out in May; radishes May to June. Later in colder zones.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Lettuce", count: "1 row" },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Beets or carrots", count: "1 row" },
								{ plant: "Cabbage", count: 2 }
							],
							src: ["epv-semis"]
						}
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-qcs",
					recipes: [
						{
							id: "summer-qcs",
							name: "Tomatoes, peppers, beans and cucumbers",
							when: "Montréal area: tomatoes (started late March to mid-April) and peppers (started late March) out in early June; beans sown late May to late June; cucumbers sown outdoors in late May.",
							plants: [
								{ plant: "Tomato", count: 2, note: "North edge." },
								{ plant: "Pepper", count: 2 },
								{ plant: "Bush beans", count: "1 row" },
								{ plant: "Cucumber", count: 1 },
								{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
							],
							src: ["epv-semis", "umn-companion"]
						}
					]
				}
			},
			pests: [
				{ pest: "Fire blight and apple scab", what: "The two diseases Quebec's guide names for city fruit trees. Fire blight can mean taking the tree out if the trunk is infected.", do: ["Cut fire-blighted branches 30 to 45 cm (12 to 18\") below the symptoms.", "Sterilize tools after pruning and burn the cut branches.", "For apples, a scab-resistant variety such as Primevère avoids most of the scab trouble."], src: ["qc-fruittrees", "omafra-disease-apples"] },
				{ pest: "Apple maggot and apple borer", what: "The two insects Quebec's guide names for city apple trees.", do: ["Count them with bait traps.", "Weed and mow, shred fallen leaves, mulch the base of the tree and prune every year."], src: ["qc-fruittrees"] },
				{ pest: "Rodents on young trunks", what: "Mice and voles gnaw young trunks under the snow.", do: ["Put a guard around the trunk base for the first years, as high as the winter snow gets."], src: ["qc-fruittrees"] },
				{ pest: "Squirrels, skunks and woodchucks", what: "Raid vegetable beds.", do: ["Animal-repellent plants or herbs, or a motion-activated light."], src: ["qc-veg"] },
				{ pest: "Birds on haskaps and saskatoons", what: "Birds strongly favour haskaps and can strip a bush, unripe berries included.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\").", "Prop the net on poles and weigh the bottom edge down so birds can't get under."], src: ["usask-haskap", "usask-saskatoon"] }
			],
			companions: [
				{ pair: "Nasturtiums near zucchini and pumpkins", effect: "They draw aphids and keep stink bugs off the squash.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Marigolds through the beds", effect: "Help control nematodes, aphids and flea beetles.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Sage at the bed edge", effect: "Deters slugs.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Squash, corn and beans; or basil, strawberries and tomatoes", effect: "Quebec's guide pairs these.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		quebecnorth: {
			name: "Northern Quebec",
			country: "CA",
			zones: "Canadian 2a to 4a",
			where: "Quebec from Canadian zone 2a to 4a: Saguenay, Alma, Roberval, Sept-Îles, Baie-Comeau, Rouyn-Noranda, Val-d'Or, Amos, Chibougamau, La Tuque, Mont-Tremblant, Mont-Laurier, Matane, Amqui, Saint-Georges",
			summary: "Quebec's urban farming guide puts the hardier species here: northern towns suit apples and plums better than pears and European cherries. Shrub fruit bred for cold carries the load: haskap is rated for Canadian zones 1 to 4, and the U of S dwarf sour cherries are grown as shrubs because tree forms are less hardy.",
			src: ["qc-fruittrees", "usask-haskap", "usask-sourcherry"],
			places: [
				{ place: "Saint-Georges, Matane, Mont-Tremblant, Mont-Laurier, Sainte-Agathe-des-Monts", zone: "4a" },
				{ place: "Saguenay, Sept-Îles, Baie-Comeau, La Tuque, Amqui", zone: "3b" },
				{ place: "Alma, Roberval, Saint-Félicien, Rouyn-Noranda", zone: "3a" },
				{ place: "Val-d'Or, La Sarre, Normandin", zone: "2b" },
				{ place: "Chibougamau, Amos", zone: "2a" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "Espace pour la vie's sowing calendar is for the Montréal area (peas, spinach and carrots outdoors mid-May; tomatoes out early June) and says to shift later in colder zones. Count indoor starts from your last frost: onions and celery 12 weeks before it, peppers 10, tomatoes 8, cabbage, broccoli and cauliflower 6, squash and melons 4. Quebec's guide: sow root crops, peas and lettuce straight into the garden; buy cold-tolerant transplants (lettuce, cabbage, kale) first and heat-lovers (tomatoes, peppers, squash) on a second trip.",
			timingSrc: ["epv-semis", "usask-timeline", "qc-veg"],
			tiers: {
				trees: {
					rec: ["prairiesensation-qcn", "norkent-qcn", "sourcherry-qcn"],
					note: "Northern towns suit the hardier species. Guard the trunk base from rodents as high as the winter snow; stake a new tree for two years (dwarfs for good).",
					noteSrc: ["qc-fruittrees"],
					options: [
						{ id: "prairiesensation-qcn", name: "Prairie Sensation apple", group: "Apples", kind: "apple", needs: "apple", detail: "Bred for cold by the U of S; mid season, about 7.5 cm, sweet.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "norkent-qcn", name: "Norkent apple", group: "Apples", kind: "apple", needs: "apple", detail: "Mid season; juicy, sweet and aromatic. Don't pick early.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "norland-qcn", name: "Norland apple", group: "Apples", kind: "apple", needs: "apple", detail: "Early; slightly tart; falls when ripe. Short falls can be too short for October apples, so early ones are safer.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "rescue-qcn", name: "Rescue crabapple", group: "Apples", kind: "apple", detail: "Early; tart but sweet and crisp. Pollinates apples.", src: ["usask-apples"] },
						{ id: "dolgo-qcn", name: "Dolgo crabapple", group: "Apples", kind: "apple", detail: "Tiny fruit, excellent for jelly. Pollinates apples.", src: ["usask-apples"] },
						{ id: "sourcherry-qcn", name: "Dwarf sour cherry (Carmine Jewel, Juliet or Crimson Passion)", group: "Cherries", detail: "U of S shrub cherries about 1.75 to 2 m (6 to 7 ft) tall, ripening in August. Grow them as shrubs: tree forms are less cold hardy. Space 1.5 to 2 m (5 to 7 ft).", pollination: "Self-compatible: one plant sets fruit.", src: ["usask-sourcherry"] },
						{ id: "pincherry-qcn", name: "Pin cherry", latin: "Prunus pensylvanica", group: "Cherries", detail: "Native, 7.5 to 12 m (25 to 40 ft); blooms May to June for bees; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] }
					]
				},
				mid: {
					rec: ["haskap-qcn", "haskap2-qcn", "saskatoon-qcn"],
					options: [
						{ id: "haskap-qcn", name: "Haskap (two of Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4, no winter protection needed. The first shrub to bloom and the first fruit to ripen (late June to early July). 1.2 to 2 m (4 to 6.5 ft) tall; space at least 1 m (3 ft). Net before the berries colour: birds strip them.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "haskap2-qcn", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first one; some nurseries sell matched pairs in one pot.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "saskatoon-qcn", name: "Saskatoon (Thiessen, Honeywood, Smoky or Northline)", group: "Shrubs", detail: "Ripens mid to late July; bears from 3 to 5 years. Space 1 to 1.5 m (3 to 5 ft). Keep it at least 2 km from native junipers (juniper rust).", pollination: "Self-fruitful; bees give more fruit.", src: ["usask-saskatoon"] },
						{ id: "cutiepie-qcn", name: "Cutie Pie dwarf sour cherry", group: "Shrubs", detail: "About 1.2 m (4 ft), very compact and extremely hardy; suckers a lot, so good as a hedge.", pollination: "Self-compatible.", src: ["usask-sourcherry"] },
						{ id: "chokeberry-qcn", name: "Black chokeberry", latin: "Aronia melanocarpa", group: "Shrubs", detail: "Native, about 2 m (6.5 ft); blooms May to June for bees, beetles and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] },
						{ id: "redcurrant-qcn", name: "Red currant", latin: "Ribes triste", group: "Shrubs", detail: "Native, 1 to 3 m (3 to 10 ft); blooms March to June for flies, beetles and bees.", helps: ["pol"], src: ["p2-centrallaurentians"] }
					]
				},
				ground: {
					rec: ["strawberry-qcn", "strawberrydn-qcn", "dwarfbramble-qcn"],
					options: [
						{ id: "strawberry-qcn", name: "June-bearing strawberries (Annapolis, Cavendish, Kent or Bounty)", detail: "Fruit late June to early July for about 3 weeks. Plants 45 cm (18\") apart; a thick, loose layer of straw over the patch in late fall.", src: ["usask-strawberry"] },
						{ id: "strawberrydn-qcn", name: "Day-neutral strawberries (Tristar, Seascape or Fern)", detail: "Two crops: late June to early July, then August to freeze-up. Straw over them for winter.", src: ["usask-strawberry"] },
						{ id: "dwarfbramble-qcn", name: "Dwarf red blackberry", latin: "Rubus pubescens", detail: "Native, 10 to 40 cm (4 to 16\"); blooms May to July for butterflies and bees.", helps: ["pol"], src: ["p2-centrallaurentians"] },
						{ id: "bunchberry-qcn", name: "Bunchberry", latin: "Cornus canadensis", detail: "Native, 5 to 20 cm (2 to 8\"); blooms May to September for bees, flies, beetles and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] }
					]
				},
				flowers: {
					rec: ["fireweed-qcn", "pearly-qcn", "purplestem-qcn"],
					note: "Not for eating. From Pollinator Partnership Canada's Central Laurentians guide (Chicoutimi, Jonquière, Sept-Îles, Baie-Comeau). Abitibi and the Laurentides north of Montréal aren't in that ecoregion.",
					noteSrc: ["p2-centrallaurentians"],
					options: [
						{ id: "bushhoney-qcn", name: "Northern bush honeysuckle", latin: "Diervilla lonicera", group: "Shrubs", detail: "June to July; bees and moths; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] },
						{ id: "fireweed-qcn", name: "Fireweed", latin: "Chamerion angustifolium", group: "Flowers", detail: "July to September; hummingbirds, butterflies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] },
						{ id: "pearly-qcn", name: "Pearly everlasting", latin: "Anaphalis margaritacea", group: "Flowers", detail: "July to September; butterflies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] },
						{ id: "purplestem-qcn", name: "Purplestem aster", latin: "Symphyotrichum puniceum", group: "Flowers", detail: "August to September; butterflies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-centrallaurentians"] },
						{ id: "goldenrod-qcn", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "July to October; butterflies and bees.", helps: ["pol"], src: ["p2-centrallaurentians"] },
						{ id: "harebell-qcn", name: "Bluebell bellflower", latin: "Campanula rotundifolia", group: "Flowers", detail: "June to September; hummingbirds.", helps: ["pol"], src: ["p2-centrallaurentians"] },
						{ id: "blueeyed-qcn", name: "Blue-eyed grass", latin: "Sisyrinchium montanum", group: "Flowers", detail: "May to July; bees.", helps: ["pol"], src: ["p2-centrallaurentians"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-qcn",
					recipes: [
						{
							id: "spring-qcn",
							name: "Peas, greens and roots",
							when: "Sown straight into the garden (Quebec's guide); later than Montréal's mid-May. Cabbage goes out as a transplant started 6 weeks before the last frost.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Lettuce", count: "1 row" },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Beets or carrots", count: "1 row" },
								{ plant: "Cabbage", count: 2 }
							],
							src: ["qc-veg", "epv-semis", "usask-timeline"]
						}
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-qcn",
					recipes: [
						{
							id: "summer-qcn",
							name: "Tomatoes, peppers and zucchini",
							when: "Transplants out once frost danger is over: tomatoes started 8 weeks before the last frost, peppers 10, zucchini 4.",
							plants: [
								{ plant: "Tomato", count: 2, note: "North edge." },
								{ plant: "Pepper", count: 2 },
								{ plant: "Zucchini", count: 1 },
								{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
							],
							src: ["usask-timeline", "umn-companion"]
						}
					]
				}
			},
			pests: [
				{ pest: "Birds on haskaps and saskatoons", what: "Birds strongly favour haskaps and can strip a bush, unripe berries included.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\").", "Prop the net on poles and weigh the bottom edge down so birds can't get under."], src: ["usask-haskap", "usask-saskatoon"] },
				{ pest: "Rabbits, mice and sunscald", what: "Rabbit damage can girdle a young tree's trunk and kill it; guards also stop mice and winter sunscald.", do: ["Put spiral guards on in fall, before damage starts.", "Or paint the lower trunk with diluted white latex paint against sunscald."], src: ["usask-apples"] },
				{ pest: "Rodents under the snow", what: "Mice and voles gnaw young trunks under the snow.", do: ["Keep a trunk guard on for the first years, as high as the winter snow gets."], src: ["qc-fruittrees"] },
				{ pest: "Saskatoon pests and juniper rust", what: "Saskatoon bud moth, saskatoon sawfly and woolly elm aphid; diseases include entomosporium leaf spot, fire blight and saskatoon-juniper rust. Deer and rabbits eat the bark.", do: ["Plant at least 2 km from native junipers.", "Use netting and wildlife fencing."], src: ["usask-saskatoon"] }
			],
			companions: [
				{ pair: "Nasturtiums near zucchini and pumpkins", effect: "They draw aphids and keep stink bugs off the squash.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Marigolds through the beds", effect: "Help control nematodes, aphids and flea beetles.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Sage at the bed edge", effect: "Deters slugs.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Squash, corn and beans; or basil, strawberries and tomatoes", effect: "Quebec's guide pairs these.", evidence: "Extension advice", src: ["qc-veg"] },
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		maritimes: {
			name: "The Maritimes",
			country: "CA",
			zones: "Canadian 3b to 7a",
			where: "Nova Scotia, New Brunswick and Prince Edward Island: Halifax, Truro, Kentville, Sydney, Yarmouth, Moncton, Fredericton, Saint John, Miramichi, Bathurst, Edmundston, Charlottetown, Summerside",
			summary: "Nova Scotia's tree fruit is mostly apples, with small amounts of peach, pear, plum and sweet cherry; growers there fight fire blight, apple scab and apple maggot. Agriculture Canada's Kentville station bred scab-resistant apples for the region (Nova Easygro, Novamac, Novaspy). Haskap has caught on in Nova Scotia over the last ten years, and native berries (lowbush blueberry, cranberry, wild strawberry, raspberry) grow wild here.",
			src: ["perennia-treefruit", "omafra-disease-apples", "perennia-haskap", "p2-pei"],
			places: [
				{ place: "Yarmouth", zone: "7a" },
				{ place: "Halifax, Lunenburg, Liverpool", zone: "6b" },
				{ place: "Kentville, Digby, Sydney, Antigonish, New Glasgow, St. Stephen, Saint Andrews, Montague", zone: "6a" },
				{ place: "Truro, Amherst, Charlottetown, Saint John, Sussex, Sackville", zone: "5b" },
				{ place: "Moncton, Dieppe, Fredericton, Miramichi, Caraquet", zone: "5a" },
				{ place: "Bathurst, Woodstock, Dalhousie", zone: "4b" },
				{ place: "Edmundston, Grand Falls, Campbellton", zone: "4a" },
				{ place: "Saint-Quentin", zone: "3b" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "New Brunswick's crop-insurance list gives the earliest field dates. Region A (Moncton, Fredericton, Sussex, St. Andrews and St. Stephen parishes): carrots, beets and early potatoes from April 15, onions April 25, peas May 1, broccoli and cabbage May 15, cucumbers May 25, beans May 30, squash June 1, tomato transplants June 5. Region B (the rest of the province): beets, peas and onions May 1, early potatoes April 30, carrots May 20, cucumbers and squash June 1, tomatoes June 10. It's the only official Maritime list Haven Food has; Nova Scotia and PEI gardeners can match it by zone.",
			timingSrc: ["nb-vegdates"],
			tiers: {
				trees: {
					rec: ["novaeasygro-mar", "novamac-mar", "sourcherry-mar"],
					options: [
						{ id: "novaeasygro-mar", name: "Nova Easygro apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; bred at Kentville, NS (1971). Medium, red over green-yellow; firm, crisp flesh.", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "novamac-mar", name: "Novamac apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; bred at Kentville, NS (1978).", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "novaspy-mar", name: "Novaspy apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; bred at Kentville, NS (1986).", pollination: "Apples need a second, cross-compatible variety blooming at the same time; crabapples can pollinate apples.", src: ["omafra-disease-apples", "omafra-homefruit"] },
						{ id: "sourcherry-mar", name: "Dwarf sour cherry (Carmine Jewel, Juliet or Crimson Passion)", group: "Cherries", detail: "U of S shrub cherries about 1.75 to 2 m (6 to 7 ft) tall, ripening in August. Grow them as shrubs: tree forms are less cold hardy. Space 1.5 to 2 m (5 to 7 ft).", pollination: "Self-compatible: one plant sets fruit.", src: ["usask-sourcherry"] },
						{ id: "serviceberry-mar", name: "Inland serviceberry", latin: "Amelanchier interior", group: "Native trees", detail: "Native, up to 9 m (30 ft); blooms May to June for bees and flies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "pincherry-mar", name: "Pin cherry", latin: "Prunus pensylvanica", group: "Native trees", detail: "Native; blooms March to June for bees.", helps: ["pol"], src: ["p2-pei"] }
					]
				},
				mid: {
					rec: ["haskap-mar", "haskap2-mar", "raspberry-mar"],
					options: [
						{ id: "haskap-mar", name: "Haskap (two of Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4, no winter protection needed. The first shrub to bloom and the first fruit to ripen (late June to early July). 1.2 to 2 m (4 to 6.5 ft) tall; space at least 1 m (3 ft). Net before the berries colour: birds strip them.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap", "perennia-haskap"] },
						{ id: "haskap2-mar", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first one; some nurseries sell matched pairs in one pot.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "raspberry-mar", name: "Wild red raspberry", latin: "Rubus idaeus", group: "Canes", detail: "Native, up to 2 m (6.5 ft); blooms June to July for bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "gooseberry-mar", name: "Smooth gooseberry", latin: "Ribes hirtellum", group: "Shrubs", detail: "Native, up to 1 m (3 ft); blooms May to June for bees.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "redcurrant-mar", name: "Swamp red currant", latin: "Ribes triste", group: "Shrubs", detail: "Native, up to 1 m (3 ft); blooms May to June for bees.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "blackberry-mar", name: "Smooth blackberry", latin: "Rubus canadensis", group: "Canes", detail: "Native, up to 2 m (6.5 ft); blooms June to July for bees.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "wildraisin-mar", name: "Northern wild raisin", latin: "Viburnum nudum", group: "Shrubs", detail: "Native, up to 5 m (16 ft); blooms in June for bees and butterflies.", helps: ["pol"], src: ["p2-pei"] }
					]
				},
				ground: {
					rec: ["blueberry-mar", "wildstraw-mar", "cranberry-mar"],
					options: [
						{ id: "blueberry-mar", name: "Lowbush blueberry", latin: "Vaccinium angustifolium", detail: "Native, 20 to 60 cm (8 to 24\"); blooms May to June for bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "wildstraw-mar", name: "Wild strawberry", latin: "Fragaria virginiana", detail: "Native; blooms May to July for bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "cranberry-mar", name: "Large cranberry", latin: "Vaccinium macrocarpon", detail: "Native; blooms May to July for bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "strawberry-mar", name: "June-bearing strawberries (Annapolis, Cavendish, Kent or Bounty)", detail: "Fruit late June to early July for about 3 weeks. Plants 45 cm (18\") apart; straw over the patch in late fall.", src: ["usask-strawberry"] },
						{ id: "wildmint-mar", name: "Wild mint", latin: "Mentha arvensis", detail: "Native; blooms July to September for bees, butterflies and flies. Mints spread, so give it its own corner.", helps: ["pol"], src: ["p2-pei", "nmsu-h221"] }
					]
				},
				flowers: {
					rec: ["fireweed-mar", "nyaster-mar", "joepye-mar"],
					note: "Not for eating. From Pollinator Partnership Canada's Prince Edward Island guide; it doesn't say which plants host caterpillars. Nova Scotia has its own guides that Haven Food doesn't carry yet.",
					noteSrc: ["p2-pei"],
					options: [
						{ id: "fireweed-mar", name: "Fireweed", latin: "Chamerion angustifolium", group: "Flowers", detail: "July to September; hummingbirds, butterflies and bees.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "nyaster-mar", name: "New York aster", latin: "Symphyotrichum novi-belgii", group: "Flowers", detail: "June to September; bees, butterflies and flies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "joepye-mar", name: "Joe-pye-weed", latin: "Eupatorium maculatum", group: "Flowers", detail: "July to September; bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "goldenrod-mar", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "August to November; bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "pearly-mar", name: "Pearly everlasting", latin: "Anaphalis margaritacea", group: "Flowers", detail: "July to September; butterflies and moths.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "yarrow-mar", name: "Western yarrow", latin: "Achillea millefolium var. occidentalis", group: "Flowers", detail: "June to August; bees, butterflies and flies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "coneflower-mar", name: "Green-headed coneflower", latin: "Rudbeckia laciniata", group: "Flowers", detail: "July to September; bees and butterflies.", helps: ["pol"], src: ["p2-pei"] },
						{ id: "swampmilkweed-mar", name: "Swamp milkweed", latin: "Asclepias incarnata", group: "Flowers", detail: "June to August; bees and butterflies.", helps: ["pol"], src: ["p2-pei"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-mar",
					recipes: [
						{
							id: "spring-mar",
							name: "Peas, roots, onions and brassicas",
							when: "NB Region A: carrots and beets from April 15, onions April 25, peas May 1, cabbage and broccoli May 15. Region B: beets, peas and onions May 1, carrots May 20, brassicas May 15.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Carrots", count: "1 row" },
								{ plant: "Beets", count: "1 row" },
								{ plant: "Onion sets", count: "1 row" },
								{ plant: "Cabbage", count: 2 },
								{ plant: "Broccoli", count: 2 }
							],
							src: ["nb-vegdates"]
						}
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-mar",
					recipes: [
						{
							id: "summer-mar",
							name: "Potatoes, beans, cucumbers and tomatoes",
							when: "NB Region A: early potatoes from April 15, cucumbers May 25, beans May 30, tomato transplants June 5. Region B: potatoes April 30, cucumbers June 1, beans May 30, tomatoes June 10.",
							plants: [
								{ plant: "Early potatoes", count: "1 row" },
								{ plant: "Bush beans", count: "1 row" },
								{ plant: "Cucumber", count: 1 },
								{ plant: "Tomato", count: 2, note: "North edge." },
								{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
							],
							src: ["nb-vegdates", "umn-companion"]
						}
					]
				}
			},
			pests: [
				{ pest: "Fire blight, apple scab and apple maggot", what: "The three that hold Nova Scotia's apple growers back.", do: ["Plant a scab-resistant Kentville apple (Nova Easygro, Novamac or Novaspy).", "Get rid of fallen and culled apples (destroy or bury them) and hang red sphere traps before the maggot flies arrive in early summer."], src: ["perennia-treefruit", "omafra-disease-apples", "omafra-applemaggot"] },
				{ pest: "Birds on haskaps and saskatoons", what: "Birds strongly favour haskaps and can strip a bush, unripe berries included.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\").", "Prop the net on poles and weigh the bottom edge down so birds can't get under."], src: ["usask-haskap", "usask-saskatoon"] },
				{ pest: "Rabbits, mice and sunscald", what: "Rabbit damage can girdle a young tree's trunk and kill it; guards also stop mice and winter sunscald.", do: ["Put spiral guards on in fall, before damage starts.", "Or paint the lower trunk with diluted white latex paint against sunscald."], src: ["usask-apples"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		newfoundland: {
			name: "Newfoundland",
			country: "CA",
			zones: "Canadian 3b to 6a",
			where: "The island of Newfoundland: St. John's, Mount Pearl, Conception Bay South, Torbay, Bay Roberts, Placentia, Marystown, Gander, Grand Falls-Windsor, Corner Brook, Deer Lake, Stephenville, Channel-Port aux Basques, St. Anthony (Labrador goes with the North)",
			summary: "Memorial University's Botanical Garden leads here. Scab is a serious local disease, so grow scab-resistant apples, which ripen around October locally. Pick late strawberries to dodge late spring frost. In rural areas hares and moose browse bark: plastic tree guards help, and tying fruit shrubs with soft twine in late fall stops heavy snow splaying them.",
			src: ["mun-fruit", "mun-fruitlist"],
			places: [
				{ place: "St. John's, Channel-Port aux Basques", zone: "6a" },
				{ place: "Mount Pearl, Torbay, Conception Bay South, Bay Roberts, Placentia, Marystown", zone: "5b" },
				{ place: "Gander, Corner Brook, Stephenville", zone: "5a" },
				{ place: "Deer Lake, Bishop's Falls", zone: "4b" },
				{ place: "Grand Falls-Windsor, Springdale", zone: "4a" },
				{ place: "St. Anthony", zone: "3b" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "There's no official planting calendar for the island; the province's farm guide says when local crops are usually ready: peas from July; lettuce, spinach, kale, broccoli, cauliflower and baby carrots from mid-July; cabbage, cucumbers, zucchini and potatoes from late July; beans and onions mid-August; tomatoes, squash and corn early September. Warm-season transplants (tomato, pepper, eggplant, squash and cucumber) can be hurt by long spells above freezing but below 10 °C (50 °F), and shouldn't be hardened off below 13 °C (55 °F). Cabbage-family crops can bolt or button after long spells below 10 °C.",
			timingSrc: ["nl-seasonality", "bc-vegplanting"],
			bedBuild: "Lazy beds suit Newfoundland: raised beds with ditches between, for places short on warmth, deep soil and drainage. They're drier than flat ground, warm faster in the morning, hold heat longer and drain cold night air into the ditches, which double as paths so the soil isn't packed down.",
			bedBuildSrc: ["mun-raisedbed"],
			tiers: {
				trees: {
					rec: ["prima-nl", "novamac-nl", "sourcherry-nl"],
					note: "Full sun and a well-drained site. Space standard trees 8 m (26 ft), semi-dwarf (M26) 6 m (20 ft), dwarf 3 m (10 ft).",
					noteSrc: ["mun-fruit"],
					options: [
						{ id: "prima-nl", name: "Prima apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; early (ripens around October here).", pollination: "Not self-pollinating: plant two varieties. A crabapple can pollinate an apple.", src: ["mun-fruit"] },
						{ id: "novamac-nl", name: "Novamac apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; early (ripens around October here).", pollination: "Not self-pollinating: plant two varieties. A crabapple can pollinate an apple.", src: ["mun-fruit"] },
						{ id: "redfree-nl", name: "Redfree apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; early (ripens around October here).", pollination: "Not self-pollinating: plant two varieties. A crabapple can pollinate an apple.", src: ["mun-fruit"] },
						{ id: "liberty-nl", name: "Liberty or Freedom apple", group: "Apples", kind: "apple", needs: "apple", detail: "Scab resistant; early (ripens around October here).", pollination: "Not self-pollinating: plant two varieties. A crabapple can pollinate an apple.", src: ["mun-fruit"] },
						{ id: "dolgo-nl", name: "Dolgo crabapple", group: "Apples", kind: "apple", detail: "Tart, tasty fruit (most other crabapples are ornamental). Pollinates apples.", src: ["mun-fruit"] },
						{ id: "pear-nl", name: "Pear (Earlibrite, Clapp's Favorite or Bartlett)", group: "Pears", kind: "pear", needs: "pear", detail: "The early pears on MUN's list.", pollination: "Not self-pollinating: plant two selections.", src: ["mun-fruit"] },
						{ id: "plum-nl", name: "European plum (Voyageur or Iroquois)", group: "Plums", detail: "Early, larger fruit. Plums here are prone to black knot.", pollination: "Self-pollinating. European plums won't pollinate Japanese ones.", src: ["mun-fruit"] },
						{ id: "sourcherry-nl", name: "Sour cherry (North Star or Meteor)", group: "Cherries", detail: "Semi-dwarf. Black knot is more common on sour cherries than sweet.", pollination: "Self-pollinating.", src: ["mun-fruit"] },
						{ id: "sweetcherry-nl", name: "Sweet cherry (Stella, Tehranivee or Vandalay)", group: "Cherries", detail: "Prone to canker.", pollination: "Self-pollinating sweet cherries; a sour cherry won't pollinate a sweet one.", src: ["mun-fruit"] },
						{ id: "peach-nl", name: "Reliance peach", group: "Peaches", detail: "The best peach for Newfoundland. Blooms early, so late frost can catch it.", pollination: "Self-pollinating.", src: ["mun-fruit"] }
					]
				},
				mid: {
					rec: ["blueberry-nl", "redcurrant-nl", "raspberry-nl"],
					options: [
						{ id: "blueberry-nl", name: "Highbush blueberry (Bluecrop, Blueray, Northland, Northblue, Northcountry or Patriot)", group: "Shrubs", detail: "Acid, well-drained, organic-rich soil; lime doesn't help. Space 1 m (3 ft). No flowers the first two years. Keep 6 to 10 stems; remove canes over 5 years old.", pollination: "Self-pollinating, but two cultivars nearby seem to give more fruit.", src: ["mun-fruit"] },
						{ id: "redcurrant-nl", name: "Red currant (Red Lake, Stanza or Cascade)", group: "Shrubs", detail: "Likes cool, moist soil that isn't soggy. Space 1 to 1.2 m (3 to 4 ft). Fruits best on 2- and 3-year-old stems; keep no more than 12.", pollination: "Self-pollinating: one plant fruits.", src: ["mun-fruit"] },
						{ id: "blackcurrant-nl", name: "Black currant (Ben Alder, Ben Sarek or Titania)", group: "Shrubs", detail: "Same care as red currants. Avoid Consort, which is prone to disease.", pollination: "Self-pollinating.", src: ["mun-fruit"] },
						{ id: "gooseberry-nl", name: "Gooseberry (Pixwell, Clark, Fredonia, Hinnimaki or Invicta)", group: "Shrubs", detail: "Spiny. Same care as currants.", pollination: "Self-pollinating.", src: ["mun-fruit"] },
						{ id: "raspberry-nl", name: "Red raspberry (Boyne, Festival or Nova)", group: "Canes", detail: "Suckers, so new canes pop up some distance away. Canes fruit in their second year, then die: cut them out. Space 60 cm (2 ft) in the row; no fruit the first year.", src: ["mun-fruit"] },
						{ id: "saskatoon-nl", name: "Saskatoon (Smoky, Pembina, Northline, Thiessen or Honeywood)", group: "Shrubs", detail: "4 to 6 m (13 to 20 ft); space 2 m (6.5 ft). Local chuckleypears are less productive than true saskatoons.", pollination: "One shrub fruits; two or more give more.", src: ["mun-fruit"] },
						{ id: "elder-nl", name: "Elderberry (Johns, York, Adams or Victoria)", group: "Shrubs", detail: "Well suited to the local climate; 3 to 4 m (10 to 13 ft), space 2 m (6.5 ft). Cut out stems older than 5 years. Elderberry borer can be a problem.", pollination: "Plant two cultivars for the best fruit set.", src: ["mun-fruit"] },
						{ id: "kiwif-nl", name: "Hardy kiwi (Ananasnaja, Geneva or Meader), female", group: "Vines", kind: "kiwi-f", needs: "kiwi-m", detail: "Twining vine up to 5 m (16 ft); needs a long season and a warm site. Grape-sized fruit that tastes like kiwi.", pollination: "Needs a male plant to fruit.", src: ["mun-fruit"] },
						{ id: "kiwim-nl", name: "Hardy kiwi (male)", group: "Vines", kind: "kiwi-m", needs: "kiwi-f", detail: "Pollinator only: no fruit.", pollination: "Plant with a female kiwi.", src: ["mun-fruit"] }
					]
				},
				ground: {
					rec: ["strawberry-nl", "strawberryeb-nl", "asparagus-nl"],
					options: [
						{ id: "strawberry-nl", name: "June-bearing strawberries (Sparkle, Bounty, Kent or Micmac)", detail: "Late varieties dodge late spring frost; they fruit in July here. Crown midpoint level with the soil, at least 30 cm (12\") apart; no flowers the first year; replace after 3 to 4 years.", src: ["mun-fruit"] },
						{ id: "strawberryeb-nl", name: "Everbearing strawberries", detail: "MUN rates June-bearers best here, but everbearers work too.", src: ["mun-fruit"] },
						{ id: "asparagus-nl", name: "Asparagus", detail: "A perennial bed; local asparagus is ready in early June.", src: ["nl-seasonality"] }
					]
				},
				flowers: { rec: [], note: "Not for eating. Pollinator Partnership Canada has no guide for the island yet, so nothing is sourced here.", options: [] }
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-nl",
					recipes: [
						{
							id: "spring-nl",
							name: "Peas, greens and brassicas",
							when: "Ready from July (peas) and mid-July (lettuce, spinach, broccoli, baby carrots), cabbage from late July.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Lettuce", count: "1 row" },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Carrots", count: "1 row" },
								{ plant: "Broccoli", count: 2 },
								{ plant: "Cabbage", count: 2 }
							],
							src: ["nl-seasonality"]
						}
					]
				},
				b: {
					label: "Bed B: main season",
					rec: "summer-nl",
					recipes: [
						{
							id: "summer-nl",
							name: "Potatoes, beans, zucchini and onions",
							when: "Potatoes and zucchini ready from late July, beans and onions mid-August. Keep the zucchini out until nights stay above about 10 °C (50 °F).",
							plants: [
								{ plant: "Potatoes", count: "1 row" },
								{ plant: "Bush beans", count: "1 row" },
								{ plant: "Onions", count: "1 row" },
								{ plant: "Zucchini", count: 1 }
							],
							src: ["nl-seasonality", "bc-vegplanting"]
						}
					]
				}
			},
			pests: [
				{ pest: "Apple scab", what: "A serious local disease.", do: ["Plant scab-resistant apples: Redfree, Prima, Novamac, Liberty or Freedom."], src: ["mun-fruit"] },
				{ pest: "Caterpillars on apples", what: "Often attack apples as the leaves unfurl.", do: ["Dormant oil with lime sulphur works if applied in April or early May before the leaf buds swell: a calm, dry day above freezing, and not if overnight frost is forecast. Follow the product label."], src: ["mun-fruit"] },
				{ pest: "Black knot", what: "European and Japanese plums are both prone to it; it's more common on sour cherries than sweet.", do: ["Shiro is the Japanese plum most resistant to it."], src: ["mun-fruit"] },
				{ pest: "Hares, moose and heavy snow", what: "In rural areas hares and moose browse fruit-tree bark; heavy snow splays fruit shrubs.", do: ["Plastic tree guards.", "Tie shrubs together with soft twine in late fall."], src: ["mun-fruit"] }
			],
			companions: [],
			medicine: []
		},
		prairies: {
			name: "The Prairies",
			country: "CA",
			zones: "Canadian 2a to 4b",
			where: "Manitoba, Saskatchewan and Alberta south of Canadian zone 2: Winnipeg, Brandon, Regina, Saskatoon, Prince Albert, Calgary, Edmonton, Red Deer, Lethbridge, Medicine Hat",
			summary: "Fruit bred for the prairies carries the load here: the U of S apples, dwarf sour cherries, haskaps and saskatoons. Watch ripening dates: some years the fall isn't long enough to harvest an apple that ripens in October.",
			src: ["usask-apples", "usask-sourcherry", "usask-haskap"],
			places: [
				{ place: "Lethbridge, Medicine Hat", zone: "4b" },
				{ place: "Calgary, Edmonton, Taber", zone: "4a" },
				{ place: "Winnipeg, Red Deer, Estevan, Weyburn, Moose Jaw", zone: "3b" },
				{ place: "Regina, Saskatoon, Brandon, Dauphin, Grande Prairie", zone: "3a" },
				{ place: "Prince Albert, Creighton", zone: "2b" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "Count from your last average frost. Start indoors: onions and celery 12 weeks before it, peppers 10, tomatoes 8, cabbage, broccoli and cauliflower 6, squash and melons 4 (they dislike transplanting, so use soil blocks or grow extras). Harden transplants off from early May and set them out once frost danger is over. Sow cool-season crops directly once the soil reaches 5 °C (41 °F), warming it early with row cover; resow lettuce, kale and spinach in June and radish and beets in July. Watch August frost warnings and pick green tomatoes when frost threatens.",
			timingSrc: ["usask-timeline"],
			tiers: {
				trees: {
					rec: ["prairiesensation-pr", "norkent-pr", "sourcherry-pr"],
					note: "Full sun, in well-drained loam or sandy loam. Rootstock sets the height: Ottawa 3 gives a tree about 3 to 3.6 m (10 to 12 ft), Siberian crabapple 6 to 9 m (20 to 30 ft). Keep grass and weeds back 1 m (3 ft) from a new tree and don't fertilize it; later, compost is usually enough, and granular fertilizer goes on once, in early spring (late-summer nitrogen makes growth that won't harden off). Expect fruit in 4 to 5 years.",
					noteSrc: ["usask-apples"],
					options: [
						{ id: "prairiesensation-pr", name: "Prairie Sensation apple", group: "Apples", kind: "apple", needs: "apple", detail: "U of S; mid season, about 7.5 cm, sweet with great flavour; needs very little thinning.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap. In town, neighbours' trees usually cover it; in the country, plant two.", src: ["usask-apples"] },
						{ id: "norkent-pr", name: "Norkent apple", group: "Apples", kind: "apple", needs: "apple", detail: "Mid season; juicy, sweet and aromatic. Don't pick early: it needs time to develop full flavour.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "september-pr", name: "September Ruby apple", group: "Apples", kind: "apple", needs: "apple", detail: "Mid season; a bit tart, a great eating apple; stores up to 16 weeks.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "norland-pr", name: "Norland apple", group: "Apples", kind: "apple", needs: "apple", detail: "Early; slightly tart; falls when ripe.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "autumndelight-pr", name: "Autumn Delight apple", group: "Apples", kind: "apple", needs: "apple", detail: "U of S; late, very juicy and sweet; can be picked after frost, which makes it sweeter.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "treasurred-pr", name: "TreasurRed apple", group: "Apples", kind: "apple", needs: "apple", detail: "U of S; late, similar to McIntosh; a columnar tree for small yards.", pollination: "Apples need pollen from a different apple or crabapple (not the double-flowering kinds); bloom times overlap.", src: ["usask-apples"] },
						{ id: "rescue-pr", name: "Rescue crabapple", group: "Apples", kind: "apple", detail: "Early, about 3.5 cm; tart but sweet and crisp. Pollinates apples.", src: ["usask-apples"] },
						{ id: "dolgo-pr", name: "Dolgo crabapple", group: "Apples", kind: "apple", detail: "Tiny fruit, excellent for jelly. Pollinates apples.", src: ["usask-apples"] },
						{ id: "sourcherry-pr", name: "Dwarf sour cherry (Carmine Jewel, Juliet or Crimson Passion)", group: "Cherries", detail: "U of S shrub cherries about 1.75 to 2 m (6 to 7 ft) tall, ripening in August. Grow them as shrubs: tree forms are less cold hardy. Space 1.5 to 2 m (5 to 7 ft).", pollination: "Self-compatible: one plant sets fruit.", src: ["usask-sourcherry"] },
						{ id: "evans-pr", name: "Evans cherry", group: "Cherries", detail: "University of Alberta tree-form cherry, 3.7 to 4.3 m (12 to 14 ft), bright red fruit in August; suckers when roots are disturbed.", pollination: "Self-fruitful.", src: ["usask-sourcherry"] }
					]
				},
				mid: {
					rec: ["haskap-pr", "haskap2-pr", "saskatoon-pr"],
					options: [
						{ id: "haskap-pr", name: "Haskap (Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4. The first shrub to bloom (early May) and the first fruit (late June to early July); 1.2 to 2 m (4 to 6.5 ft) tall; space at least 1 m (3 ft). A grown shrub yields 3 to 4.5 kg (7 to 10 lb) a year.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "haskap2-pr", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first; some nurseries sell matched pairs in one pot.", pollination: "Needs a different, compatible haskap blooming at the same time.", src: ["usask-haskap"] },
						{ id: "saskatoon-pr", name: "Saskatoon (Thiessen, Honeywood, Smoky or Northline)", group: "Shrubs", detail: "Ripens mid to late July; bears from 3 to 5 years, best at 6 to 8. Space 1 to 1.5 m (3 to 5 ft); fills in to a hedge in five years. Keep it at least 2 km from native junipers (juniper rust).", pollination: "Self-fruitful; bees give more fruit.", src: ["usask-saskatoon"] },
						{ id: "saskatoon-small-pr", name: "Compact saskatoon (Pembina or Regent)", group: "Shrubs", detail: "Very little suckering; suits small urban gardens.", pollination: "Self-fruitful.", src: ["usask-saskatoon"] },
						{ id: "cutiepie-pr", name: "Cutie Pie dwarf sour cherry", group: "Shrubs", detail: "About 1.2 m (4 ft), very compact and extremely hardy; suckers a lot, good for a hedge.", pollination: "Self-compatible.", src: ["usask-sourcherry"] }
					]
				},
				ground: {
					rec: ["strawberry-pr", "strawberry-dn-pr", "strawberry-eb-pr"],
					options: [
						{ id: "strawberry-pr", name: "June-bearing strawberries (Annapolis, Cavendish, Kent or Bounty)", detail: "Fruit late June to early July for about 3 weeks. Plants 45 cm (18\") apart; straw mulch 10 cm (4\") around them, and a thick, loose layer of straw over the patch in late fall.", src: ["usask-strawberry"] },
						{ id: "strawberry-dn-pr", name: "Day-neutral strawberries (Tristar, Seascape or Fern)", detail: "Two crops: late June to early July, then August to freeze-up. Straw over them for winter.", src: ["usask-strawberry"] },
						{ id: "strawberry-eb-pr", name: "Ever-bearing strawberries (Ogallala or Fort Laramie)", detail: "Fruit from late June or early July until fall; smaller berries. Good in containers.", src: ["usask-strawberry"] }
					]
				},
				flowers: {
					rec: ["hyssop-pr", "bergamot-pr", "neaster-pr"],
					note: "Not for eating. From Pollinator Partnership Canada's Aspen Parkland guide (Red Deer, Edmonton, parts of Calgary, Lloydminster, North Battleford, Humboldt, Yorkton, Brandon). Winnipeg and the southern grasslands (Regina, Lethbridge, Medicine Hat) have their own guides.",
					noteSrc: ["p2-aspen"],
					options: [
						{ id: "hyssop-pr", name: "Lavender hyssop", latin: "Agastache foeniculum", group: "Flowers", detail: "July to August; bees, butterflies and hummingbirds.", helps: ["pol"], src: ["p2-aspen"] },
						{ id: "bergamot-pr", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "May to August; bees, butterflies and hummingbirds.", helps: ["pol"], src: ["p2-aspen"] },
						{ id: "neaster-pr", name: "New England aster", latin: "Symphyotrichum novae-angliae", group: "Flowers", detail: "August to October; bees and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-aspen"] },
						{ id: "blackeyed-pr", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "June to September; bees and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-aspen"] },
						{ id: "alexanders-pr", name: "Golden Alexander", latin: "Zizia aurea", group: "Flowers", detail: "April to June; butterflies and bees; a host plant.", helps: ["pol", "lh"], src: ["p2-aspen"] },
						{ id: "prairieclover-pr", name: "Purple prairie clover", latin: "Dalea purpurea", group: "Flowers", detail: "June to September; butterflies.", helps: ["pol"], src: ["p2-aspen"] },
						{ id: "blanket-pr", name: "Blanket flower", latin: "Gaillardia aristata", group: "Flowers", detail: "July to August; butterflies.", helps: ["pol"], src: ["p2-aspen"] },
						{ id: "coneflower-pr", name: "Narrow-leaved purple coneflower", latin: "Echinacea angustifolia", group: "Flowers", detail: "June to July; butterflies.", helps: ["pol"], src: ["p2-aspen"] },
						{ id: "showymilkweed-pr", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Flowers", detail: "June to August; bees and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-aspen"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-pr",
					recipes: [
						{ id: "spring-pr", name: "Peas, greens and roots", when: "Sow directly once the soil reaches 5 °C (41 °F); warm it first with row cover. Cabbage goes out as a transplant started 6 weeks before the last frost. Resow greens in June, radish and beets in July.", plants: [
							{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
							{ plant: "Lettuce", count: "1 row" },
							{ plant: "Spinach", count: "1 row" },
							{ plant: "Radishes", count: "1 row" },
							{ plant: "Beets or carrots", count: "1 row" },
							{ plant: "Cabbage", count: 2 }
						], src: ["usask-timeline"] }
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-pr",
					recipes: [
						{ id: "summer-pr", name: "Tomatoes, peppers and zucchini", when: "Transplants out once frost danger is over: tomatoes started 8 weeks before the last frost, peppers 10, zucchini 4.", plants: [
							{ plant: "Tomato", count: 2, note: "North edge." },
							{ plant: "Pepper", count: 2 },
							{ plant: "Zucchini", count: 1 },
							{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
						], src: ["usask-timeline", "umn-companion"] }
					]
				}
			},
			pests: [
				{ pest: "Birds", what: "Birds strongly favour haskaps and can strip a bush, unripe berries included; they go after saskatoons too.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\").", "Prop the net on poles and weigh the bottom edge down."], src: ["usask-haskap", "usask-saskatoon"] },
				{ pest: "Rabbits, mice and sunscald", what: "Rabbit damage can girdle a young tree's trunk and kill it; guards also stop mice and winter sunscald.", do: ["Put spiral guards on in fall, before damage starts; take sunscald guards off in spring.", "Or paint the lower trunk with diluted white latex paint against sunscald."], src: ["usask-apples"] },
				{ pest: "Saskatoon pests and juniper rust", what: "Saskatoon bud moth, saskatoon sawfly and woolly elm aphid; diseases include entomosporium leaf spot, fire blight and saskatoon-juniper rust. Deer and rabbits eat the bark.", do: ["Plant at least 2 km from native junipers.", "Use netting and wildlife fencing."], src: ["usask-saskatoon"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		bccoast: {
			name: "BC coast",
			country: "CA",
			zones: "Canadian 7a to 9a",
			where: "Coastal British Columbia: Vancouver, Burnaby, Surrey, Richmond, Delta, Langley, Abbotsford, Chilliwack, Mission, Squamish, Whistler, Victoria, Saanich, Nanaimo, Courtenay, Campbell River, Powell River, Prince Rupert, Kitimat, Terrace",
			summary: "BC's berry guide does the heavy lifting: every raspberry it recommends is for well-drained soil only, and Heritage, a fall raspberry, is recommended for mild coastal areas. Puget Reliance, Totem and Shuksan strawberries are recommended in all areas, and Seascape does best on Vancouver Island. The Lower Mainland's native fruit includes Pacific crabapple, salmonberry, red huckleberry and highbush blueberry.",
			src: ["bc-raspberry", "bc-strawberry", "p2-lowermainland"],
			places: [
				{ place: "Vancouver, Richmond, Delta, Victoria, Saanich, Oak Bay, Nanaimo", zone: "9a" },
				{ place: "Burnaby, Surrey, Coquitlam, New Westminster, Langley, Abbotsford, Chilliwack, Mission, Maple Ridge, White Rock, West Vancouver, Sooke", zone: "8b" },
				{ place: "Campbell River, Courtenay, Port Alberni, Powell River, Prince Rupert", zone: "8a" },
				{ place: "North Vancouver, Kitimat", zone: "7b" },
				{ place: "Whistler, Terrace", zone: "7a" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "Plant strawberries early in spring once the soil can be worked, usually mid-April to mid-May, and not into wet soil. Warm-season transplants (tomato, pepper, eggplant, squash and cucumber) can be hurt by long spells above freezing but below 10 °C (50 °F), and shouldn't be hardened off below 13 °C (55 °F). Cabbage-family crops can bolt or button after long spells below 10 °C.",
			timingSrc: ["bc-strawberry", "bc-vegplanting"],
			tiers: {
				trees: {
					rec: ["spartan-bcc", "golden-bcc", "lapins-bcc"],
					options: [
						{ id: "spartan-bcc", name: "Spartan apple", group: "Apples", kind: "apple", needs: "apple", detail: "BC grows it to very high quality, and it stores a long time.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "golden-bcc", name: "Golden Delicious apple", group: "Apples", kind: "apple", needs: "apple", detail: "A common pollinizer for other apples.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "mcintosh-bcc", name: "McIntosh apple", group: "Apples", kind: "apple", needs: "apple", detail: "On BC's variety list.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "lapins-bcc", name: "Lapins or Sweetheart sweet cherry", group: "Cherries", detail: "Self-fertile sweet cherries on BC's list.", pollination: "Self-fertile, but bees still matter.", src: ["bctfpg-cherry", "bctfpg-pollination"] },
						{ id: "pacificcrab-bcc", name: "Pacific crabapple", latin: "Malus fusca", group: "Native trees", kind: "apple", detail: "Native, 6 to 10 m (20 to 33 ft); blooms April to June for bees, flies and moths; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "bittercherry-bcc", name: "Bitter cherry", latin: "Prunus emarginata", group: "Native trees", detail: "Native, 1 to 15 m (3 to 50 ft); blooms April to June for bees; a host plant. Not for eating: grown for pollinators.", helps: ["pol", "lh"], src: ["p2-lowermainland"] }
					]
				},
				mid: {
					rec: ["raspsummer-bcc", "raspfall-bcc", "blueberry-bcc"],
					options: [
						{ id: "raspsummer-bcc", name: "Summer raspberry (Cascade Delight, Rudi or Saanich)", group: "Canes", detail: "Every raspberry BC recommends is for well-drained soil only. Cascade Delight: good winter hardiness and good field resistance to root rot. Rudi: good hardiness, aphid resistant. Saanich: spineless canes, good hardiness.", src: ["bc-raspberry"] },
						{ id: "raspfall-bcc", name: "Fall raspberry (Heritage or Autumn Britten)", group: "Canes", detail: "Every raspberry BC recommends is for well-drained soil only. Heritage is recommended for mild coastal areas; it's late and may need a tunnel. Autumn Britten is aphid resistant.", src: ["bc-raspberry"] },
						{ id: "blueberry-bcc", name: "Highbush blueberry", latin: "Vaccinium corymbosum", group: "Shrubs", detail: "2 to 3 m (6.5 to 10 ft); blooms May to June for bees.", helps: ["pol"], src: ["p2-lowermainland"] },
						{ id: "salmonberry-bcc", name: "Salmonberry", latin: "Rubus spectabilis", group: "Canes", detail: "Native, 1 to 3 m (3 to 10 ft); blooms March to June for bees and butterflies.", helps: ["pol"], src: ["p2-lowermainland"] },
						{ id: "huckleberry-bcc", name: "Red huckleberry", latin: "Vaccinium parvifolium", group: "Shrubs", detail: "Native, up to 6 m (20 ft); blooms April to June for bees and butterflies.", helps: ["pol"], src: ["p2-lowermainland"] },
						{ id: "redcurrant-bcc", name: "Redflower currant", latin: "Ribes sanguineum", group: "Shrubs", detail: "Native, 1 to 3 m (3 to 10 ft); blooms April to June for bees, hummingbirds and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "saskatoon-bcc", name: "Saskatoon serviceberry", latin: "Amelanchier alnifolia", group: "Shrubs", detail: "Native, 1 to 5 m (3 to 16 ft); blooms April to July for bees and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] }
					]
				},
				ground: {
					rec: ["strawberry-bcc", "strawberrydn-bcc", "wildstraw-bcc"],
					options: [
						{ id: "strawberry-bcc", name: "June-bearing strawberries (Puget Reliance, Totem or Shuksan)", detail: "Recommended in all areas. Shuksan is winter hardy and resists red stele; Puget Reliance is highly susceptible to leaf spot. About 30 cm (12\") between plants.", src: ["bc-strawberry"] },
						{ id: "strawberrydn-bcc", name: "Day-neutral strawberries (Seascape or Albion)", detail: "Seascape does best on Vancouver Island and can be a little seedy in the Fraser Valley; Albion gives high yields of firm fruit.", src: ["bc-strawberry"] },
						{ id: "wildstraw-bcc", name: "Virginia strawberry", latin: "Fragaria virginiana", detail: "Native; blooms May to August for bees, flies and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] }
					]
				},
				flowers: {
					rec: ["yarrow-bcc", "bergamot-bcc", "goldenrod-bcc"],
					note: "Not for eating. From Pollinator Partnership's Lower Mainland guide (Greater Vancouver, Abbotsford, Chilliwack, Powell River). Vancouver Island and the Gulf Islands have their own guides.",
					noteSrc: ["p2-lowermainland"],
					options: [
						{ id: "oceanspray-bcc", name: "Oceanspray", latin: "Holodiscus discolor", group: "Shrubs", detail: "June to August; bees, butterflies and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "yarrow-bcc", name: "Western yarrow", latin: "Achillea millefolium var. occidentalis", group: "Flowers", detail: "April to October; bees, flies and moths; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "bergamot-bcc", name: "Wild bergamot", latin: "Monarda fistulosa", group: "Flowers", detail: "May to August; bees, butterflies and hummingbirds.", helps: ["pol"], src: ["p2-lowermainland"] },
						{ id: "blackeyed-bcc", name: "Black-eyed Susan", latin: "Rudbeckia hirta", group: "Flowers", detail: "June to September; bees and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "goldenrod-bcc", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "September to October; bees, butterflies, moths, beetles and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "geranium-bcc", name: "Woolly geranium", latin: "Geranium erianthum", group: "Flowers", detail: "May to July; bees, flies and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "sunflower-bcc", name: "Maximilian sunflower", latin: "Helianthus maximiliani", group: "Flowers", detail: "August to September; bees, flies and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"] },
						{ id: "fireweed-bcc", name: "Fireweed", latin: "Chamerion angustifolium", group: "Flowers", detail: "June to September; bees, butterflies and moths.", helps: ["pol"], src: ["p2-lowermainland"] },
						{ id: "showymilkweed-bcc", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Flowers", detail: "June to August; bees and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-lowermainland"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-bcc",
					recipes: [
						{
							id: "spring-bcc",
							name: "Peas, greens and brassicas",
							when: "Early spring once the soil can be worked and isn't wet. Cabbage-family transplants can bolt or button after long spells below 10 °C (50 °F), so don't rush them out.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Lettuce", count: "1 row" },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Beets or carrots", count: "1 row" },
								{ plant: "Cabbage", count: 2 }
							],
							src: ["bc-strawberry", "bc-vegplanting"]
						}
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-bcc",
					recipes: [
						{
							id: "summer-bcc",
							name: "Tomatoes, peppers and zucchini",
							when: "Wait for steady weather above 10 °C (50 °F): long cool spells hurt tomato, pepper and squash transplants, and they shouldn't be hardened off below 13 °C (55 °F).",
							plants: [
								{ plant: "Tomato", count: 2, note: "North edge." },
								{ plant: "Pepper", count: 2 },
								{ plant: "Zucchini", count: 1 },
								{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
							],
							src: ["bc-vegplanting", "umn-companion"]
						}
					]
				}
			},
			pests: [
				{ pest: "Aphids and strawberry viruses", what: "Aphids spread strawberry viruses even after a short feed.", do: ["Check weekly from early April, including the undersides of new folded leaves."], src: ["bc-strawberry"] },
				{ pest: "Verticillium wilt", what: "A soil disease that builds up where strawberries, raspberries, potatoes, peppers or tomatoes grew in the last four or five years.", do: ["Put new strawberries where none of those crops has grown for at least five years."], src: ["bc-strawberry"] },
				{ pest: "Lygus bugs", what: "BC's guide calls them the most serious cause of misshapen strawberries.", do: ["Watch the patch from bloom on."], src: ["bc-strawberry"] },
				{ pest: "Raspberry root rot", what: "Wet soil kills raspberry roots.", do: ["Plant only in well-drained soil.", "Cascade Delight has good field resistance."], src: ["bc-raspberry"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		bcinterior: {
			name: "BC interior",
			country: "CA",
			zones: "Canadian 3a to 7b",
			where: "Interior British Columbia south of 57° N: Kelowna, Vernon, Penticton, Kamloops, Salmon Arm, Nelson, Castlegar, Rossland, Cranbrook, Kimberley, Golden, Merritt, Princeton, Williams Lake, Quesnel, Prince George, Fort St. John",
			summary: "BC's tree fruit heartland. The BC Tree Fruit Production Guide: Spartan grows to very high quality here and stores long; Lapins and Sweetheart are self-fertile sweet cherries; Redhaven is the standard peach; Japanese plums need a Japanese pollinizer and European plums a European one. Further north (Prince George, Fort St. John) it's zone 3 to 4: lean on haskaps, saskatoons and the U of S cherries.",
			src: ["bctfpg-apple", "bctfpg-cherry", "bctfpg-peach", "bctfpg-pollination", "usask-haskap"],
			places: [
				{ place: "Nelson, Castlegar, Nakusp", zone: "7b" },
				{ place: "Kelowna, Vernon, Penticton", zone: "7a" },
				{ place: "Kamloops, Salmon Arm", zone: "6b" },
				{ place: "Rossland", zone: "6a" },
				{ place: "Merritt, Princeton", zone: "5b" },
				{ place: "Cranbrook, Kimberley, Golden", zone: "5a" },
				{ place: "Prince George, Quesnel, Williams Lake, Sparwood", zone: "4b" },
				{ place: "Fort St. John", zone: "3a" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "Plant strawberries early in spring once the soil can be worked, usually mid-April to mid-May. Warm-season transplants (tomato, pepper, eggplant, squash and cucumber) can be hurt by long spells above freezing but below 10 °C (50 °F), and shouldn't be hardened off below 13 °C (55 °F). Cabbage-family crops can bolt or button after long spells below 10 °C. Count indoor starts from your last frost: onions and celery 12 weeks before it, peppers 10, tomatoes 8, cabbage, broccoli and cauliflower 6, squash and melons 4.",
			timingSrc: ["bc-strawberry", "bc-vegplanting", "usask-timeline"],
			tiers: {
				trees: {
					rec: ["spartan-bci", "golden-bci", "lapins-bci"],
					options: [
						{ id: "spartan-bci", name: "Spartan apple", group: "Apples", kind: "apple", needs: "apple", detail: "BC grows it to very high quality, and it stores a long time.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "golden-bci", name: "Golden Delicious apple", group: "Apples", kind: "apple", needs: "apple", detail: "A common pollinizer for other apples.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "mcintosh-bci", name: "McIntosh apple", group: "Apples", kind: "apple", needs: "apple", detail: "On BC's variety list.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "gala-bci", name: "Gala apple", group: "Apples", kind: "apple", needs: "apple", detail: "Fruit can be small; susceptible to powdery mildew, apple scab and fire blight.", pollination: "Needs a pollinizer: a different apple blooming at the same time. Triploid apples have sterile pollen and can't pollinate others.", src: ["bctfpg-apple", "bctfpg-pollination"] },
						{ id: "lapins-bci", name: "Lapins or Sweetheart sweet cherry", group: "Cherries", detail: "Self-fertile sweet cherries on BC's list.", pollination: "Self-fertile, but bees still matter.", src: ["bctfpg-cherry", "bctfpg-pollination"] },
						{ id: "redhaven-bci", name: "Redhaven peach", group: "Peaches", detail: "The standard peach in BC.", src: ["bctfpg-peach"] },
						{ id: "tomcot-bci", name: "Tomcot apricot", group: "Apricots and plums", detail: "Partly self-fruitful; not very winter hardy.", pollination: "Partly self-fruitful.", src: ["bctfpg-apricot"] },
						{ id: "plums-bci", name: "Santa Rosa and Shiro plums (plant both)", group: "Apricots and plums", detail: "BC's guide plants these Japanese plums together.", pollination: "Japanese plums need a Japanese pollinizer.", src: ["bctfpg-plum", "bctfpg-pollination"] },
						{ id: "pear-bci", name: "Bartlett or Bosc pear", group: "Pears", kind: "pear", needs: "pear", detail: "Both are susceptible to fire blight.", pollination: "Most pears need a pollinizer variety.", src: ["bctfpg-pear", "bctfpg-pollination"] },
						{ id: "sourcherry-bci", name: "Dwarf sour cherry (Carmine Jewel, Juliet or Crimson Passion)", group: "Cherries", detail: "U of S shrub cherries about 1.75 to 2 m (6 to 7 ft) tall, ripening in August. Grow them as shrubs: tree forms are less cold hardy. Space 1.5 to 2 m (5 to 7 ft).", pollination: "Self-compatible: one plant sets fruit.", src: ["usask-sourcherry"] }
					]
				},
				mid: {
					rec: ["saskatoon-bci", "haskap-bci", "haskap2-bci"],
					options: [
						{ id: "saskatoon-bci", name: "Saskatoon (Thiessen, Honeywood, Smoky or Northline)", group: "Shrubs", detail: "Ripens mid to late July; bears from 3 to 5 years. Space 1 to 1.5 m (3 to 5 ft). Keep it at least 2 km from native junipers (juniper rust).", pollination: "Self-fruitful; bees give more fruit.", src: ["usask-saskatoon"] },
						{ id: "haskap-bci", name: "Haskap (two of Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4, no winter protection needed. The first shrub to bloom and the first fruit to ripen (late June to early July). 1.2 to 2 m (4 to 6.5 ft) tall; space at least 1 m (3 ft). Net before the berries colour: birds strip them.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "haskap2-bci", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first one; some nurseries sell matched pairs in one pot.", pollination: "Needs a different, compatible haskap blooming at the same time; both bear fruit.", src: ["usask-haskap"] },
						{ id: "raspberry-bci", name: "Summer raspberry (Cascade Delight or Rudi)", group: "Canes", detail: "Every raspberry BC recommends is for well-drained soil only. Both have good hardiness; Rudi is aphid resistant.", src: ["bc-raspberry"] },
						{ id: "chokecherry-bci", name: "Chokecherry", latin: "Prunus virginiana", group: "Shrubs", detail: "Native, 6 to 10 m (20 to 33 ft); blooms March to May for bees, butterflies and moths; a host plant.", helps: ["pol", "lh"], src: ["p2-thompson"] },
						{ id: "waxcurrant-bci", name: "Wax currant", latin: "Ribes cereum", group: "Shrubs", detail: "Native, 0.5 to 1.5 m (1.5 to 5 ft); blooms February to March for bees and flies; a host plant.", helps: ["pol", "lh"], src: ["p2-thompson"] },
						{ id: "oregongrape-bci", name: "Tall Oregon-grape", latin: "Mahonia aquifolium", group: "Shrubs", detail: "Native, 0.5 to 2.5 m (1.5 to 8 ft); blooms March to April for bees and butterflies.", helps: ["pol"], src: ["p2-thompson"] }
					]
				},
				ground: {
					rec: ["honeoye-bci", "strawberry-bci", "strawberrydn-bci"],
					options: [
						{ id: "honeoye-bci", name: "Honeoye strawberry", detail: "Has done well in the Okanagan.", src: ["bc-strawberry"] },
						{ id: "strawberry-bci", name: "June-bearing strawberries (Puget Reliance, Totem or Shuksan)", detail: "Recommended in all areas of BC. About 30 cm (12\") between plants.", src: ["bc-strawberry"] },
						{ id: "strawberrydn-bci", name: "Albion day-neutral strawberry", detail: "High yields of firm fruit.", src: ["bc-strawberry"] },
						{ id: "kinnikinnick-bci", name: "Kinnikinnick", latin: "Arctostaphylos uva-ursi", detail: "Native, 5 to 15 cm (2 to 6\"); blooms March to May for bees and butterflies; a host plant. Grown for pollinators.", helps: ["pol", "lh"], src: ["p2-thompson"] }
					]
				},
				flowers: {
					rec: ["blanket-bci", "beebalm-bci", "yarrow-bci"],
					note: "Not for eating. From Pollinator Partnership Canada's Thompson-Okanagan Plateau guide (Penticton, Kelowna, Vernon, Kamloops). The Kootenays and the Cariboo have their own guides.",
					noteSrc: ["p2-thompson"],
					options: [
						{ id: "blanket-bci", name: "Blanketflower", latin: "Gaillardia aristata", group: "Flowers", detail: "May to October; bees, beetles and butterflies.", helps: ["pol"], src: ["p2-thompson"] },
						{ id: "beebalm-bci", name: "Wild bee balm", latin: "Monarda fistulosa", group: "Flowers", detail: "July to August; bees and other insects.", helps: ["pol"], src: ["p2-thompson"] },
						{ id: "yarrow-bci", name: "Common yarrow", latin: "Achillea millefolium", group: "Flowers", detail: "April to July; bees, beetles and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-thompson"] },
						{ id: "showyaster-bci", name: "Showy aster", latin: "Eurybia conspicua", group: "Flowers", detail: "August to September; bees and butterflies; a host plant.", helps: ["pol", "lh"], src: ["p2-thompson"] },
						{ id: "flax-bci", name: "Lewis blue flax", latin: "Linum lewisii", group: "Flowers", detail: "June to August; bees and flies.", helps: ["pol"], src: ["p2-thompson"] },
						{ id: "fireweed-bci", name: "Fireweed", latin: "Chamaenerion angustifolium", group: "Flowers", detail: "June to August; bees and hummingbirds.", helps: ["pol"], src: ["p2-thompson"] },
						{ id: "goldenrod-bci", name: "Canada goldenrod", latin: "Solidago canadensis", group: "Flowers", detail: "August to October; bees and other insects.", helps: ["pol"], src: ["p2-thompson"] },
						{ id: "balsamroot-bci", name: "Arrow-leaved balsamroot", latin: "Balsamorhiza sagittata", group: "Flowers", detail: "March to April; bees and flies.", helps: ["pol"], src: ["p2-thompson"] },
						{ id: "milkweed-bci", name: "Showy milkweed", latin: "Asclepias speciosa", group: "Flowers", detail: "May to June; butterflies and hummingbirds; a host plant.", helps: ["pol", "lh"], src: ["p2-thompson"], caution: "The whole plant is poisonous to people and pets, with severe nervous-system effects, and NC State lists milkweed as toxic to poultry. Keep it away from small children and out of the flock's run.", cautionSrc: ["ucanr-8560", "ncsu-poultry-toxic"] }
					]
				}
			},
			beds: {
				a: {
					label: "Bed A: cool season",
					rec: "spring-bci",
					recipes: [
						{
							id: "spring-bci",
							name: "Peas, greens and brassicas",
							when: "Early spring once the soil can be worked. Cabbage-family transplants can bolt or button after long spells below 10 °C (50 °F), and cabbage starts go in 6 weeks before the last frost.",
							plants: [
								{ plant: "Peas", count: "1 row", note: "North edge, on a trellis." },
								{ plant: "Lettuce", count: "1 row" },
								{ plant: "Spinach", count: "1 row" },
								{ plant: "Radishes", count: "1 row" },
								{ plant: "Beets or carrots", count: "1 row" },
								{ plant: "Cabbage", count: 2 }
							],
							src: ["bc-strawberry", "bc-vegplanting", "usask-timeline"]
						}
					]
				},
				b: {
					label: "Bed B: warm season",
					rec: "summer-bci",
					recipes: [
						{
							id: "summer-bci",
							name: "Tomatoes, peppers and zucchini",
							when: "Out once frost danger is over and nights stay above about 10 °C (50 °F); tomatoes started 8 weeks before the last frost, peppers 10, zucchini 4.",
							plants: [
								{ plant: "Tomato", count: 2, note: "North edge." },
								{ plant: "Pepper", count: 2 },
								{ plant: "Zucchini", count: 1 },
								{ plant: "Basil", count: 3, note: "Between the tomatoes (thrips)." }
							],
							src: ["bc-vegplanting", "usask-timeline", "umn-companion"]
						}
					]
				}
			},
			pests: [
				{ pest: "Fire blight, scab and powdery mildew", what: "Gala is susceptible to all three; Bartlett and Bosc pears to fire blight.", do: ["Pick Spartan or another less susceptible apple over Gala for a low-spray garden."], src: ["bctfpg-apple", "bctfpg-pear"] },
				{ pest: "Aphids and strawberry viruses", what: "Aphids spread strawberry viruses even after a short feed.", do: ["Check weekly from early April, including the undersides of new folded leaves."], src: ["bc-strawberry"] },
				{ pest: "Birds on haskaps and saskatoons", what: "Birds strongly favour haskaps and can strip a bush, unripe berries included.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\").", "Prop the net on poles and weigh the bottom edge down so birds can't get under."], src: ["usask-haskap", "usask-saskatoon"] },
				{ pest: "Rabbits, mice and sunscald", what: "Rabbit damage can girdle a young tree's trunk and kill it; guards also stop mice and winter sunscald.", do: ["Put spiral guards on in fall, before damage starts.", "Or paint the lower trunk with diluted white latex paint against sunscald."], src: ["usask-apples"] },
				{ pest: "Saskatoon pests and juniper rust", what: "Saskatoon bud moth, saskatoon sawfly and woolly elm aphid; diseases include entomosporium leaf spot, fire blight and saskatoon-juniper rust. Deer and rabbits eat the bark.", do: ["Plant at least 2 km from native junipers.", "Use netting and wildlife fencing."], src: ["usask-saskatoon"] }
			],
			companions: [
				{ pair: "Basil and French marigold with tomatoes", effect: "Fewer thrips on the tomatoes.", evidence: "Research-backed", src: ["umn-companion"] }
			],
			medicine: []
		},
		north: {
			name: "The North",
			country: "CA",
			zones: "Canadian 0a to 2a",
			where: "Yukon, the Northwest Territories, Nunavut, Labrador (A0P, A0R) and the parts of the western provinces colder than Canadian zone 2: Whitehorse, Dawson, Yellowknife, Hay River, Inuvik, Iqaluit, Labrador City",
			summary: "The NWT gardening manual sorts crops into frost-tolerant (cabbage, cauliflower, beets, carrots, turnips, lettuce, radishes, onions, potatoes, Brussels sprouts) and frost-sensitive (tomatoes, cucumbers, peppers, cantaloupes, beans, peas). A garden near water can gain up to three weeks of season. For fruit: the hardiest apples from Yukon trials, and haskaps.",
			src: ["nwt-northernlights", "usask-apples", "usask-haskap"],
			places: [
				{ place: "Fort Liard", zone: "2a" },
				{ place: "Whitehorse, Yellowknife, Hay River", zone: "1b" },
				{ place: "Dawson", zone: "0b" },
				{ place: "Labrador City, Thompson", zone: "1a" },
				{ place: "Chisasibi", zone: "1b" }
			],
			placesSrc: ["nrcan-municipality"],
			timing: "Set out frost-sensitive crops (tomatoes, cucumbers, peppers, beans) after frost danger has passed and the soil has warmed; cabbage goes out as a transplant around late May or early June. Sow radishes weekly to mid-August and beans every 2 to 4 weeks to late August. Long days make lettuce bolt, so plant it later in summer. Pick all mature green tomatoes the day before the first expected frost.",
			timingSrc: ["nwt-northernlights"],
			bedBuild: "Warm the soil with clear plastic mulch (black also stops weeds). Hotcaps give about 2 to 3 degrees of frost protection (water first, cut vents, take them off by mid-June); a clear plastic tunnel on wire hoops over plastic mulch gives about one degree, more with a blanket thrown over on frosty nights. Put windbreaks at least 6 m (20 ft) from the garden edge.",
			bedBuildSrc: ["nwt-northernlights"],
			tiers: {
				trees: {
					rec: ["noret-no", "trailman-no", "rescue-no"],
					note: "In the far north, expect to protect blooms from frost and wrap trees for winter; prune to a multi-stemmed shrub for hardiness. Plant two different apples no more than 30 m (100 ft) apart.",
					noteSrc: ["usask-apples"],
					options: [
						{ id: "noret-no", name: "Noret apple", group: "Apples", kind: "apple", needs: "apple", detail: "Ultra hardy in Yukon trials (Klondike Valley Nursery): should survive and fruit most years without winter protection in sheltered sites such as downtown Whitehorse; wrap it in colder, exposed spots.", pollination: "Needs a different apple or crabapple within 30 m (100 ft).", src: ["usask-apples"] },
						{ id: "trailman-no", name: "Trailman crabapple", group: "Apples", kind: "apple", needs: "apple", detail: "Ultra hardy in Yukon trials; same notes as Noret.", pollination: "Needs a different apple or crabapple within 30 m (100 ft).", src: ["usask-apples"] },
						{ id: "rescue-no", name: "Rescue crabapple", group: "Apples", kind: "apple", needs: "apple", detail: "Ultra hardy in Yukon trials; tart but sweet and crisp.", pollination: "Needs a different apple or crabapple within 30 m (100 ft).", src: ["usask-apples"] },
						{ id: "hardy-no", name: "Norland, Parkland, Michelin, PF12 or Prairie Sun apple", group: "Apples", kind: "apple", needs: "apple", detail: "Hardy in Yukon trials: grow and bear in warm, sheltered southern and central sites with winter protection.", pollination: "Needs a different apple or crabapple within 30 m (100 ft).", src: ["usask-apples"] }
					]
				},
				mid: {
					rec: ["haskap-no", "haskap2-no", "cutiepie-no"],
					options: [
						{ id: "haskap-no", name: "Haskap (Tundra, Borealis, Indigo Gem, Aurora or Honeybee)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Rated for Canadian zones 1 to 4, no winter protection needed; the first fruit of the year. Net it: birds strip the bushes.", pollination: "Needs a different, compatible haskap blooming at the same time.", src: ["usask-haskap"] },
						{ id: "haskap2-no", name: "Second haskap (a compatible partner variety)", group: "Shrubs", kind: "haskap", needs: "haskap", detail: "Pick a variety listed as compatible with your first.", pollination: "Needs a different, compatible haskap blooming at the same time.", src: ["usask-haskap"] },
						{ id: "cutiepie-no", name: "Cutie Pie dwarf sour cherry", group: "Shrubs", detail: "About 1.2 m (4 ft), very compact and extremely hardy; may be worth trying in zone 1, though it needs more trials.", pollination: "Self-compatible.", src: ["usask-sourcherry"] }
					]
				},
				ground: {
					rec: ["strawberry-no", "potato-no", "turnip-no"],
					options: [
						{ id: "strawberry-no", name: "June-bearing strawberries (Annapolis, Cavendish, Kent or Bounty)", detail: "Recommended for the far north. Straw over the patch for winter.", src: ["usask-strawberry"] },
						{ id: "potato-no", name: "Potato patch (Norland, Warba or Norgold Russet)", detail: "Frost-tolerant crop; plants 25 to 30 cm (10 to 12\") apart in rows 60 to 90 cm (24 to 36\") apart.", src: ["nwt-northernlights"] },
						{ id: "turnip-no", name: "Turnips", detail: "Frost tolerant; plant in spring, late summer or fall.", src: ["nwt-northernlights"] }
					]
				},
				flowers: {
					rec: [],
					note: "Not for eating. No pollinator plant guide for the North yet.",
					options: []
				}
			},
			beds: {
				a: {
					label: "Bed A: hardy crops",
					rec: "hardy-no",
					recipes: [
						{ id: "hardy-no", name: "Peas, roots, radishes and cabbage", when: "Cabbage transplants around late May or early June; radishes weekly until mid-August.", plants: [
							{ plant: "Peas (Sugar Sprint, Little Marvel or Laxton's Progress)", count: "1 row", spacing: "2.5 cm (1\")", note: "North edge." },
							{ plant: "Carrots", count: "1 row" },
							{ plant: "Beets", count: "1 row", spacing: "10 cm (4\") after thinning" },
							{ plant: "Radishes (Cherry Belle, French Breakfast or Saxa)", count: "1 row", spacing: "5 to 8 cm (2 to 3\")" },
							{ plant: "Cabbage", count: 2, spacing: "45 cm (18\")" }
						], src: ["nwt-northernlights"] }
					]
				},
				b: {
					label: "Bed B: protected warm crops",
					rec: "tunnel-no",
					recipes: [
						{ id: "tunnel-no", name: "Tunnel tomatoes, beans and squash", when: "After frost danger, under a plastic tunnel over clear plastic mulch. Pick mature green tomatoes the day before the first expected frost.", plants: [
							{ plant: "Tomato (Early Sub-Arctic, Sub-Arctic Plenty or Swift)", count: 2, note: "North edge." },
							{ plant: "Bush beans", count: "1 row", spacing: "5 to 10 cm (2 to 4\")" },
							{ plant: "Summer squash", count: 1, note: "Plant by about mid-July." }
						], src: ["nwt-northernlights"] }
					]
				}
			},
			pests: [
				{ pest: "Root maggots", what: "Attack turnips and other roots and brassicas.", do: ["Keep the garden clean and the plants healthy.", "Pull and destroy turnip plants after harvest."], src: ["nwt-northernlights"] },
				{ pest: "Flea beetles", what: "Chew small holes in brassica leaves.", do: ["Clear plant debris in fall.", "Keep plants watered; a mild soapy-water spray helps."], src: ["nwt-northernlights"] },
				{ pest: "Cutworms", what: "Cut transplants off at the soil.", do: ["Put a paper-cup collar around each transplant."], src: ["nwt-northernlights"] },
				{ pest: "Slugs", what: "Worse in damp, mulched spots.", do: ["Lay boards between the rows overnight and collect the slugs in the morning.", "A barrier of coarse sand or crushed eggshells deters them."], src: ["nwt-northernlights"] },
				{ pest: "Birds on haskaps", what: "Birds strongly favour haskaps.", do: ["Net before the berries colour, with mesh no bigger than 1.25 cm (1/2\")."], src: ["usask-haskap"] }
			],
			companions: [],
			medicine: []
		}
	}
};
