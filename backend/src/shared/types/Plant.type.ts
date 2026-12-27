import type z from "zod";
import type plantSchema from "../schemas/plant.schema.js";

export type Plant = z.infer<typeof plantSchema>;
