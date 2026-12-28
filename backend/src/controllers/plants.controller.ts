import type { Request, Response } from "express";
import PlantsRepository from "../repositories/plants.repositorie.js";
import {
	idCheckSchema,
	nameCheckSchema,
} from "../shared/schemas/attributes.schema.js";
import type { PlantId } from "../shared/types/attributes.type.js";
import { createPlantSchema, replacePlantSchema, updatePlantSchema } from "../shared/schemas/dto.js";
import type { CreatePlant, ReplacePlant, UpdatePlant } from "../shared/types/DTO.js";
// import { getPlantsAttributeSchema } from "../shared/schema/dto.js";
// import type { GetPlantsAttribute } from "../shared/types/DTO.js";

const plantsRepository = new PlantsRepository();

export default class PlantsController {
	async getPlants(req: Request, res: Response) {
		const plantsData = await plantsRepository.getAllPlants();

		if (!plantsData) return res.sendStatus(404);

		return res.json(plantsData);
	}

	// async getPlantsAttribute(req: Request, res: Response) {
	// 	console.log(10)
	// 	const attribute: GetPlantsAttribute = getPlantsAttributeSchema.parse(req.query);

	// 	const plantsData = await plantsRepository.getPlantsByAttribute(attribute);

	// 	if (!plantsData) return res.sendStatus(404);
	// 	console.log(attribute);

	// 	return res.json(plantsData);
	// }

	async getPlantsCount(req: Request, res: Response) {
		const count = await plantsRepository.getPlantsCount();

		if (count < 0) return res.sendStatus(404);

		return res.json({ count });
	}

	async getPlantById(req: Request, res: Response) {
		const id: PlantId = idCheckSchema.parse(req.params.id);
		const plantData = await plantsRepository.getPlantById(id);

		if (!plantData) return res.sendStatus(404);

		return res.json(plantData);
	}

	async getPlantByName(req: Request, res: Response) {
		const name = nameCheckSchema.parse(req.params.name);
		const plantData = await plantsRepository.getPlantByName(name);

		if (!plantData) return res.sendStatus(404);

		return res.json(plantData);
	}

	async postPlant(req: Request, res: Response) {
		const plantData: CreatePlant = createPlantSchema.parse(req.body);
		const plant = plantsRepository.addPlant(plantData);

		if (!plant) return res.sendStatus(404);

		return res.json(plant);
	}

	async putPlant(req: Request, res: Response) {
		const id: PlantId = idCheckSchema.parse(req.params.id);
		const plantData: ReplacePlant = replacePlantSchema.parse(req.body);
		const plant = plantsRepository.replacePlant(id, plantData);

		if (!plant) return res.sendStatus(404);

		return res.json(plant);
	}

	async patchPlant(req: Request, res: Response) {
		const id: PlantId = idCheckSchema.parse(req.params.id);
		const plantData: UpdatePlant = updatePlantSchema.parse(req.body);
		const plant = plantsRepository.updatePlant(id, plantData);

		if (!plant) return res.sendStatus(404);

		return res.json(plant);
	}

	async deletePlant(req: Request, res: Response) {
		const id: PlantId = idCheckSchema.parse(req.params.id);
		const plantData = plantsRepository.removePlant(id);

		if (!plantData) return res.sendStatus(404);

		return res.json(plantData);
	}
}
