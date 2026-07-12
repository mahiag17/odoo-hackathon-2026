"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFleetUtilizationReport = getFleetUtilizationReport;
exports.getVehicleUsageReport = getVehicleUsageReport;
exports.getFuelCostReport = getFuelCostReport;
exports.getMaintenanceCostReport = getMaintenanceCostReport;
exports.getTripsCompletedReport = getTripsCompletedReport;
exports.getTopDrivers = getTopDrivers;
exports.getTopVehicles = getTopVehicles;
const client_1 = require("../prisma/client");
async function getFleetUtilizationReport() {
    const vehicles = await client_1.prisma.vehicle.groupBy({
        by: ["status"],
        _count: { id: true },
    });
    const total = vehicles.reduce((sum, item) => sum + item._count.id, 0);
    return vehicles.map((item) => ({
        status: item.status,
        count: item._count.id,
        utilization: total > 0 ? Number(((item._count.id / total) * 100).toFixed(1)) : 0,
    }));
}
async function getVehicleUsageReport() {
    return client_1.prisma.vehicle.findMany({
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
async function getFuelCostReport() {
    return client_1.prisma.fuelLog.groupBy({
        by: ["vehicleId"],
        _sum: { expense: true },
        orderBy: { _sum: { expense: "desc" } },
        take: 10,
    });
}
async function getMaintenanceCostReport() {
    return client_1.prisma.maintenance.groupBy({
        by: ["vehicleId"],
        _sum: { cost: true },
        orderBy: { _sum: { cost: "desc" } },
        take: 10,
    });
}
async function getTripsCompletedReport() {
    return client_1.prisma.trip.groupBy({
        by: ["assignedDriverId"],
        where: { status: "COMPLETED" },
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
        take: 10,
    });
}
async function getTopDrivers() {
    return client_1.prisma.driver.findMany({
        take: 10,
        orderBy: { safetyScore: "desc" },
        select: { id: true, fullName: true, safetyScore: true, status: true },
    });
}
async function getTopVehicles() {
    return client_1.prisma.vehicle.findMany({
        take: 10,
        orderBy: { mileage: "desc" },
        select: { id: true, numberPlate: true, type: true, mileage: true, status: true },
    });
}
