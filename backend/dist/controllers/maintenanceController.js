"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMaintenanceController = createMaintenanceController;
exports.listMaintenancesController = listMaintenancesController;
exports.getMaintenanceController = getMaintenanceController;
exports.updateMaintenanceController = updateMaintenanceController;
exports.deleteMaintenanceController = deleteMaintenanceController;
const maintenanceService_1 = require("../services/maintenanceService");
const maintenanceValidator_1 = require("../validators/maintenanceValidator");
const baseController_1 = require("./baseController");
async function createMaintenanceController(req, res, next) {
    try {
        const parsed = maintenanceValidator_1.createMaintenanceSchema.parse(req.body);
        const maintenance = await (0, maintenanceService_1.createMaintenance)({
            ...parsed,
            serviceDate: new Date(parsed.serviceDate),
            status: parsed.status ?? "SCHEDULED",
        });
        return (0, baseController_1.sendCreated)(res, maintenance, "Maintenance scheduled successfully");
    }
    catch (error) {
        next(error);
    }
}
async function listMaintenancesController(req, res, next) {
    try {
        const parsed = maintenanceValidator_1.maintenanceQuerySchema.parse(req.query);
        const result = await (0, maintenanceService_1.listMaintenances)({
            page: parsed.page ? Number(parsed.page) : 1,
            limit: parsed.limit ? Number(parsed.limit) : 20,
            status: parsed.status,
            search: parsed.search,
        });
        return (0, baseController_1.sendSuccess)(res, result, "Maintenance records listed successfully");
    }
    catch (error) {
        next(error);
    }
}
async function getMaintenanceController(req, res, next) {
    try {
        const maintenance = await (0, maintenanceService_1.getMaintenanceById)(req.params.id);
        if (!maintenance)
            return (0, baseController_1.sendError)(res, 404, "Maintenance record not found");
        return (0, baseController_1.sendSuccess)(res, maintenance, "Maintenance record retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
async function updateMaintenanceController(req, res, next) {
    try {
        const parsed = maintenanceValidator_1.updateMaintenanceSchema.parse(req.body);
        const maintenance = await (0, maintenanceService_1.updateMaintenance)(req.params.id, {
            ...parsed,
            serviceDate: parsed.serviceDate ? new Date(parsed.serviceDate) : undefined,
        });
        return (0, baseController_1.sendSuccess)(res, maintenance, "Maintenance updated successfully");
    }
    catch (error) {
        next(error);
    }
}
async function deleteMaintenanceController(req, res, next) {
    try {
        await (0, maintenanceService_1.deleteMaintenance)(req.params.id);
        return (0, baseController_1.sendSuccess)(res, null, "Maintenance record deleted successfully");
    }
    catch (error) {
        next(error);
    }
}
