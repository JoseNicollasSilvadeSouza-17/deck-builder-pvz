const SOURCES = [
	"PVZ_1",
	"PVZ_2",
	"PVZ_GW",
	"PVZ_GW2",
	"PVZ_HEROES",
	"PVZ_SPINOFFS",
	"PVZ_REFLOURISHED",
	"PVZ_MOD",
	"FANMADE",
] as const;

const TIERS = ["META", "GOAT", "CHAD", "MEDIOCRE", "BAD", "EMPTY"] as const;

const TAGS = [
	...SOURCES,
	"PEAS",
	"MUSHROOMS",
	"FLOWERS",
	"FRUITS",
	"WATERMELON",
	"JALAPEÑO",
	"TREE",
	...TIERS,
	"EXPENSIVE",
	"AMPHIBIOUS",
] as const;

export default TAGS;
