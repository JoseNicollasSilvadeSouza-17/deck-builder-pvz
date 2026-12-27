import z from "zod";
import plantSchema from "./plant.schema.js";
import type { TupleEight } from "../types/arrays.type.js";
import type { Plant } from "../types/Plant.type.js";

const deckSchema = z.object({
	name: z.string().trim().min(2),
	author: z.string().trim().min(2),
	plants: z.array(plantSchema).max(8).transform((value) => value as TupleEight<Plant>),
	// postUrl: z.string().trim().min(2).optional()
});

export default deckSchema;
