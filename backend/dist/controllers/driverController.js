"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDriverController = createDriverController;
exports.listDriversController = listDriversController;
exports.getDriverController = getDriverController;
exports.updateDriverController = updateDriverController;
exports.deleteDriverController = deleteDriverController;
const driverService_1 = require("../services/driverService");
const driverValidator_1 = require("../validators/driverValidator");
const baseController_1 = require("./baseController");
async function createDriverController(req, res, next) {
    try {
        const parsed = driverValidator_1.createDriverSchema.parse(req.body);
        const driver = await (0, driverService_1.createDriver)({
            ...parsed,
            licenseExpiry: new Date(parsed.licenseExpiry),
            status: parsed.status ?? "AVAILABLE",
            assignedVehicleId: parsed.assignedVehicleId ?? null,
        });
        return (0, baseController_1.sendCreated)(res, driver, "Driver created successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listDriversController(req, res, next) {
    try {
        const parsed = driverValidator_1.driverQuerySchema.parse(req.query);
        const result = await (0, driverService_1.listDrivers)({
            page: parsed.page ? Number(parsed.page) : 1,
            limit: parsed.limit ? Number(parsed.limit) : 20,
            status: parsed.status,
            search: parsed.search,
        });
        return (0, baseController_1.sendSuccess)(res, result, "Drivers listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function getDriverController(req, res, next) {
    try {
        const driver = await (0, driverService_1.getDriverById)(req.params.id);
        if (!driver)
            return (0, baseController_1.sendError)(res, 404, "Driver not found");
        return (0, baseController_1.sendSuccess)(res, driver, "Driver retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateDriverController(req, res, next) {
    try {
        const parsed = driverValidator_1.updateDriverSchema.parse(req.body);
        const driver = await (0, driverService_1.updateDriver)(req.params.id, {
            ...parsed,
            licenseExpiry: parsed.licenseExpiry ? new Date(parsed.licenseExpiry) : undefined,
            assignedVehicleId: parsed.assignedVehicleId ?? undefined,
        });
        return (0, baseController_1.sendSuccess)(res, driver, "Driver updated successfully");
    }
    catch (error) {
        next(error);
    }
}
async function deleteDriverController(req, res, next) {
    try {
        await (0, driverService_1.deleteDriver)(req.params.id);
        return (0, baseController_1.sendSuccess)(res, null, "Driver deleted successfully");
    }
    catch (error) {
        next(error);
    }
}
