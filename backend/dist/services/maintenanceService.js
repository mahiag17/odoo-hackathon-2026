"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMaintenance = createMaintenance;
exports.updateMaintenance = updateMaintenance;
exports.getMaintenanceById = getMaintenanceById;
exports.deleteMaintenance = deleteMaintenance;
exports.listMaintenances = listMaintenances;
const client_1 = require("../prisma/client");
async function createMaintenance(payload) {
    const vehicle = await client_1.prisma.vehicle.findUnique({ where: { id: payload.vehicleId } });
    if (!vehicle)
        throw { status: 404, message: "Vehicle not found" };
    if (vehicle.status === "MAINTENANCE")
        throw { status: 400, message: "Vehicle is already in maintenance" };
    const maintenance = await client_1.prisma.maintenance.create({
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
        await client_1.prisma.vehicle.update({ where: { id: payload.vehicleId }, data: { status: "MAINTENANCE", isAvailable: false } });
    }
    return maintenance;
}
async function updateMaintenance(maintenanceId, payload) {
    const maintenance = await client_1.prisma.maintenance.findUnique({ where: { id: maintenanceId } });
    if (!maintenance)
        throw { status: 404, message: "Maintenance record not found" };
    const updated = await client_1.prisma.maintenance.update({ where: { id: maintenanceId }, data: payload });
    if (payload.status === "COMPLETED") {
        await client_1.prisma.vehicle.update({ where: { id: updated.vehicleId }, data: { status: "AVAILABLE", isAvailable: true } });
    }
    else if (payload.status === "IN_PROGRESS") {
        await client_1.prisma.vehicle.update({ where: { id: updated.vehicleId }, data: { status: "MAINTENANCE", isAvailable: false } });
    }
    return updated;
}
async function getMaintenanceById(maintenanceId) {
    return client_1.prisma.maintenance.findUnique({
        where: { id: maintenanceId },
        include: { vehicle: true },
    });
}
async function deleteMaintenance(maintenanceId) {
    const maintenance = await client_1.prisma.maintenance.findUnique({ where: { id: maintenanceId } });
    if (!maintenance)
        throw { status: 404, message: "Maintenance record not found" };
    if (maintenance.status !== "COMPLETED") {
        await client_1.prisma.vehicle.update({ where: { id: maintenance.vehicleId }, data: { status: "AVAILABLE", isAvailable: true } });
    }
    return client_1.prisma.maintenance.delete({ where: { id: maintenanceId } });
}
async function listMaintenances(query) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filters = {};
    if (query.status)
        filters.status = query.status;
    if (query.search) {
        filters.OR = [
            { reason: { contains: query.search, mode: "insensitive" } },
            { garage: { contains: query.search, mode: "insensitive" } },
        ];
    }
    const [data, total] = await Promise.all([
        client_1.prisma.maintenance.findMany({
            where: filters,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { serviceDate: "desc" },
            include: { vehicle: true },
        }),
        client_1.prisma.maintenance.count({ where: filters }),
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
