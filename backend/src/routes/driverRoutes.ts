import { Router } from "express";
import {
  createDriverController,
  deleteDriverController,
  getDriverController,
  listDriversController,
  updateDriverController,
} from "../controllers/driverController";
import { authenticate } from "../middleware/authenticate";

export const driverRouter = Router();

driverRouter.use(authenticate);
driverRouter.post("/", createDriverController);
driverRouter.get("/", listDriversController);
driverRouter.get("/:id", getDriverController);
driverRouter.put("/:id", updateDriverController);
driverRouter.delete("/:id", deleteDriverController);
