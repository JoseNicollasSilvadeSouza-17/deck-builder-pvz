import prisma from "../config/prisma.js";
import type { PlantId } from "../shared/types/attributes.type.js";
import type {
	CreatePlant,
	GetPlantsAttribute,
	ReplacePlant,
	UpdatePlant,
} from "../shared/types/DTO.js";

export default class PlantsRepository {
	async getAllPlants() {
		return await prisma.plant.findMany({
			orderBy: {
				id: "asc",
			},
		});
	}

	async getPlantsByAttribute(attributeData: GetPlantsAttribute) {
		const { skills, family, category, tags, ...restData } = attributeData;

		return await prisma.plant.findMany({
			where: {
				...restData,
				...(skills && { skills: { hasSome: skills } }),
				...(family && { family: { hasSome: family } }),
				...(category && { category: { hasSome: category } }),
				...(tags && { tags: { hasSome: tags } }),
			},
		});
	}

	async getPlantsCount() {
		return await prisma.plant.count();
	}

	async getPlantById(id: PlantId) {
		return await prisma.plant.findUnique({
			where: { id },
		});
	}

	async getPlantByName(name: string) {
		return await prisma.plant.findFirst({
			where: { name: { equals: name.trim(), mode: "insensitive" } },
		});
	}

	async addPlant(plantData: CreatePlant) {
		return await prisma.plant.create({
			data: plantData,
		});
	}

	async replacePlant(id: PlantId, plantData: ReplacePlant) {
		return await prisma.plant.update({
			where: { id },
			data: plantData,
		});
	}

	async updatePlant(id: PlantId, plantData: UpdatePlant) {
		return await prisma.plant.update({
			where: { id },
			data: plantData,
		});
	}

	async removePlant(id: PlantId) {
		return await prisma.plant.delete({
			where: { id },
		});
	}
}
