import { Request, Response, NextFunction } from "express";
import { getDashboardMetrics, getMonthlyExpenses, getRecentTrips, getVehicleStatusChart } from "../services/dashboardService";
import { sendSuccess } from "./baseController";

export async function getDashboardController(req: Request, res: Response, next: NextFunction) {
  try {
    const metrics = await getDashboardMetrics();
    const recentTrips = await getRecentTrips();
    const statusChart = await getVehicleStatusChart();
    const monthlyExpenses = await getMonthlyExpenses();
    return sendSuccess(res, { metrics, recentTrips, statusChart, monthlyExpenses }, "Dashboard data retrieved successfully");
  } catch (error) {
    next(error);
  }
}
