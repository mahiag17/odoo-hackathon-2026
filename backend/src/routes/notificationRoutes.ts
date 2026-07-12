import { Router } from "express";
import { authenticate } from "../middleware/authenticate";
import {
  listNotificationsController,
  markAllNotificationsReadController,
  markNotificationReadController,
} from "../controllers/notificationController";

export const notificationRouter = Router();

notificationRouter.use(authenticate);
notificationRouter.get("/", listNotificationsController);
notificationRouter.patch("/:id/read", markNotificationReadController);
notificationRouter.patch("/read-all", markAllNotificationsReadController);
