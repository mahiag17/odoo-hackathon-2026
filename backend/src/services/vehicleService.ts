import { prisma } from "../prisma/client";
import type { VehicleStatus, VehicleType } from "@prisma/client";

export async function createVehicle(payload: {
  numberPlate: string;
  type: VehicleType;
  capacityKg: number;
  mileage: number;
  purchaseDate: Date;
  insuranceExpiry: Date;
  fitnessExpiry: Date;
  status?: VehicleStatus;
  isAvailable?: boolean;
}) {
  return prisma.vehicle.create({ data: payload });
}

export async function updateVehicle(vehicleId: string, payload: Partial<{
  numberPlate: string;
  type: VehicleType;
  capacityKg: number;
  mileage: number;
  purchaseDate: Date;
  insuranceExpiry: Date;
  fitnessExpiry: Date;
  status: VehicleStatus;
  isAvailable: boolean;
}>) {
  return prisma.vehicle.update({ where: { id: vehicleId }, data: payload });
}

export async function getVehicleById(vehicleId: string) {
  return prisma.vehicle.findUnique({ where: { id: vehicleId } });
}

export async function deleteVehicle(vehicleId: string) {
  return prisma.vehicle.delete({ where: { id: vehicleId } });
}

export async function listVehicles(query: {
  page?: number;
  limit?: number;
  status?: VehicleStatus;
  type?: VehicleType;
  available?: boolean;
  search?: string;
}) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const filters: any = {};

  if (query.status) filters.status = query.status;
  if (query.type) filters.type = query.type;
  if (query.available !== undefined) filters.isAvailable = query.available;
  if (query.search) {
    filters.OR = [
      { numberPlate: { contains: query.search, mode: "insensitive" } },
      { type: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.vehicle.findMany({
      where: filters,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { updatedAt: "desc" },
    }),
    prisma.vehicle.count({ where: filters }),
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
