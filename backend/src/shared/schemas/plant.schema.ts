import z from "zod";
import FAMILY from "../constants/family.constant.js";
import RECHARGE from "../constants/recharge.constant.js";
import CATEGORY from "../constants/category.constant.js";
import {
	costSchema,
	idSchema,
	skillsSchema,
	tagsSchema,
} from "./attributes.schema.js";

const plantSchema = z.object({
	id: idSchema,
	name: z.string().trim().min(2, "Name must be at least 2 characters long"),
	description: z
		.string()
		.trim()
		.min(2, "Description must be at least 2 characters long"),
	skills: skillsSchema,
	cost: costSchema,
	family: z.array(z.enum(FAMILY)),
	category: z.array(z.enum(CATEGORY)).min(1).max(3),
	tags: tagsSchema.default([]),
	sizeTile: z.literal([1, 2]).default(1),
	recharge: z.enum(RECHARGE),
});

export default plantSchema;
