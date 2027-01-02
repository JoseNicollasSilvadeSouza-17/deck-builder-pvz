import z from "zod";

const intNumberSchema = z.number().int().nonnegative();

const randomSchema = z.object({
	min: intNumberSchema,
	max: intNumberSchema,
});

export { randomSchema };
