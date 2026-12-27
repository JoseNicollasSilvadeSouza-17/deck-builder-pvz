import z from "zod";

const PORT = z
	.string()
	.trim()
	.min(2, "Number PORT is required")
	.default("3000")
	.transform(Number)
	.parse(process.env.PORT);

const DATABASE_URL = z
	.string()
	.trim()
	.min(2, "Database URL is required")
	.parse(process.env.DATABASE_URL);

export { PORT, DATABASE_URL };
