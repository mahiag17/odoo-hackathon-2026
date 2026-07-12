"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardController = getDashboardController;
const dashboardService_1 = require("../services/dashboardService");
const baseController_1 = require("./baseController");
async function getDashboardController(req, res, next) {
    try {
        const metrics = await (0, dashboardService_1.getDashboardMetrics)();
        const recentTrips = await (0, dashboardService_1.getRecentTrips)();
        const statusChart = await (0, dashboardService_1.getVehicleStatusChart)();
        const monthlyExpenses = await (0, dashboardService_1.getMonthlyExpenses)();
        return (0, baseController_1.sendSuccess)(res, { metrics, recentTrips, statusChart, monthlyExpenses }, "Dashboard data retrieved successfully");
    }
    catch (error) {
        next(error);
    }
}
