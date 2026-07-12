import { Request, Response, NextFunction } from "express";
import { createDriver, deleteDriver, getDriverById, listDrivers, updateDriver } from "../services/driverService";
import { createDriverSchema, driverQuerySchema, updateDriverSchema } from "../validators/driverValidator";
import { sendCreated, sendError, sendSuccess } from "./baseController";

export async function createDriverController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createDriverSchema.parse(req.body);
    const driver = await createDriver({
      ...parsed,
      licenseExpiry: new Date(parsed.licenseExpiry),
      status: parsed.status ?? "AVAILABLE",
      assignedVehicleId:
  parsed.assignedVehicleId && parsed.assignedVehicleId.trim() !== ""
    ? parsed.assignedVehicleId
    : null,
    });
    return sendCreated(res, driver, "Driver created successfully");
  } catch (error) {
    next(error);
  }
}

export async function listDriversController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = driverQuerySchema.parse(req.query);
    const result = await listDrivers({
      page: parsed.page ? Number(parsed.page) : 1,
      limit: parsed.limit ? Number(parsed.limit) : 20,
      status: parsed.status as any,
      search: parsed.search,
    });
    return sendSuccess(res, result, "Drivers listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function getDriverController(req: Request, res: Response, next: NextFunction) {
  try {
    const driver = await getDriverById(req.params.id);
    if (!driver) return sendError(res, 404, "Driver not found");
    return sendSuccess(res, driver, "Driver retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateDriverController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateDriverSchema.parse(req.body);
    const driver = await updateDriver(req.params.id, {
      ...parsed,
      licenseExpiry: parsed.licenseExpiry ? new Date(parsed.licenseExpiry) : undefined,
      assignedVehicleId: parsed.assignedVehicleId ?? undefined,
    });
    return sendSuccess(res, driver, "Driver updated successfully");
  } catch (error) {
    next(error);
  }
}

export async function deleteDriverController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteDriver(req.params.id);
    return sendSuccess(res, null, "Driver deleted successfully");
  } catch (error) {
    next(error);
  }
}
