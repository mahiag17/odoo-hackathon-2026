import { Router } from "express";
import {
  createVehicleController,
  deleteVehicleController,
  getVehicleController,
  listVehicleController,
  updateVehicleController,
} from "../controllers/vehicleController";
import { authenticate } from "../middleware/authenticate";

export const vehicleRouter = Router();

vehicleRouter.use(authenticate);
vehicleRouter.post("/", createVehicleController);
vehicleRouter.get("/", listVehicleController);
vehicleRouter.get("/:id", getVehicleController);
vehicleRouter.put("/:id", updateVehicleController);
vehicleRouter.delete("/:id", deleteVehicleController);
