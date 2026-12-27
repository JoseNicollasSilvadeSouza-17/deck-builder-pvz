import type z from "zod";
import type { idSchema } from "../schemas/attributes.schema.js";

export type PlantId = z.infer<typeof idSchema>;
