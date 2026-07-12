import { Request, Response, NextFunction } from "express";
import { createVehicle, deleteVehicle, getVehicleById, listVehicles, updateVehicle } from "../services/vehicleService";
import { createVehicleSchema, updateVehicleSchema, vehicleQuerySchema } from "../validators/vehicleValidator";
import { sendCreated, sendSuccess, sendError } from "./baseController";

export async function createVehicleController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createVehicleSchema.parse(req.body);
    const vehicle = await createVehicle({
      ...parsed,
      purchaseDate: new Date(parsed.purchaseDate),
      insuranceExpiry: new Date(parsed.insuranceExpiry),
      fitnessExpiry: new Date(parsed.fitnessExpiry),
      status: parsed.status ?? "AVAILABLE",
      isAvailable: parsed.isAvailable ?? true,
    });
    return sendCreated(res, vehicle, "Vehicle created successfully");
  } catch (error) {
    next(error);
  }
}

export async function listVehicleController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = vehicleQuerySchema.parse(req.query);
    const result = await listVehicles({
      page: parsed.page ? Number(parsed.page) : 1,
      limit: parsed.limit ? Number(parsed.limit) : 20,
      status: parsed.status as any,
      type: parsed.type as any,
      available: parsed.available ? parsed.available === "true" : undefined,
      search: parsed.search,
    });
    return sendSuccess(res, result, "Vehicles listed successfully");
  } catch (error) {
    next(error);
  }
}

export async function getVehicleController(req: Request, res: Response, next: NextFunction) {
  try {
    const vehicle = await getVehicleById(req.params.id);
    if (!vehicle) return sendError(res, 404, "Vehicle not found");
    return sendSuccess(res, vehicle, "Vehicle retrieved successfully");
  } catch (error) {
    next(error);
  }
}

export async function updateVehicleController(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateVehicleSchema.parse(req.body);
    const vehicle = await updateVehicle(req.params.id, {
      ...parsed,
      purchaseDate: parsed.purchaseDate ? new Date(parsed.purchaseDate) : undefined,
      insuranceExpiry: parsed.insuranceExpiry ? new Date(parsed.insuranceExpiry) : undefined,
      fitnessExpiry: parsed.fitnessExpiry ? new Date(parsed.fitnessExpiry) : undefined,
    });
    return sendSuccess(res, vehicle, "Vehicle updated successfully");
  } catch (error) {
    next(error);
  }
}

export async function deleteVehicleController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteVehicle(req.params.id);
    return sendSuccess(res, null, "Vehicle deleted successfully");
  } catch (error) {
    next(error);
  }
}
