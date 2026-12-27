/**
 * Family schema plants
 *
 * - FILA: Filamentous abilities
 * - REINFORCE: Reinforcing abilities
 * - BOMBARD: Bombard abilities
 * - ARMA: Armed abilities
 * - CONTAIN: Containment abilities
 * - SPEAR: Spear abilities
 * - PEPPER: Pepper abilities
 * - ENCHANT: Enchanting abilities
 * - WINTER: Winter abilities
 * - APPEASE: Appeasing abilities
 * - AIL: Ailing abilities
 * - ENFORCE: Enforcing abilities
 * - CONCEAL: Concealing abilities
 * - ENLIGHTEN: Enlightening abilities
 * - AQUA: Aquatic abilities
 * - AERO: Aerodynamic abilities
 * - COS: Cosmic abilities
 * - NONE: None family
 *
 * @example
 * ```ts
 * const peashooter: (typeof FAMILY)[number] = "APPEASE";
 * ```
 */

const FAMILY = [
	"FILA",
	"REINFORCE",
	"BOMBARD",
	"ARMA",
	"CONTAIN",
	"SPEAR",
	"PEPPER",
	"ENCHANT",
	"WINTER",
	"APPEASE",
	"AIL",
	"ENFORCE",
	"CONCEAL",
	"ENLIGHTEN",
	"AQUA",
	"AERO",
	"COS",
	"NONE"
] as const;

export default FAMILY;
