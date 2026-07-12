"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDriver = createDriver;
exports.updateDriver = updateDriver;
exports.getDriverById = getDriverById;
exports.deleteDriver = deleteDriver;
exports.listDrivers = listDrivers;
const client_1 = require("../prisma/client");
async function createDriver(payload) {
    if (payload.licenseExpiry <= new Date()) {
        throw { status: 400, message: "Cannot add a driver with expired license" };
    }
    if (payload.assignedVehicleId) {
        const vehicle = await client_1.prisma.vehicle.findUnique({ where: { id: payload.assignedVehicleId } });
        if (!vehicle || vehicle.status !== "AVAILABLE") {
            throw { status: 400, message: "Assigned vehicle must be available" };
        }
    }
    return client_1.prisma.driver.create({ data: payload });
}
async function updateDriver(driverId, payload) {
    if (payload.licenseExpiry && payload.licenseExpiry <= new Date()) {
        throw { status: 400, message: "License expiry must be a future date" };
    }
    if (payload.assignedVehicleId) {
        const vehicle = await client_1.prisma.vehicle.findUnique({ where: { id: payload.assignedVehicleId } });
        if (!vehicle || vehicle.status !== "AVAILABLE") {
            throw { status: 400, message: "Assigned vehicle must be available" };
        }
    }
    return client_1.prisma.driver.update({ where: { id: driverId }, data: payload });
}
async function getDriverById(driverId) {
    return client_1.prisma.driver.findUnique({ where: { id: driverId } });
}
async function deleteDriver(driverId) {
    return client_1.prisma.driver.delete({ where: { id: driverId } });
}
async function listDrivers(query) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filters = {};
    if (query.status)
        filters.status = query.status;
    if (query.search) {
        filters.OR = [
            { fullName: { contains: query.search, mode: "insensitive" } },
            { licenseNumber: { contains: query.search, mode: "insensitive" } },
            { phone: { contains: query.search, mode: "insensitive" } },
        ];
    }
    const [data, total] = await Promise.all([
        client_1.prisma.driver.findMany({
            where: filters,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { updatedAt: "desc" },
        }),
        client_1.prisma.driver.count({ where: filters }),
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
