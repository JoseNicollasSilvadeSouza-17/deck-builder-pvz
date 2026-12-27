import z from "zod";
import type urlSchema from "../schemas/url.schema";

export type Url = z.infer<typeof urlSchema>;
