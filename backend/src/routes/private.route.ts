import { Router } from "express";
import PlantsController from "../controllers/plants.controller.js";

const routerPrivate = Router();

const plantsController = new PlantsController();

routerPrivate.post("/", plantsController.postPlant);

routerPrivate.put("/:id", plantsController.putPlant);

routerPrivate.patch("/:id", plantsController.patchPlant);

routerPrivate.delete("/:id", plantsController.deletePlant);

export default routerPrivate;
