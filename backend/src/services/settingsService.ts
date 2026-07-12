import { prisma } from "../prisma/client";

export async function getRoles() {
  return prisma.user.findMany({
    select: { role: true },
    distinct: ["role"],
  });
}

export async function listUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateUserRole(userId: string, role: string, isActive: boolean) {
  return prisma.user.update({
    where: { id: userId },
    data: { role: role as any, isActive },
  });
}
