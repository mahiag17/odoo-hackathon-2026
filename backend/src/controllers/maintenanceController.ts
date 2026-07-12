import { Request, Response, NextFunction } from "express";
import { createMaintenance, deleteMaintenance, getMaintenanceById, listMaintenances, updateMaintenance } from "../services/maintenanceService";
import { createMaintenanceSchema, maintenanceQuerySchema, updateMaintenanceSchema } from "../validators/maintenanceValidator";
import { sendCreated, sendError, sendSuccess } from "./baseController";

export async function createMaintenanceController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createMaintenanceSchema.parse(req.body);
    const maintenance = await createMaintenance({
      ...parsed,
      serviceDate: new Date(parsed.serviceDate),
      status: parsed.status ?? "SCHEDULED",
    });
    return sendCreated(res, maintenance, "Maintenance scheduled successfully");
  } catch (error) {
    next(error);
  }
}

export async function listMaintenancesController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = maintenanceQuerySchema.parse(req.query);
    const result = await listMaintenances({
      page: parsed.page ? Number(parsed.page) : 1,
      limit: parsed.limit ? Number(parsed.limit) : 20,
      status: parsed.status as any,
      search: parsed.search,
    });
    return sendSuccess(res, result, "Maintenance records listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function getMaintenanceController(req: Request, res: Response, next: NextFunction) {
  try {
    const maintenance = await getMaintenanceById(req.params.id);
    if (!maintenance) return sendError(res, 404, "Maintenance record not found");
    return sendSuccess(res, maintenance, "Maintenance record retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateMaintenanceController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateMaintenanceSchema.parse(req.body);
    const maintenance = await updateMaintenance(req.params.id, {
      ...parsed,
      serviceDate: parsed.serviceDate ? new Date(parsed.serviceDate) : undefined,
    });
    return sendSuccess(res, maintenance, "Maintenance updated successfully");
  } catch (error) {
    next(error);
  }
}

export async function deleteMaintenanceController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteMaintenance(req.params.id);
    return sendSuccess(res, null, "Maintenance record deleted successfully");
  } catch (error) {
    next(error);
  }
}
