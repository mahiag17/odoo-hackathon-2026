"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVehicle = createVehicle;
exports.updateVehicle = updateVehicle;
exports.getVehicleById = getVehicleById;
exports.deleteVehicle = deleteVehicle;
exports.listVehicles = listVehicles;
const client_1 = require("../prisma/client");
async function createVehicle(payload) {
    return client_1.prisma.vehicle.create({ data: payload });
}
async function updateVehicle(vehicleId, payload) {
    return client_1.prisma.vehicle.update({ where: { id: vehicleId }, data: payload });
}
async function getVehicleById(vehicleId) {
    return client_1.prisma.vehicle.findUnique({ where: { id: vehicleId } });
}
async function deleteVehicle(vehicleId) {
    return client_1.prisma.vehicle.delete({ where: { id: vehicleId } });
}
async function listVehicles(query) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filters = {};
    if (query.status)
        filters.status = query.status;
    if (query.type)
        filters.type = query.type;
    if (query.available !== undefined)
        filters.isAvailable = query.available;
    if (query.search) {
        filters.OR = [
            { numberPlate: { contains: query.search, mode: "insensitive" } },
            { type: { contains: query.search, mode: "insensitive" } },
        ];
    }
    const [data, total] = await Promise.all([
        client_1.prisma.vehicle.findMany({
            where: filters,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { updatedAt: "desc" },
        }),
        client_1.prisma.vehicle.count({ where: filters }),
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
