import { Request, Response, NextFunction } from "express";
import {
  getFleetUtilizationReport,
  getFuelCostReport,
  getMaintenanceCostReport,
  getTopDrivers,
  getTopVehicles,
  getTripsCompletedReport,
  getVehicleUsageReport,
} from "../services/reportService";
import { sendSuccess } from "./baseController";

export async function getReportsController(req: Request, res: Response, next: NextFunction) {
  try {
    const [fleetUtilization, vehicleUsage, fuelCost, maintenanceCost, tripsCompleted, topDrivers, topVehicles] = await Promise.all([
      getFleetUtilizationReport(),
      getVehicleUsageReport(),
      getFuelCostReport(),
      getMaintenanceCostReport(),
      getTripsCompletedReport(),
      getTopDrivers(),
      getTopVehicles(),
    ]);

    return sendSuccess(res, {
      fleetUtilization,
      vehicleUsage,
      fuelCost,
      maintenanceCost,
      tripsCompleted,
      topDrivers,
      topVehicles,
    }, "Report data retrieved successfully");
  } catch (error) {
    next(error);
  }
}
