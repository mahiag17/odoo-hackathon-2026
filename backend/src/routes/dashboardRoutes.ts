import { Router } from "express";
import { getDashboardController } from "../controllers/dashboardController";
import { authenticate } from "../middleware/authenticate";

export const dashboardRouter = Router();

dashboardRouter.use(authenticate);
dashboardRouter.get("/", getDashboardController);
