"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFuelLog = createFuelLog;
exports.updateFuelLog = updateFuelLog;
exports.getFuelLogById = getFuelLogById;
exports.deleteFuelLog = deleteFuelLog;
exports.listFuelLogs = listFuelLogs;
const client_1 = require("../prisma/client");
async function createFuelLog(payload) {
    const vehicle = await client_1.prisma.vehicle.findUnique({ where: { id: payload.vehicleId } });
    if (!vehicle)
        throw { status: 404, message: "Vehicle not found" };
    const fuelEfficiency = payload.fuelEfficiency ?? (payload.litres > 0 ? payload.mileage / payload.litres : undefined);
    return client_1.prisma.fuelLog.create({
        data: {
            vehicleId: payload.vehicleId,
            date: payload.date,
            litres: payload.litres,
            pricePerLitre: payload.pricePerLitre,
            mileage: payload.mileage,
            expense: payload.expense,
            fuelEfficiency,
        },
    });
}
async function updateFuelLog(fuelLogId, payload) {
    return client_1.prisma.fuelLog.update({ where: { id: fuelLogId }, data: payload });
}
async function getFuelLogById(fuelLogId) {
    return client_1.prisma.fuelLog.findUnique({ where: { id: fuelLogId }, include: { vehicle: true } });
}
async function deleteFuelLog(fuelLogId) {
    return client_1.prisma.fuelLog.delete({ where: { id: fuelLogId } });
}
async function listFuelLogs(query) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filters = {};
    if (query.vehicleId)
        filters.vehicleId = query.vehicleId;
    if (query.search) {
        filters.OR = [
            { vehicle: { numberPlate: { contains: query.search, mode: "insensitive" } } },
        ];
    }
    const [data, total] = await Promise.all([
        client_1.prisma.fuelLog.findMany({
            where: filters,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { date: "desc" },
            include: { vehicle: true },
        }),
        client_1.prisma.fuelLog.count({ where: filters }),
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
