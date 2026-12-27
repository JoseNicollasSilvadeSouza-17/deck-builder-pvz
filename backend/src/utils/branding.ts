import { idSchema } from "../shared/schemas/attributes.schema.js";
import type { PlantId } from "../shared/types/attributes.type.js";

const validateIdSchema = (id: PlantId) => {
	return idSchema.parse(id);
};

export { validateIdSchema };
