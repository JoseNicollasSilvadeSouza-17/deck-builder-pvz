import { PrismaPg } from "@prisma/adapter-pg";
import { DATABASE_URL } from "./env.js";
import pg from "pg";

const pool = new pg.Pool({
	connectionString: DATABASE_URL
});

const adapter = new PrismaPg(pool);

export default adapter;