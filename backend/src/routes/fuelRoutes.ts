import { Router } from "express";
import {
  createFuelLogController,
  deleteFuelLogController,
  getFuelLogController,
  listFuelLogsController,
  updateFuelLogController,
} from "../controllers/fuelController";
import { authenticate } from "../middleware/authenticate";

export const fuelRouter = Router();

fuelRouter.use(authenticate);
fuelRouter.post("/", createFuelLogController);
fuelRouter.get("/", listFuelLogsController);
fuelRouter.get("/:id", getFuelLogController);
fuelRouter.put("/:id", updateFuelLogController);
fuelRouter.delete("/:id", deleteFuelLogController);
