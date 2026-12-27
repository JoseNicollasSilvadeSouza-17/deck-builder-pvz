import type z from "zod";
import type deckSchema from "../schemas/deck.schema.js";

export type IDeck = z.infer<typeof deckSchema>;
