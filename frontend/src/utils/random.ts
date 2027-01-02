import type { Random } from "@/shared/types/random.type";

function getRandom({ min, max }: Random) {
	return Math.floor(Math.random() * (max - min + 1) + min);
}

export { getRandom };
