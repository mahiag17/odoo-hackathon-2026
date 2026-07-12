import { Request, Response, NextFunction } from "express";
import { listNotifications, markAllNotificationsRead, markNotificationRead } from "../services/notificationService";
import { sendSuccess, sendError } from "./baseController";

export async function listNotificationsController(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = (req as any).auth?.userId;
    if (!userId) return sendError(res, 401, "Unauthorized");
    const notifications = await listNotifications(userId);
    return sendSuccess(res, notifications, "Notifications listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function markNotificationReadController(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = (req as any).auth?.userId;
    if (!userId) return sendError(res, 401, "Unauthorized");
    await markNotificationRead(req.params.id, userId);
    return sendSuccess(res, null, "Notification marked as read");
  } catch (error) {
    next(error);
  }
}

export async function markAllNotificationsReadController(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = (req as any).auth?.userId;
    if (!userId) return sendError(res, 401, "Unauthorized");
    await markAllNotificationsRead(userId);
    return sendSuccess(res, null, "All notifications marked as read");
  } catch (error) {
    next(error);
  }
}
