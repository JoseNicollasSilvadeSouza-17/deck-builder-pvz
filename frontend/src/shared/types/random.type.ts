import type z from "zod";
import type { randomSchema } from "../schemas/random.schema";

export type Random = z.infer<typeof randomSchema>;
