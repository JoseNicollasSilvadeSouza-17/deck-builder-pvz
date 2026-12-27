import z from "zod";

const urlSchema = z.string().trim().min(2).pipe(z.url("URL invalid"));

export default urlSchema;