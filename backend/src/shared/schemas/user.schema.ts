import z from "zod";
import deckSchema from "./deck.schema.js";

const userSchema = z.object({
	name: z.string().trim().min(2),
	deck: z.array(deckSchema),
});

export default userSchema;
