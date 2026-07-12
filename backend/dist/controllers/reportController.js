"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReportsController = getReportsController;
const reportService_1 = require("../services/reportService");
const baseController_1 = require("./baseController");
async function getReportsController(req, res, next) {
    try {
        const [fleetUtilization, vehicleUsage, fuelCost, maintenanceCost, tripsCompleted, topDrivers, topVehicles] = await Promise.all([
            (0, reportService_1.getFleetUtilizationReport)(),
            (0, reportService_1.getVehicleUsageReport)(),
            (0, reportService_1.getFuelCostReport)(),
            (0, reportService_1.getMaintenanceCostReport)(),
            (0, reportService_1.getTripsCompletedReport)(),
            (0, reportService_1.getTopDrivers)(),
            (0, reportService_1.getTopVehicles)(),
        ]);
        return (0, baseController_1.sendSuccess)(res, {
            fleetUtilization,
            vehicleUsage,
            fuelCost,
            maintenanceCost,
            tripsCompleted,
            topDrivers,
            topVehicles,
        }, "Report data retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
