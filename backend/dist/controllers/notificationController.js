"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listNotificationsController = listNotificationsController;
exports.markNotificationReadController = markNotificationReadController;
exports.markAllNotificationsReadController = markAllNotificationsReadController;
const notificationService_1 = require("../services/notificationService");
const baseController_1 = require("./baseController");
async function listNotificationsController(req, res, next) {
    try {
        const userId = req.auth?.userId;
        if (!userId)
            return (0, baseController_1.sendError)(res, 401, "Unauthorized");
        const notifications = await (0, notificationService_1.listNotifications)(userId);
        return (0, baseController_1.sendSuccess)(res, notifications, "Notifications listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function markNotificationReadController(req, res, next) {
    try {
        const userId = req.auth?.userId;
        if (!userId)
            return (0, baseController_1.sendError)(res, 401, "Unauthorized");
        await (0, notificationService_1.markNotificationRead)(req.params.id, userId);
        return (0, baseController_1.sendSuccess)(res, null, "Notification marked as read");
    }
    catch (error) {
        next(error);
    }
}
async function markAllNotificationsReadController(req, res, next) {
    try {
        const userId = req.auth?.userId;
        if (!userId)
            return (0, baseController_1.sendError)(res, 401, "Unauthorized");
        await (0, notificationService_1.markAllNotificationsRead)(userId);
        return (0, baseController_1.sendSuccess)(res, null, "All notifications marked as read");
    }
    catch (error) {
        next(error);
    }
}
