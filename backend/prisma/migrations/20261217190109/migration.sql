-- CreateEnum
CREATE TYPE "Category" AS ENUM ('AOE', 'SHOOTER', 'DEFENSIVE', 'PRODUCER', 'LOBBER', 'MELEE', 'CONTROL', 'SUPPORT', 'INSTANT_USE', 'ENVIRONMENT', 'MANUAL', 'HAZARD', 'LAWNMOWER', 'MINT');

-- CreateEnum
CREATE TYPE "Family" AS ENUM ('FILA', 'REINFORCE', 'BOMBARD', 'ARMA', 'CONTAIN', 'SPEAR', 'PEPPER', 'ENCHANT', 'WINTER', 'APPEASE', 'AIL', 'ENFORCE', 'CONCEAL', 'ENLIGHTEN', 'AQUA', 'AERO', 'COS', 'NONE');

-- CreateEnum
CREATE TYPE "Recharge" AS ENUM ('FAST', 'MEDIUM', 'SLOW', 'VERY_SLOW', 'RELATIVE');

-- CreateTable
CREATE TABLE "Plant" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "skills" TEXT[],
    "cost" JSONB NOT NULL,
    "family" "Family"[] CHECK (cardinality("family") BETWEEN 1 AND 2),
    "category" "Category"[] CHECK (cardinality("category") BETWEEN 1 AND 2),
    "tags" TEXT[],
    "sizeTile" SMALLINT CHECK ("sizeTile" IN (1, 2)),
    "recharge" "Recharge" NOT NULL,

    CONSTRAINT "Plant_pkey" PRIMARY KEY ("id")
);
