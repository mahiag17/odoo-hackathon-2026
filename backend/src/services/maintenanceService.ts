import { prisma } from "../prisma/client";
import type { MaintenanceStatus } from "@prisma/client";

export async function createMaintenance(payload: {
  vehicleId: string;
  serviceDate: Date;
  cost: number;
  reason: string;
  garage: string;
  status?: MaintenanceStatus;
}) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: payload.vehicleId } });
  if (!vehicle) throw { status: 404, message: "Vehicle not found" };
  if (vehicle.status === "MAINTENANCE") throw { status: 400, message: "Vehicle is already in maintenance" };

  const maintenance = await prisma.maintenance.create({
    data: {
      vehicleId: payload.vehicleId,
      serviceDate: payload.serviceDate,
      cost: payload.cost,
      reason: payload.reason,
      garage: payload.garage,
      status: payload.status ?? "SCHEDULED",
    },
  });

  if (maintenance.status !== "COMPLETED") {
    await prisma.vehicle.update({ where: { id: payload.vehicleId }, data: { status: "MAINTENANCE", isAvailable: false } });
  }

  return maintenance;
}

export async function updateMaintenance(maintenanceId: string, payload: Partial<{
  serviceDate: Date;
  cost: number;
  reason: string;
  garage: string;
  status: MaintenanceStatus;
}>) {
  const maintenance = await prisma.maintenance.findUnique({ where: { id: maintenanceId } });
  if (!maintenance) throw { status: 404, message: "Maintenance record not found" };

  const updated = await prisma.maintenance.update({ where: { id: maintenanceId }, data: payload });

  if (payload.status === "COMPLETED") {
    await prisma.vehicle.update({ where: { id: updated.vehicleId }, data: { status: "AVAILABLE", isAvailable: true } });
  } else if (payload.status === "IN_PROGRESS") {
    await prisma.vehicle.update({ where: { id: updated.vehicleId }, data: { status: "MAINTENANCE", isAvailable: false } });
  }

  return updated;
}

export async function getMaintenanceById(maintenanceId: string) {
  return prisma.maintenance.findUnique({
    where: { id: maintenanceId },
    include: { vehicle: true },
  });
}

export async function deleteMaintenance(maintenanceId: string) {
  const maintenance = await prisma.maintenance.findUnique({ where: { id: maintenanceId } });
  if (!maintenance) throw { status: 404, message: "Maintenance record not found" };

  if (maintenance.status !== "COMPLETED") {
    await prisma.vehicle.update({ where: { id: maintenance.vehicleId }, data: { status: "AVAILABLE", isAvailable: true } });
  }

  return prisma.maintenance.delete({ where: { id: maintenanceId } });
}

export async function listMaintenances(query: {
  page?: number;
  limit?: number;
  status?: MaintenanceStatus;
  search?: string;
}) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const filters: any = {};

  if (query.status) filters.status = query.status;
  if (query.search) {
    filters.OR = [
      { reason: { contains: query.search, mode: "insensitive" } },
      { garage: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.maintenance.findMany({
      where: filters,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { serviceDate: "desc" },
      include: { vehicle: true },
    }),
    prisma.maintenance.count({ where: filters }),
  ]);

  return {
    data,
    meta: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}
