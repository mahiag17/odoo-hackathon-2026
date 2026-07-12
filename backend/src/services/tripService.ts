import { prisma } from "../prisma/client";
import type { DriverStatus, TripStatus, VehicleStatus } from "@prisma/client";

function validateTripPayload(cargoWeightKg: number, vehicleCapacity: number) {
  if (cargoWeightKg > vehicleCapacity) {
    throw { status: 400, message: "Cargo weight exceeds vehicle capacity" };
  }
}

export async function createTrip(payload: {
  pickupLocation: string;
  destination: string;
  cargoWeightKg: number;
  assignedDriverId: string;
  assignedVehicleId: string;
  createdById: string;
  distanceKm?: number;
}) {
  const driver = await prisma.driver.findUnique({ where: { id: payload.assignedDriverId } });
  const vehicle = await prisma.vehicle.findUnique({ where: { id: payload.assignedVehicleId } });

  if (!driver) throw { status: 404, message: "Assigned driver not found" };
  if (!vehicle) throw { status: 404, message: "Assigned vehicle not found" };
  if (driver.status !== "AVAILABLE") throw { status: 400, message: "Driver must be available" };
  if (vehicle.status !== "AVAILABLE") throw { status: 400, message: "Vehicle must be available" };
  if (driver.licenseExpiry <= new Date()) throw { status: 400, message: "Driver license is expired" };
  validateTripPayload(payload.cargoWeightKg, vehicle.capacityKg);

  const trip = await prisma.trip.create({
    data: {
      reference: `TRIP-${Date.now()}`,
      pickupLocation: payload.pickupLocation,
      destination: payload.destination,
      cargoWeightKg: payload.cargoWeightKg,
      assignedDriverId: payload.assignedDriverId,
      assignedVehicleId: payload.assignedVehicleId,
      createdById: payload.createdById,
      distanceKm: payload.distanceKm,
      status: "PENDING",
    },
  });

  await prisma.vehicle.update({ where: { id: payload.assignedVehicleId }, data: { status: "ON_TRIP", isAvailable: false } });
  await prisma.driver.update({ where: { id: payload.assignedDriverId }, data: { status: "ON_TRIP" } });

  return trip;
}

export async function updateTripStatus(tripId: string, status: TripStatus, userId: string) {
  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip) throw { status: 404, message: "Trip not found" };

  if (status === "ACTIVE") {
    if (trip.status !== "PENDING") throw { status: 400, message: "Only pending trips can be activated" };
    await prisma.trip.update({ where: { id: tripId }, data: { status: "ACTIVE", startTime: new Date() } });
  }

  if (status === "COMPLETED") {
    if (trip.status !== "ACTIVE") throw { status: 400, message: "Only active trips can be completed" };
    await prisma.trip.update({ where: { id: tripId }, data: { status: "COMPLETED", endTime: new Date(), completedById: userId } });
    await prisma.vehicle.update({ where: { id: trip.assignedVehicleId }, data: { status: "AVAILABLE", isAvailable: true } });
    await prisma.driver.update({ where: { id: trip.assignedDriverId }, data: { status: "AVAILABLE" } });
  }

  if (status === "CANCELLED") {
    if (trip.status === "COMPLETED") throw { status: 400, message: "Completed trip cannot be cancelled" };
    await prisma.trip.update({ where: { id: tripId }, data: { status: "CANCELLED" } });
    await prisma.vehicle.update({ where: { id: trip.assignedVehicleId }, data: { status: "AVAILABLE", isAvailable: true } });
    await prisma.driver.update({ where: { id: trip.assignedDriverId }, data: { status: "AVAILABLE" } });
  }

  return prisma.trip.findUnique({ where: { id: tripId } });
}

export async function getTripById(tripId: string) {
  return prisma.trip.findUnique({
    where: { id: tripId },
    include: { assignedDriver: true, assignedVehicle: true },
  });
}

export async function listTrips(query: {
  page?: number;
  limit?: number;
  status?: TripStatus;
  search?: string;
}) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const filters: any = {};

  if (query.status) filters.status = query.status;
  if (query.search) {
    filters.OR = [
      { reference: { contains: query.search, mode: "insensitive" } },
      { pickupLocation: { contains: query.search, mode: "insensitive" } },
      { destination: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.trip.findMany({
      where: filters,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { updatedAt: "desc" },
      include: { assignedDriver: true, assignedVehicle: true },
    }),
    prisma.trip.count({ where: filters }),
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
