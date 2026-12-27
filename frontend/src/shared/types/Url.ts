import type z from "zod";
import type urlSchema from "../schemas/url";

export type Url = z.infer<typeof urlSchema>;
