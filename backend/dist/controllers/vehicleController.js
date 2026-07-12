"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVehicleController = createVehicleController;
exports.listVehicleController = listVehicleController;
exports.getVehicleController = getVehicleController;
exports.updateVehicleController = updateVehicleController;
exports.deleteVehicleController = deleteVehicleController;
const vehicleService_1 = require("../services/vehicleService");
const vehicleValidator_1 = require("../validators/vehicleValidator");
const baseController_1 = require("./baseController");
async function createVehicleController(req, res, next) {
    try {
        const parsed = vehicleValidator_1.createVehicleSchema.parse(req.body);
        const vehicle = await (0, vehicleService_1.createVehicle)({
            ...parsed,
            purchaseDate: new Date(parsed.purchaseDate),
            insuranceExpiry: new Date(parsed.insuranceExpiry),
            fitnessExpiry: new Date(parsed.fitnessExpiry),
            status: parsed.status ?? "AVAILABLE",
            isAvailable: parsed.isAvailable ?? true,
        });
        return (0, baseController_1.sendCreated)(res, vehicle, "Vehicle created successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listVehicleController(req, res, next) {
    try {
        const parsed = vehicleValidator_1.vehicleQuerySchema.parse(req.query);
        const result = await (0, vehicleService_1.listVehicles)({
            page: parsed.page ? Number(parsed.page) : 1,
            limit: parsed.limit ? Number(parsed.limit) : 20,
            status: parsed.status,
            type: parsed.type,
            available: parsed.available ? parsed.available === "true" : undefined,
            search: parsed.search,
        });
        return (0, baseController_1.sendSuccess)(res, result, "Vehicles listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function getVehicleController(req, res, next) {
    try {
        const vehicle = await (0, vehicleService_1.getVehicleById)(req.params.id);
        if (!vehicle)
            return (0, baseController_1.sendError)(res, 404, "Vehicle not found");
        return (0, baseController_1.sendSuccess)(res, vehicle, "Vehicle retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateVehicleController(req, res, next) {
    try {
        const parsed = vehicleValidator_1.updateVehicleSchema.parse(req.body);
        const vehicle = await (0, vehicleService_1.updateVehicle)(req.params.id, {
            ...parsed,
            purchaseDate: parsed.purchaseDate ? new Date(parsed.purchaseDate) : undefined,
            insuranceExpiry: parsed.insuranceExpiry ? new Date(parsed.insuranceExpiry) : undefined,
            fitnessExpiry: parsed.fitnessExpiry ? new Date(parsed.fitnessExpiry) : undefined,
        });
        return (0, baseController_1.sendSuccess)(res, vehicle, "Vehicle updated successfully");
    }
    catch (error) {
        next(error);
    }
}
async function deleteVehicleController(req, res, next) {
    try {
        await (0, vehicleService_1.deleteVehicle)(req.params.id);
        return (0, baseController_1.sendSuccess)(res, null, "Vehicle deleted successfully");
    }
    catch (error) {
        next(error);
    }
}
