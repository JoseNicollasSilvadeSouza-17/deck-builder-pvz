import type { Plant } from "../shared/types/Plant.type.js";
import type { IDeck } from "../shared/types/Deck.type.js";
import type { TupleEight } from "../shared/types/arrays.type.js";

export default class Deck {
	private name: string;
	private author: string;
	private plants: TupleEight<Plant>;

	constructor({ name, author, plants }: IDeck) {
		this.name = name;
		this.author = author;
		this.plants = this.validatePlants(plants);
	}

	validatePlants(plants: TupleEight<Plant>) {
		let countMint = 0;

		plants.forEach((plant) => {
			if (plant.category.includes("MINT")) {
				countMint++;

				if (countMint > 1) {
					throw new Error("Deck not 2 or more mints");
				}
			}
		});

		return plants;
	}
}
