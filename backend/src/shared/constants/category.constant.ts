const EXTRA = [
	"HAZARD",
	"LAWNMOWER",
	"MINT"
] as const;

/**
 * Category schema plants
 * 
 * - AOE: Area of Effect
 * - SHOOTER: Shoots projectiles
 * - DEFENSIVE: Defensive abilities
 * - SUPPORT: Support abilities
 * - PRODUCER: Produces resources
 * - LOBBER: Lobber abilities
 * - MELEE: Melee abilities
 * - CONTROL: Control crowd abilities
 * - SUPPORT: Support abilities
 * - INSTANT_USE: Instant use abilities
 * - ENVIRONMENT: Environmental abilities
 * - MANUAL: Manual abilities
 * - HAZARD: Hazard abilities
 * - LAWNMOWER: Lawnmower abilities
 * - MINT: Mint abilities
 * 
 * @example
 * ```ts
 * const peashooter: (typeof CATEGORY)[number] = "SHOOTER";
 * ```
 */

const CATEGORY = [
	"AOE",
	"SHOOTER",
	"DEFENSIVE",
	"SUPPORT",
	"PRODUCER",
	"LOBBER",
	"MELEE",
	"CONTROL",
	"SUPPORT",
	"INSTANT_USE",
	"ENVIRONMENT",
	"MANUAL",
	...EXTRA
] as const;

export default CATEGORY;