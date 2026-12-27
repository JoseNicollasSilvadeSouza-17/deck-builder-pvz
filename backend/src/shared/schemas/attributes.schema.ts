import z from "zod";
import TAGS from "../constants/tags.constant.js";

const idSchema = z.number().int().positive().brand<"PlantId">();

const idCheckSchema = z.coerce.number().int().positive().brand<"PlantId">();

const nameCheckSchema = z.coerce.string().trim().min(2);

const skillsSchema = z.array(
	z
		.string()
		.trim()
		.min(2, "Skills must be at least 2 characters long")
		.default("None"),
);

const costSchema = z.object({
	sun: z.number().int().nonnegative().max(10000),
	lifeSupportSystem: z.number().int().nonnegative().max(100).optional(),
});

const tagsSchema = z.array(z.union([z.enum(TAGS), z.string().trim().min(2)]));

export {
	idSchema,
	idCheckSchema,
	nameCheckSchema,
	skillsSchema,
	costSchema,
	tagsSchema,
};
