import { PrismaClient } from "../generated/prisma/client.js";
import adapter from "./database.js";

const prisma = new PrismaClient({ adapter });

export default prisma;