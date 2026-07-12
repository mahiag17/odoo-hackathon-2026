import { prisma } from "../prisma/client";
import type { DriverStatus } from "@prisma/client";

export async function createDriver(payload: {
  fullName: string;
  licenseNumber: string;
  licenseExpiry: Date;
  phone: string;
  safetyScore?: number;
  status?: DriverStatus;
  assignedVehicleId?: string | null;
}) {
  if (payload.licenseExpiry <= new Date()) {
    throw { status: 400, message: "Cannot add a driver with expired license" };
  }

  if (payload.assignedVehicleId) {
    const vehicle = await prisma.vehicle.findUnique({
  where: { id: payload.assignedVehicleId },
});

console.log("Vehicle found:", vehicle);

if (!vehicle) {
  throw { status: 400, message: "Vehicle not found" };
}

if (vehicle.status !== "AVAILABLE") {
  throw {
    status: 400,
    message: `Vehicle status is ${vehicle.status}, not AVAILABLE`,
  };
}
  }

  return prisma.driver.create({ data: payload });
}

export async function updateDriver(driverId: string, payload: Partial<{
  fullName: string;
  licenseNumber: string;
  licenseExpiry: Date;
  phone: string;
  safetyScore: number;
  status: DriverStatus;
  assignedVehicleId: string | null;
}>) {
  if (payload.licenseExpiry && payload.licenseExpiry <= new Date()) {
    throw { status: 400, message: "License expiry must be a future date" };
  }

  if (payload.assignedVehicleId) {
    const vehicle = await prisma.vehicle.findUnique({ where: { id: payload.assignedVehicleId } });
    if (!vehicle || vehicle.status !== "AVAILABLE") {
      throw { status: 400, message: "Assigned vehicle must be available" };
    }
  }

  return prisma.driver.update({ where: { id: driverId }, data: payload });
}

export async function getDriverById(driverId: string) {
  return prisma.driver.findUnique({ where: { id: driverId } });
}

export async function deleteDriver(driverId: string) {
  return prisma.driver.delete({ where: { id: driverId } });
}

export async function listDrivers(query: {
  page?: number;
  limit?: number;
  status?: DriverStatus;
  search?: string;
}) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const filters: any = {};

  if (query.status) filters.status = query.status;
  if (query.search) {
    filters.OR = [
      { fullName: { contains: query.search, mode: "insensitive" } },
      { licenseNumber: { contains: query.search, mode: "insensitive" } },
      { phone: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.driver.findMany({
      where: filters,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { updatedAt: "desc" },
    }),
    prisma.driver.count({ where: filters }),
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
