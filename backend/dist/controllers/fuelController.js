"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFuelLogController = createFuelLogController;
exports.listFuelLogsController = listFuelLogsController;
exports.getFuelLogController = getFuelLogController;
exports.updateFuelLogController = updateFuelLogController;
exports.deleteFuelLogController = deleteFuelLogController;
const fuelService_1 = require("../services/fuelService");
const fuelValidator_1 = require("../validators/fuelValidator");
const baseController_1 = require("./baseController");
async function createFuelLogController(req, res, next) {
    try {
        const parsed = fuelValidator_1.createFuelLogSchema.parse(req.body);
        const fuelLog = await (0, fuelService_1.createFuelLog)({
            ...parsed,
            date: new Date(parsed.date),
            expense: parsed.expense ?? parsed.litres * parsed.pricePerLitre,
        });
        return (0, baseController_1.sendCreated)(res, fuelLog, "Fuel log created successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listFuelLogsController(req, res, next) {
    try {
        const parsed = fuelValidator_1.fuelQuerySchema.parse(req.query);
        const result = await (0, fuelService_1.listFuelLogs)({
            page: parsed.page ? Number(parsed.page) : 1,
            limit: parsed.limit ? Number(parsed.limit) : 20,
            search: parsed.search,
            vehicleId: parsed.vehicleId,
        });
        return (0, baseController_1.sendSuccess)(res, result, "Fuel logs listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function getFuelLogController(req, res, next) {
    try {
        const fuelLog = await (0, fuelService_1.getFuelLogById)(req.params.id);
        if (!fuelLog)
            return (0, baseController_1.sendError)(res, 404, "Fuel log not found");
        return (0, baseController_1.sendSuccess)(res, fuelLog, "Fuel log retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateFuelLogController(req, res, next) {
    try {
        const parsed = fuelValidator_1.updateFuelLogSchema.parse(req.body);
        const fuelLog = await (0, fuelService_1.updateFuelLog)(req.params.id, {
            ...parsed,
            date: parsed.date ? new Date(parsed.date) : undefined,
        });
        return (0, baseController_1.sendSuccess)(res, fuelLog, "Fuel log updated successfully");
    }
    catch (error) {
        next(error);
    }
}
async function deleteFuelLogController(req, res, next) {
    try {
        await (0, fuelService_1.deleteFuelLog)(req.params.id);
        return (0, baseController_1.sendSuccess)(res, null, "Fuel log deleted successfully");
    }
    catch (error) {
        next(error);
    }
}
