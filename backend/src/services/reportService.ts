import { prisma } from "../prisma/client";

export async function getFleetUtilizationReport() {
  const vehicles = await prisma.vehicle.groupBy({
    by: ["status"],
    _count: { id: true },
  });
  const total = vehicles.reduce((sum: number, item: { _count: { id: number } }) => sum + item._count.id, 0);

  return vehicles.map((item: { status: string; _count: { id: number } }) => ({
    status: item.status,
    count: item._count.id,
    utilization: total > 0 ? Number(((item._count.id / total) * 100).toFixed(1)) : 0,
  }));
}

export async function getVehicleUsageReport() {
  return prisma.vehicle.findMany({
    select: {
      id: true,
      numberPlate: true,
      type: true,
      mileage: true,
      trips: { select: { id: true } },
    },
    orderBy: { mileage: "desc" },
    take: 10,
  });
}

export async function getFuelCostReport() {
  return prisma.fuelLog.groupBy({
    by: ["vehicleId"],
    _sum: { expense: true },
    orderBy: { _sum: { expense: "desc" } },
    take: 10,
  });
}

export async function getMaintenanceCostReport() {
  return prisma.maintenance.groupBy({
    by: ["vehicleId"],
    _sum: { cost: true },
    orderBy: { _sum: { cost: "desc" } },
    take: 10,
  });
}

export async function getTripsCompletedReport() {
  return prisma.trip.groupBy({
    by: ["assignedDriverId"],
    where: { status: "COMPLETED" },
    _count: { id: true },
    orderBy: { _count: { id: "desc" } },
    take: 10,
  });
}

export async function getTopDrivers() {
  return prisma.driver.findMany({
    take: 10,
    orderBy: { safetyScore: "desc" },
    select: { id: true, fullName: true, safetyScore: true, status: true },
  });
}

export async function getTopVehicles() {
  return prisma.vehicle.findMany({
    take: 10,
    orderBy: { mileage: "desc" },
    select: { id: true, numberPlate: true, type: true, mileage: true, status: true },
  });
}
