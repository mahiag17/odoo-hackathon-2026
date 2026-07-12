import { prisma } from "../prisma/client";

export async function getDashboardMetrics() {
  const [totalVehicles, availableVehicles, activeTrips, pendingTrips, driversAvailable, fuelAggregate] = await Promise.all([
    prisma.vehicle.count(),
    prisma.vehicle.count({ where: { status: "AVAILABLE" } }),
    prisma.trip.count({ where: { status: "ACTIVE" } }),
    prisma.trip.count({ where: { status: "PENDING" } }),
    prisma.driver.count({ where: { status: "AVAILABLE" } }),
    prisma.fuelLog.aggregate({ _sum: { expense: true } }),
  ]);
  const fuelCost = fuelAggregate._sum.expense ?? 0;

  const fleetUtilization = totalVehicles > 0 ? Number(((activeTrips / totalVehicles) * 100).toFixed(1)) : 0;

  return {
    totalVehicles,
    availableVehicles,
    driversAvailable,
    activeTrips,
    pendingTrips,
    fuelCost,
    fleetUtilization,
  };
}

export async function getRecentTrips() {
  return prisma.trip.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
    include: { assignedDriver: true, assignedVehicle: true },
  });
}

export async function getVehicleStatusChart() {
  const statuses = await prisma.vehicle.groupBy({
    by: ["status"],
    _count: { status: true },
  });

  return statuses.map((row: { status: string; _count: { status: number } }) => ({ status: row.status, count: row._count.status }));
}

export async function getMonthlyExpenses() {
  const expenses = await prisma.expense.groupBy({
    by: ["date"],
    _sum: { amount: true },
    orderBy: { date: "asc" },
    where: { date: { gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) } },
  });

  return expenses.map((row: { date: Date; _sum: { amount: number | null } }) => ({
    month: row.date.toISOString().slice(0, 7),
    total: row._sum.amount ?? 0,
  }));
}
