import { Router } from "express";
import PlantsController from "../controllers/plants.controller.js";

const router = Router();

const plantsController = new PlantsController();

router.get("/", plantsController.getPlants);

router.get("/count", plantsController.getPlantsCount);

router.get("/id/:id", plantsController.getPlantById);

router.get("/name/:name", plantsController.getPlantByName);

export default router;