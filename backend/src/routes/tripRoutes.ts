import { Router } from "express";
import {
  createTripController,
  getTripController,
  listTripsController,
  updateTripStatusController,
} from "../controllers/tripController";
import { authenticate } from "../middleware/authenticate";

export const tripRouter = Router();

tripRouter.use(authenticate);
tripRouter.post("/", createTripController);
tripRouter.get("/", listTripsController);
tripRouter.get("/:id", getTripController);
tripRouter.patch("/:id/status", updateTripStatusController);
