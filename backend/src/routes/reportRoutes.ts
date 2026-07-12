import { Router } from "express";
import { getReportsController } from "../controllers/reportController";
import { authenticate } from "../middleware/authenticate";

export const reportRouter = Router();

reportRouter.use(authenticate);
reportRouter.get("/", getReportsController);
