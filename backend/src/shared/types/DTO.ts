import type z from "zod";
import type {
	createPlantSchema,
	getPlantsAttributeSchema,
	replacePlantSchema,
	updatePlantSchema,
} from "../schemas/dto.js";

export type GetPlantsAttribute = z.infer<typeof getPlantsAttributeSchema>;

export type CreatePlant = z.infer<typeof createPlantSchema>;

export type ReplacePlant = z.infer<typeof replacePlantSchema>;

export type UpdatePlant = z.infer<typeof updatePlantSchema>;
