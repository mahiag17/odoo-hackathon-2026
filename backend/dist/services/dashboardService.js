"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardMetrics = getDashboardMetrics;
exports.getRecentTrips = getRecentTrips;
exports.getVehicleStatusChart = getVehicleStatusChart;
exports.getMonthlyExpenses = getMonthlyExpenses;
const client_1 = require("../prisma/client");
async function getDashboardMetrics() {
    const [totalVehicles, availableVehicles, activeTrips, pendingTrips, driversAvailable, fuelAggregate] = await Promise.all([
        client_1.prisma.vehicle.count(),
        client_1.prisma.vehicle.count({ where: { status: "AVAILABLE" } }),
        client_1.prisma.trip.count({ where: { status: "ACTIVE" } }),
        client_1.prisma.trip.count({ where: { status: "PENDING" } }),
        client_1.prisma.driver.count({ where: { status: "AVAILABLE" } }),
        client_1.prisma.fuelLog.aggregate({ _sum: { expense: true } }),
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
async function getRecentTrips() {
    return client_1.prisma.trip.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
        include: { assignedDriver: true, assignedVehicle: true },
    });
}
async function getVehicleStatusChart() {
    const statuses = await client_1.prisma.vehicle.groupBy({
        by: ["status"],
        _count: { status: true },
    });
    return statuses.map((row) => ({ status: row.status, count: row._count.status }));
}
async function getMonthlyExpenses() {
    const expenses = await client_1.prisma.expense.groupBy({
        by: ["date"],
        _sum: { amount: true },
        orderBy: { date: "asc" },
        where: { date: { gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) } },
    });
    return expenses.map((row) => ({
        month: row.date.toISOString().slice(0, 7),
        total: row._sum.amount ?? 0,
    }));
}
