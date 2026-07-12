import { Request, Response, NextFunction } from "express";
import { createFuelLog, deleteFuelLog, getFuelLogById, listFuelLogs, updateFuelLog } from "../services/fuelService";
import { createFuelLogSchema, fuelQuerySchema, updateFuelLogSchema } from "../validators/fuelValidator";
import { sendCreated, sendError, sendSuccess } from "./baseController";

export async function createFuelLogController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createFuelLogSchema.parse(req.body);
    const fuelLog = await createFuelLog({
      ...parsed,
      date: new Date(parsed.date),
      expense: parsed.expense ?? parsed.litres * parsed.pricePerLitre,
    });
    return sendCreated(res, fuelLog, "Fuel log created successfully");
  } catch (error) {
    next(error);
  }
}

export async function listFuelLogsController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = fuelQuerySchema.parse(req.query);
    const result = await listFuelLogs({
      page: parsed.page ? Number(parsed.page) : 1,
      limit: parsed.limit ? Number(parsed.limit) : 20,
      search: parsed.search,
      vehicleId: parsed.vehicleId,
    });
    return sendSuccess(res, result, "Fuel logs listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function getFuelLogController(req: Request, res: Response, next: NextFunction) {
  try {
    const fuelLog = await getFuelLogById(req.params.id);
    if (!fuelLog) return sendError(res, 404, "Fuel log not found");
    return sendSuccess(res, fuelLog, "Fuel log retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateFuelLogController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateFuelLogSchema.parse(req.body);
    const fuelLog = await updateFuelLog(req.params.id, {
      ...parsed,
      date: parsed.date ? new Date(parsed.date) : undefined,
    });
    return sendSuccess(res, fuelLog, "Fuel log updated successfully");
  } catch (error) {
    next(error);
  }
}

export async function deleteFuelLogController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteFuelLog(req.params.id);
    return sendSuccess(res, null, "Fuel log deleted successfully");
  } catch (error) {
    next(error);
  }
}
