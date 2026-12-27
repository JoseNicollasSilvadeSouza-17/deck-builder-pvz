import plantSchema from "./plant.schema.js";

const getPlantsAttributeSchema = plantSchema.omit({
	id: true,
	description: true,
	cost: true,
});

const createPlantSchema = plantSchema.omit({
	id: true,
});

const replacePlantSchema = createPlantSchema;

const updatePlantSchema = createPlantSchema.partial();

export {
	getPlantsAttributeSchema,
	createPlantSchema,
	replacePlantSchema,
	updatePlantSchema,
};
