"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNotification = createNotification;
exports.listNotifications = listNotifications;
exports.markNotificationRead = markNotificationRead;
exports.markAllNotificationsRead = markAllNotificationsRead;
const client_1 = require("../prisma/client");
async function createNotification(payload) {
    return client_1.prisma.notification.create({
        data: {
            userId: payload.userId,
            type: payload.type,
            message: payload.message,
        },
    });
}
async function listNotifications(userId) {
    const notifications = await client_1.prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
    });
    return notifications;
}
async function markNotificationRead(notificationId, userId) {
    return client_1.prisma.notification.updateMany({
        where: { id: notificationId, userId },
        data: { isRead: true },
    });
}
async function markAllNotificationsRead(userId) {
    return client_1.prisma.notification.updateMany({
        where: { userId },
        data: { isRead: true },
    });
}
