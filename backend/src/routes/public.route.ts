import { Router } from "express";
import PlantsController from "../controllers/plants.controller.js";

const routerPublic = Router();

const plantsController = new PlantsController();

routerPublic.get("/", plantsController.getPlants);

routerPublic.get("/count", plantsController.getPlantsCount);

routerPublic.get("/id/:id", plantsController.getPlantById);

routerPublic.get("/name/:name", plantsController.getPlantByName);

export default routerPublic;