import { prisma } from "../prisma/client";

export async function createNotification(payload: {
  userId: string;
  type: string;
  message: string;
}) {
  return prisma.notification.create({
    data: {
      userId: payload.userId,
      type: payload.type,
      message: payload.message,
    },
  });
}

export async function listNotifications(userId: string) {
  const notifications = await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return notifications;
}

export async function markNotificationRead(notificationId: string, userId: string) {
  return prisma.notification.updateMany({
    where: { id: notificationId, userId },
    data: { isRead: true },
  });
}

export async function markAllNotificationsRead(userId: string) {
  return prisma.notification.updateMany({
    where: { userId },
    data: { isRead: true },
  });
}
