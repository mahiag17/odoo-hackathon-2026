import { Router } from "express";
import {
  createMaintenanceController,
  deleteMaintenanceController,
  getMaintenanceController,
  listMaintenancesController,
  updateMaintenanceController,
} from "../controllers/maintenanceController";
import { authenticate } from "../middleware/authenticate";

export const maintenanceRouter = Router();

maintenanceRouter.use(authenticate);
maintenanceRouter.post("/", createMaintenanceController);
maintenanceRouter.get("/", listMaintenancesController);
maintenanceRouter.get("/:id", getMaintenanceController);
maintenanceRouter.put("/:id", updateMaintenanceController);
maintenanceRouter.delete("/:id", deleteMaintenanceController);
